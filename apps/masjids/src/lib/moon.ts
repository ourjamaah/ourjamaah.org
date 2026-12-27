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

// Ramadan is fasted whole. 13 Dhul-Hijjah is a day of Tashreeq, when fasting is not allowed.
const whiteDays = (month: number, first: string) =>
  (month === 9 ? [] : month === 12 ? [14, 15] : [13, 14, 15]).map((day) =>
    addDays(first, day - 1),
  );

/**
 * The Hijri month of an Islamic day, named by the date of its daytime (the day begins at the Maghrib
 * before). `white` is the white days still to come: this month's, or next month's once they pass.
 */
export function lunarMonth(today: string) {
  const now = hijri(today);
  if (!now) return null;
  const first = addDays(today, 1 - now.day);
  const mine = whiteDays(now.month, first);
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
      white: mine.includes(date),
    });
  const whitePassed = !mine.includes(today) && today > (mine[0] ?? "");
  return {
    ...now,
    days,
    whitePassed,
    white: whitePassed
      ? whiteDays((now.month % 12) + 1, addDays(first, days.length))
      : mine,
  };
}

const weekday = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  weekday: "long",
});

/** What to say about the coming white days, from three days before the first until the last is fasted. */
export function whiteDaysNotice(
  /** Today's calendar date. */
  date: string,
  /** The Islamic day: tomorrow's date once Maghrib has passed. */
  islamicDay: string,
  white: string[],
) {
  if (!white.length) return null;
  if (white.includes(islamicDay)) {
    if (islamicDay === date) return "Today is a white day";
    return islamicDay === white[0]
      ? "White days start tomorrow"
      : "Tomorrow is a white day";
  }
  const wait = daysBetween(date, white[0]);
  if (wait > 3) return null;
  return wait === 1
    ? "White days start tomorrow"
    : `White days start ${weekday.format(utcDate(white[0]))}`;
}
