import { getMoonIllumination } from "suncalc";
import { addDays, daysBetween, utcDate } from "./freshness";

/** The moon's phase at an instant: 0 new, 0.25 first quarter, 0.5 full, 0.75 last quarter. */
export const moonPhase = (instant: Date) => getMoonIllumination(instant).phase;

/**
 * The lit part of a moon of radius `r` centred on 0,0: the round edge, then the shadow's edge back.
 * shortcut: drawn upright as the northern hemisphere sees it; mirror it for a visitor south of the equator.
 */
export function moonPath(phase: number, r: number) {
  const bulge = Math.cos(2 * Math.PI * phase); // 1 at new, -1 at full
  const waxing = phase < 0.5;
  const shadowEdge = (Math.abs(bulge) * r).toFixed(2);
  return `M0 ${-r}A${r} ${r} 0 0 ${waxing ? 1 : 0} 0 ${r}A${shadowEdge} ${r} 0 0 ${bulge < 0 === waxing ? 1 : 0} 0 ${-r}Z`;
}

export function phaseName(phase: number) {
  if (phase < 0.03 || phase > 0.97) return "New moon";
  if (phase < 0.22) return "Waxing crescent";
  if (phase < 0.28) return "First quarter";
  if (phase < 0.47) return "Waxing gibbous";
  if (phase < 0.53) return "Full moon";
  if (phase < 0.72) return "Waning gibbous";
  if (phase < 0.78) return "Last quarter";
  return "Waning crescent";
}

const umAlQura = { calendar: "islamic-umalqura", timeZone: "UTC" } as const;
const numbers = new Intl.DateTimeFormat("en-US", {
  ...umAlQura,
  day: "numeric",
  month: "numeric",
  year: "numeric",
});
const monthNames = new Intl.DateTimeFormat("en-US", {
  ...umAlQura,
  month: "long",
});

/** A date in the Umm al-Qura calendar, or null where the browser lacks it. A sighted month can differ by a day. */
export function hijri(date: string) {
  if (numbers.resolvedOptions().calendar !== "islamic-umalqura") return null;
  const at = utcDate(date);
  const parts = numbers.formatToParts(at);
  const part = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value);
  return {
    day: part("day"),
    month: part("month"),
    year: part("year"),
    monthName: monthNames.format(at),
  };
}

type Fast = { kind: "ashura" | "arafah" | "white"; days: string[] };

export const FAST_NAMES = {
  ashura: "Ashura",
  arafah: "Arafah",
  white: "White days",
};

/** The fasts that fall on fixed days of a Hijri month, in date order. */
function fastsIn(month: number, first: string): Fast[] {
  const fasts: [Fast["kind"], number[]][] = [];
  // Ashura is the 10th; the 9th is fasted with it.
  if (month === 1) fasts.push(["ashura", [9, 10]]);
  if (month === 12) fasts.push(["arafah", [9]]);
  // Ramadan is fasted whole. 13 Dhul-Hijjah is a day of Tashreeq, when fasting is not allowed.
  if (month !== 9)
    fasts.push(["white", month === 12 ? [14, 15] : [13, 14, 15]]);
  return fasts.map(([kind, days]) => ({
    kind,
    days: days.map((day) => addDays(first, day - 1)),
  }));
}

const whiteDays = (fasts: Fast[]) =>
  fasts.find(({ kind }) => kind === "white")?.days ?? [];

/**
 * The Hijri month of an Islamic day, named by the date of its daytime (the day begins at the Maghrib
 * before). `white` is the white days still to come: this month's, or next month's once they pass.
 */
export function lunarMonth(today: string) {
  const now = hijri(today);
  if (!now) return null;
  const first = addDays(today, 1 - now.day);
  const fasts = fastsIn(now.month, first);
  const mine = whiteDays(fasts);
  const days = [];
  for (
    let date = first;
    hijri(date)?.month === now.month;
    date = addDays(date, 1)
  )
    days.push({
      date,
      day: days.length + 1,
      // Midnight UTC is the evening before in Tampa: the night this Islamic day begins with.
      phase: moonPhase(utcDate(date)),
      fast: fasts.find((fast) => fast.days.includes(date))?.kind,
    });
  const whitePassed = !mine.includes(today) && today > (mine[0] ?? "");
  return {
    ...now,
    days,
    fasts,
    whitePassed,
    white: whitePassed
      ? whiteDays(fastsIn((now.month % 12) + 1, addDays(first, days.length)))
      : mine,
  };
}

const weekday = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  weekday: "long",
});

/**
 * The line about the month's next fast and its days, from three days before the first until the last
 * is fasted. Ashura and Arafah are single days, so a calendar a day off matters: they are "expected".
 */
export function fastNotice(
  /** Today's calendar date. */
  date: string,
  /** The Islamic day: tomorrow's date once Maghrib has passed. */
  islamicDay: string,
  fasts: Fast[],
) {
  const fast = fasts.find(({ days }) => (days.at(-1) ?? "") >= islamicDay);
  if (!fast || daysBetween(date, fast.days[0]) > 3) return null;
  const { kind, days } = fast;
  const on = (day: string) => {
    const wait = daysBetween(date, day);
    return wait === 0
      ? "today"
      : wait === 1
        ? "tomorrow"
        : weekday.format(utcDate(day));
  };
  if (kind !== "white")
    return {
      days,
      text: `${FAST_NAMES[kind]} is expected ${on(days.at(-1) ?? days[0])}`,
    };
  if (!days.includes(islamicDay))
    return { days, text: `White days start ${on(days[0])}` };
  if (islamicDay === date) return { days, text: "Today is a white day" };
  return {
    days,
    text:
      islamicDay === days[0]
        ? "White days start tomorrow"
        : "Tomorrow is a white day",
  };
}
