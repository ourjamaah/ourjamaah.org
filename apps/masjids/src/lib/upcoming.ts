import type { Masjid } from "./masjid-schema";
import { jumuahLead, type Schedule } from "./schedule";
import type { Venue, View } from "./shown";
import { formatTime, minutesOn, type Now } from "./time";

export interface Upcoming {
  time: string;
  label: string;
  when: string;
  rank: number;
  venue?: Venue;
}

function countdown(minutes: number) {
  if (!minutes) return "Now";
  if (minutes < 60) return `In ${minutes} min`;
  const rest = minutes % 60;
  return `In ${Math.floor(minutes / 60)}h${rest ? " " + rest + "m" : ""}`;
}

/** A later Friday service can still qualify even when the first is too soon. */
export function upcoming(
  masjid: Masjid,
  schedule: Schedule,
  view: View,
  now: Now,
  minimum = 0,
): Upcoming | null {
  const { next, jumuah } = schedule;
  const fridayView = view === "jumuah" || masjid.jumuahOnly;
  const service = fridayView || next.kind === "jumuah";
  const tomorrow = !service && next.kind === "tomorrow";
  const raw = service
    ? jumuah?.times.find(
        (t) => !now.friday || minutesOn(t, now.date) >= now.minutes + minimum,
      )
    : next.kind === "prayer" || next.kind === "tomorrow"
      ? next.time
      : undefined;
  if (!raw) return null;
  const relative = raw.startsWith("sunset");
  const minutes = minutesOn(raw, now.date);
  const rank = minutes + (tomorrow ? 1440 : 0);
  const remaining = rank - now.minutes;
  // Sunset wording is authoritative. The site's estimated sunset is for ordering only.
  if (minimum && (relative || remaining < minimum)) return null;
  return {
    rank,
    label: service
      ? jumuah?.timeIs
        ? "Jumu‘ah " + jumuahLead(jumuah.timeIs)
        : "Jumu‘ah"
      : next.kind === "prayer"
        ? next.prayer + " iqama"
        : "Fajr iqama",
    time: relative
      ? formatTime(raw)
      : formatTime(raw) + (minutes < 720 ? " AM" : " PM"),
    when:
      service && !now.friday
        ? "Friday"
        : tomorrow
          ? "Tomorrow"
          : relative
            ? ""
            : countdown(remaining),
    venue: service ? jumuah?.venue : undefined,
  };
}
