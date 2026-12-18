import { addDays, spansClockChange } from "../src/lib/freshness.ts";

// Only widgets linked from official sites. See docs/official-schedule-sources.md.
export const widgets = new Map([
  ["daarusalam", 492],
  ["istaba", 7856],
  ["wesley-chapel", 129458],
]);

export const prayers = ["fajr", "dhuhr", "asr", "maghrib", "isha"];

export function clock(text, prayer) {
  const match = /^(\d{1,2}):([0-5]\d)\s*([ap]m)?$/i.exec(String(text).trim());
  if (!match) return null;
  let hour = Number(match[1]);
  const suffix = match[3]?.toLowerCase();
  if (hour > 23 || (suffix && (hour < 1 || hour > 12))) return null;
  if (suffix) hour = (hour % 12) + (suffix === "pm" ? 12 : 0);
  else if (prayer !== "fajr" && hour < 12) hour += 12;
  return `${String(hour).padStart(2, "0")}:${match[2]}`;
}

function fridayTime(text) {
  const match = /^(\d{1,2})(?::(\d{2}))?\s*([ap]m)$/i.exec(text?.trim() ?? "");
  return match
    ? clock(`${match[1]}:${match[2] ?? "00"}${match[3]}`, "dhuhr")
    : null;
}

// The widget uses a perpetual 365-day calendar. Never wrap January into last December.
function key(date) {
  const fixed = date.slice(5) === "02-29" ? "02-28" : date.slice(5);
  return 1 + (Date.parse("2025-" + fixed) - Date.UTC(2025, 0, 1)) / 86400000;
}

export function readWidget(html, today, id) {
  const json =
    /<script\b[^>]*\bid=["']__NEXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/.exec(
      html,
    )?.[1];
  if (!json) throw new Error("no __NEXT_DATA__ block");
  const { masjid, nearbyMasjids } = JSON.parse(json).props.pageProps;
  if (id && String(masjid?.id) !== String(id))
    throw new Error("widget ID mismatch");
  const shown = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(today));
  const current = new RegExp(`>\\s*${shown}\\s*<`).test(
    html.split('<script id="__NEXT_DATA__"')[0],
  );
  const days = masjid?.iqamas;
  const friday = (masjid?.events ?? [])
    .filter((event) => event.isJuma === true)
    .map((event) => ({
      start: fridayTime(event.timeDesc),
      iqama: fridayTime(
        /^iqama(?: at)?\s+(.+)$/i.exec(event.desc?.trim() ?? "")?.[1],
      ),
    }));
  function iqama(date) {
    const day = key(date);
    if (!days?.[day]) throw new Error(`no iqamas for ${date}`);
    const entry = {};
    for (let d = 1; d <= day; d++) {
      for (const prayer of prayers) {
        if (Object.hasOwn(days[d] ?? {}, prayer))
          entry[prayer] = clock(days[d][prayer], prayer);
      }
    }
    return Object.fromEntries(prayers.map((p) => [p, entry[p] ?? null]));
  }
  return {
    current,
    nearbyMasjids,
    masjid,
    shown,
    friday,
    iqama,
    address: masjid?.address,
    name: masjid?.name,
  };
}

export function parseMasjidApp(html, today) {
  const widget = readWidget(html, today);
  if (!widget.current) throw new Error(`page does not show ${widget.shown}`);
  return {
    iqama: widget.iqama(today),
    jumuah: widget.friday.map((event) => event.start),
  };
}

// Group changed or uncovered days only. Missing rows never extend an earlier period.
export function changes(widget, today, stored) {
  const periods = [];
  let problem;
  let sunsetUnchecked = false;
  for (let i = 0; i <= 62; i++) {
    const date = addDays(today, i);
    if (date.slice(0, 4) !== today.slice(0, 4) || spansClockChange(today, date))
      break;
    let times;
    try {
      times = widget.iqama(date);
    } catch (error) {
      problem = error.message;
      break;
    }
    const values = prayers.map((p) => times[p]);
    if (values.some((v, index) => !v || (index && v <= values[index - 1]))) {
      problem = `incomplete or unordered iqamas on ${date}`;
      break;
    }
    const existing = stored(date);
    if (existing?.maghrib?.startsWith("sunset")) {
      sunsetUnchecked = true;
      times.maghrib = existing.maghrib;
    }
    if (prayers.every((p) => existing?.[p] === times[p])) continue;
    const last = periods.at(-1);
    if (
      last &&
      addDays(last.to, 1) === date &&
      prayers.every((p) => last[p] === times[p])
    )
      last.to = date;
    else periods.push({ from: date, to: date, ...times });
  }
  return { periods, problem, sunsetUnchecked };
}
