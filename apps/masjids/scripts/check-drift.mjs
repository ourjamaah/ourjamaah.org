// Usage: node scripts/check-drift.mjs [YYYY-MM-DD]
// Compares stored iqama and Jumu‘ah times with the timetable feed each record's own source cites.
// Report only: writes nothing. Exits 1 on a difference or a supported feed that could not be read.
import { readdir, readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { setTimeout as delay } from "node:timers/promises";
import { addDays, select } from "../src/lib/freshness.ts";

import {
  widgets,
  changes,
  readWidget,
  prayers as PRAYERS,
  clock,
} from "./masjid-app.mjs";
export { clock, parseMasjidApp } from "./masjid-app.mjs";

const RECORDS =
  process.env.MASJID_RECORDS ||
  join(dirname(fileURLToPath(import.meta.url)), "..", "src", "data", "masjids");
const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const tampaToday = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/New_York",
}).format(new Date());

const utc = (date) => Date.parse(`${date}T00:00:00Z`);
const weekday = (date) => WEEKDAYS[new Date(utc(date)).getUTCDay()];
const hostOf = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
};

/** The same calendar with theme 2: the only layout seen with iqamah columns beside each day. */
export function athanTable(url) {
  const table = new URL(url);
  table.searchParams.set("theme", "2");
  return table.href;
}

/** timing.athanplus.com monthly table: one row per day, Iqamah in cells 4, 7, 9 and 12; Jumu‘ah in the header. */
export function parseAthan(html, today) {
  const shown = /date=(\d{4}-\d{2})-01/.exec(html)?.[1];
  if (shown !== today.slice(0, 7))
    throw new Error(
      `feed shows ${shown ?? "no month"}, not ${today.slice(0, 7)}`,
    );
  const rows = [...html.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map(([, row]) =>
    [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(([, cell]) =>
      cell.replace(/<[^>]*>/g, "").trim(),
    ),
  );
  const day = rows.find(
    (cells) =>
      cells.length === 13 && cells[0] === String(Number(today.slice(8))),
  );
  if (!day) throw new Error("no table row for this day");
  if (day[2].toUpperCase() !== weekday(today))
    throw new Error(`row for ${today} is ${day[2]}`);
  return {
    iqama: {
      fajr: clock(day[4], "fajr"),
      dhuhr: clock(day[7], "dhuhr"),
      asr: clock(day[9], "asr"),
      isha: clock(day[12], "isha"),
    },
    jumuah: [...html.matchAll(/class="jumuah">([^<]+)</g)].map(([, time]) =>
      clock(time, "dhuhr"),
    ),
  };
}

const ISPC = "https://www.ispcfl.org/";

/** ispcfl.org home page: one dated entry per day, adhan and iqama. On Fridays its Dhuhr entry is the Jumu‘ah time. */
export function readIspc(html) {
  const days = new Map(
    [...html.matchAll(/"(\d{4}-\d{2}-\d{2})":\{(Fajr:[^\n]*)/g)].map(
      ([, date, day]) => [date, day],
    ),
  );
  if (!days.size) throw new Error("no dated prayer times on the page");
  const time = (date, prayer, kind) => {
    const entry = new RegExp(`${prayer}:\\{([^}]*)\\}`, "i").exec(
      days.get(date) ?? "",
    )?.[1];
    return clock(
      new RegExp(`${kind}:"([^"]*)"`).exec(entry ?? "")?.[1],
      prayer,
    );
  };
  return {
    iqama(date) {
      if (!days.has(date))
        throw new Error(
          `no times for ${date}, page ends ${[...days.keys()].sort().at(-1)}`,
        );
      // Iqamas change on Saturdays, so Thursday's Dhuhr still holds on Friday.
      return Object.fromEntries(
        PRAYERS.map((prayer) => [
          prayer,
          time(
            prayer === "dhuhr" && weekday(date) === "FRI"
              ? addDays(date, -1)
              : date,
            prayer,
            "iqama",
          ),
        ]),
      );
    },
    /** Start of the first Jumu‘ah on or after this date, or null when the page does not reach it. */
    friday(date) {
      while (weekday(date) !== "FRI") date = addDays(date, 1);
      return time(date, "dhuhr", "adhan");
    },
  };
}

function judge(prayer, stored, feedValue) {
  if (feedValue === null || feedValue === undefined)
    return {
      prayer,
      status: "fail",
      stored,
      reason: "feed has no value for today",
    };
  return {
    prayer,
    status: feedValue === stored ? "match" : "diff",
    stored,
    feed: feedValue,
  };
}

/** One row per prayer. Sunset wording and prayers the feed does not publish are not compared. */
export function compareIqama(stored, feed) {
  return PRAYERS.flatMap((prayer) => {
    if (!/^\d{1,2}:\d{2}$/.test(stored[prayer]))
      return [
        {
          prayer,
          status: "unchecked",
          stored: stored[prayer],
          reason: "not a clock time",
        },
      ];
    if (!(prayer in feed))
      return [
        {
          prayer,
          status: "unchecked",
          stored: stored[prayer],
          reason: "feed does not publish this prayer",
        },
      ];
    return [judge(prayer, stored[prayer], feed[prayer])];
  });
}

function compareJumuah(stored, feed) {
  const count = Math.max(stored.length, feed.length);
  return Array.from({ length: count }, (_, i) =>
    judge(String(i + 1), stored[i], feed[i]),
  );
}

/** The set the site shows on `today` for this kind, or null. Same rule as the site (src/lib/freshness.ts). */
export function activeSet(masjid, kind, today) {
  return select(masjid[`${kind}Periods`], masjid[kind], today)?.value ?? null;
}

let rateLimited = false;
let nextRequest = 0;
async function fetchText(url) {
  const app = hostOf(url) === "themasjidapp.org";
  if (app) {
    if (rateLimited) throw new Error("rate limited earlier in this run");
    if (nextRequest > Date.now()) await delay(nextRequest - Date.now());
    nextRequest = Date.now() + 2500;
  }
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (app && response.status === 429) rateLimited = true;
  if (!response.ok) throw new Error(`answered ${response.status}`);
  return response.text();
}

// Nearby listings are discovery leads only. A listing alone cannot establish a campus or publisher.
const profiles = new Map([
  [492, "isonet"],
  [7856, "istaba"],
  [129458, "icwc"],
  [129403, "tmc-masjid"],
  [1729, "masjid-umar1"],
  [1715, "islamic-society-of-pinellas-county"],
  [1719, "islamic-center-of-brandon"],
  [1644, "islamic-society-of-saint-petersburg"],
]);

async function discover(today, lines, counts) {
  const nearby = new Map();
  const current = new Map();
  for (const [id, slug] of profiles) {
    if (rateLimited) break;
    const url = `https://themasjidapp.org/en-us/${slug}`;
    try {
      const profile = readWidget(await fetchText(url), today, id);
      if (!Array.isArray(profile.nearbyMasjids))
        throw new Error("missing nearby listings");
      if (profile.current) current.set(String(id), { url, profile });
      for (const entry of [profile.masjid, ...profile.nearbyMasjids]) {
        if (!/^\d+$/.test(String(entry.id))) continue;
        const key = Number(entry.id);
        if (!nearby.has(key) || Object.keys(entry.iqamas ?? {}).length)
          nearby.set(key, entry);
      }
    } catch (error) {
      counts.fail++;
      lines.note.push(`DISCOVERY FAILED  ${url} · ${error.message}`);
    }
  }
  lines.note.push(
    `DISCOVERY  ${nearby.size} distinct listings scanned via nearby profiles`,
  );
  for (const [id, entry] of nearby) {
    if (
      [...widgets.values()].includes(id) ||
      !Object.keys(entry.iqamas ?? {}).length
    )
      continue;
    counts.diff++;
    lines.diff.push(
      `CANDIDATE  https://themasjidapp.org/${id}/prayers · verify official link and campus · ${JSON.stringify([entry.name, entry.address])}`,
    );
  }
  return current;
}

async function checkWidget(masjid, id, today, lines, counts, alternate) {
  const url = `https://themasjidapp.org/${id}/prayers`;
  const label = `${masjid.name} · ${url}`;
  try {
    let widget = readWidget(await fetchText(url), today, id);
    if (!widget.current && alternate) {
      lines.note.push(
        `STALE WIDGET  ${label} · checking current same-ID profile ${alternate.url} · confirm against official website`,
      );
      widget = alternate.profile;
    }
    const held = [];
    if (!widget.current) held.push(`page does not show ${widget.shown}`);
    if (masjid.comingSoon) held.push("coming soon, confirm prayer location");
    if (masjid.jumuahOnly) held.push("Friday only");
    const friday = activeSet(masjid, "jumuah", today);
    const field = friday?.timeIs === "iqama" ? "iqama" : "start";
    const times = widget.friday.map((event) => event[field]);
    if (!times.length || times.some((time) => !time))
      held.push("missing Friday times");
    else if (!friday?.timeIs) held.push("confirm Friday labels");
    else if (
      compareJumuah(friday.times, times).some((row) => row.status !== "match")
    )
      held.push("Friday differs");
    const { periods, problem, sunsetUnchecked } = changes(
      widget,
      today,
      (date) => activeSet(masjid, "iqama", date),
    );
    if (problem) held.push(problem);
    if (sunsetUnchecked) {
      counts.unchecked++;
      lines.note.push(`NOT COMPARED  ${label} · preserve sunset wording`);
    }
    const evidence = JSON.stringify({
      publisher: widget.name,
      address: widget.address,
      friday: widget.friday,
      periods,
    });
    if (held.length) {
      counts.fail++;
      lines.note.push(
        `HOLD  ${label} · ${held.join(", ")} · review only ${evidence}`,
      );
    } else if (periods.length) {
      counts.diff++;
      lines.diff.push(
        `REVIEW  ${label} · changed or uncovered days ${evidence}`,
      );
    } else {
      counts.match++;
      lines.note.push(`MATCH  ${label} · ${evidence}`);
    }
  } catch (error) {
    counts.fail++;
    lines.note.push(`COULD NOT CHECK  ${label} · ${error.message}`);
  }
}

async function checkIspc(masjid, today, lines, counts) {
  const label = `${masjid.name} · ${ISPC}`;
  try {
    const page = readIspc(await fetchText(ISPC));
    page.iqama(today);
    const { periods, problem, sunsetUnchecked } = changes(page, today, (date) =>
      activeSet(masjid, "iqama", date),
    );
    if (sunsetUnchecked) {
      counts.unchecked++;
      lines.note.push(`NOT COMPARED  ${label} · preserve sunset wording`);
    }
    const friday = activeSet(masjid, "jumuah", today);
    const start = page.friday(today);
    const differs =
      start &&
      friday &&
      compareJumuah(friday.times, [start]).some(
        (row) => row.status !== "match",
      );
    const evidence = JSON.stringify({ friday: start, periods, problem });
    if (periods.length || differs) {
      counts.diff++;
      lines.diff.push(
        `REVIEW  ${label} · ${differs ? "Friday differs" : "changed or uncovered days"} ${evidence}`,
      );
    } else {
      counts.match++;
      lines.note.push(`MATCH  ${label} · ${evidence}`);
    }
  } catch (error) {
    counts.fail++;
    lines.note.push(`COULD NOT CHECK  ${label} · ${error.message}`);
  }
}

async function main(today) {
  const files = (await readdir(RECORDS))
    .filter((file) => file.endsWith(".json"))
    .sort();
  const feeds = new Map();
  const lines = { diff: [], note: [] };
  const counts = { match: 0, diff: 0, unchecked: 0, fail: 0, skip: 0 };
  console.log(
    `Drift check for ${today} (Athan+ prayer checks, Masjid App and ISPC schedule checks)`,
  );

  const current = await discover(today, lines, counts);
  for (const file of files) {
    const masjid = JSON.parse(await readFile(join(RECORDS, file), "utf8"));
    const record = `src/data/masjids/${file}`;
    if (file === "ispc.json") {
      await checkIspc(masjid, today, lines, counts);
      continue;
    }
    const id = widgets.get(file.slice(0, -5));
    const urls = [
      masjid.iqama,
      masjid.jumuah,
      ...(masjid.iqamaPeriods ?? []),
      ...(masjid.jumuahPeriods ?? []),
    ]
      .map((set) => set?.source?.url)
      .filter((url) => hostOf(url) === "themasjidapp.org");
    if (id || urls.length) {
      const widgetId =
        id ??
        /^https:\/\/themasjidapp\.org\/(\d+)\/prayers$/.exec(urls[0])?.[1];
      if (
        !widgetId ||
        urls.some(
          (url) => url !== `https://themasjidapp.org/${widgetId}/prayers`,
        )
      ) {
        counts.fail++;
        lines.note.push(
          `HOLD  ${masjid.name} · check conflicting or unsupported widget URLs · ${record}`,
        );
      } else
        await checkWidget(
          masjid,
          widgetId,
          today,
          lines,
          counts,
          current.get(String(widgetId)),
        );
    }
    const sets = ["iqama", "jumuah"]
      .map((kind) => [kind, activeSet(masjid, kind, today)])
      .filter(
        ([, set]) =>
          set &&
          (!(id || urls.length) ||
            hostOf(set.source?.url) === "timing.athanplus.com"),
      );
    if (!sets.length && !id && !urls.length) {
      counts.skip++;
      lines.note.push(
        `SKIPPED  ${masjid.name} · no iqama or Jumu‘ah times shown today · ${record}`,
      );
    }
    for (const [kind, set] of sets) {
      const url = set.source?.url ?? "";
      const parse = hostOf(url) === "timing.athanplus.com" ? parseAthan : null;
      if (!parse) {
        counts.skip++;
        lines.note.push(
          `SKIPPED  ${masjid.name} · ${kind} · no supported feed (${set.source?.label ?? "no source URL"}) · ${record}`,
        );
        continue;
      }
      try {
        if (!feeds.has(url))
          feeds.set(
            url,
            fetchText(athanTable(url)).then((html) => parse(html, today)),
          );
        const feed = await feeds.get(url);
        if (!feed[kind])
          throw new Error(`this page's ${kind} times are not read`);
        const rows =
          kind === "iqama"
            ? compareIqama(set, feed.iqama)
            : compareJumuah(set.times, feed.jumuah);
        for (const row of rows) {
          const name = `${masjid.name} · ${kind} ${row.prayer}`;
          if (row.status === "match") counts.match++;
          else if (row.status === "diff") {
            counts.diff++;
            lines.diff.push(
              `DIFFERENT  ${name} · stored ${row.stored ?? "(none)"} · feed ${row.feed ?? "(none)"} · ${url} · ${record}`,
            );
          } else if (row.status === "fail") {
            counts.fail++;
            lines.note.push(
              `COULD NOT CHECK  ${name} · ${row.reason} · ${url} · ${record}`,
            );
          } else {
            counts.unchecked++;
            lines.note.push(
              `NOT COMPARED  ${name} · stored ${row.stored}: ${row.reason} · ${url} · ${record}`,
            );
          }
        }
      } catch (error) {
        counts.fail++;
        lines.note.push(
          `COULD NOT CHECK  ${masjid.name} · ${kind} · ${error.message} · ${url} · ${record}`,
        );
      }
    }
  }

  for (const line of [...lines.diff, ...lines.note]) console.log(line);
  const couldNot = counts.skip + counts.unchecked + counts.fail;
  console.log(
    `Matched ${counts.match} · Different ${counts.diff} · Could not check ${couldNot} ` +
      `(${counts.skip} skipped, ${counts.unchecked} not compared, ${counts.fail} holds or feed failures)`,
  );
  process.exitCode = counts.diff || counts.fail ? 1 : 0;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const today = process.argv[2] ?? tampaToday;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(today)) {
    console.error("Usage: node scripts/check-drift.mjs [YYYY-MM-DD]");
    process.exit(2);
  }
  await main(today);
}
