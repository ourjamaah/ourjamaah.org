import type { Masjid } from "@/lib/masjid-schema";
import {
  jumuahLead,
  jumuahReplacesDhuhr,
  jumuahTimeKind,
  PRAYERS,
  type Schedule,
} from "@/lib/schedule";
import type { solarDay } from "@/lib/solar-day";
import { formatTime, formatWeekdayDate, type Now } from "@/lib/time";
import { cn } from "@/lib/utils";
import { Check, Replaced, VenueLink } from "./Times";

const NEXT = "bg-primary font-bold text-primary-foreground";
const CELL = "px-(--gutter) py-2";
const COLUMN = "px-1 py-2 first:pl-(--gutter) last:pr-(--gutter)";

/** Sunset wording is longer than a clock time, so it is set smaller. The vw caps hold the table on a phone with enlarged text. */
const timeSize = (time: string) =>
  time.length > 5
    ? "text-[min(1.25rem,6vw)]"
    : "text-[min(1.875rem,9vw)] sm:text-4xl";

function JumuahRow({
  masjid,
  schedule: { jumuah, jumuahStates },
}: {
  masjid: Masjid;
  schedule: Schedule;
}) {
  if (!jumuah && !masjid.jumuah && !masjid.jumuahOnly) return null;
  return (
    <div>
      <div
        className={cn(
          "flex min-h-15 flex-wrap items-center justify-between gap-x-4 border-y",
          CELL,
          jumuahStates.includes("next") && NEXT,
        )}
      >
        <h3 className="font-sans text-lg font-semibold">
          Jumu‘ah {jumuah?.timeIs && jumuahLead(jumuah.timeIs)}
        </h3>
        {jumuah ? (
          <ul className="flex flex-wrap gap-x-4 font-heading text-3xl tabular-nums sm:text-4xl">
            {jumuah.times.map((time, k) => (
              <li
                key={time}
                className={cn(
                  // Beside the next service, the others step back by weight.
                  jumuahStates[k] === "next" || !jumuahStates.includes("next")
                    ? "font-semibold"
                    : "font-normal",
                  jumuahStates[k] === "past" &&
                    !jumuahStates.includes("next") &&
                    "font-normal text-subtle-foreground",
                )}
              >
                {formatTime(time)}
                {jumuahStates[k] === "next" && (
                  <span className="sr-only"> next</span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <Check masjid={masjid} />
        )}
      </div>
      {jumuah && !jumuah.timeIs && (
        <p className="px-(--gutter) pt-1 text-xs text-muted-foreground">
          {jumuahTimeKind(undefined)}
        </p>
      )}
      {jumuah?.venue && (
        <div className="px-(--gutter)">
          <VenueLink venue={jumuah.venue} />
        </div>
      )}
    </div>
  );
}

/** The day as the clock board in a masjid lobby shows it: each prayer's start, then its iqama. */
export function DayBoard({
  masjid,
  schedule,
  now,
  day,
  marker,
}: {
  masjid: Masjid;
  schedule: Schedule;
  now: Now;
  day: ReturnType<typeof solarDay>;
  /** Says how old the shown times are, once that needs saying. */
  marker: string | null;
}) {
  const { daily } = schedule;
  const jumuah = <JumuahRow masjid={masjid} schedule={schedule} />;
  return (
    <section aria-labelledby="today-heading" className="flex flex-col gap-3">
      <div className="px-(--gutter)">
        <h2 id="today-heading" className="text-lg font-semibold">
          {formatWeekdayDate(now.date)}
        </h2>
        {marker && <p className="text-xs text-warning-foreground">{marker}</p>}
      </div>
      {(now.friday || masjid.jumuahOnly) && jumuah}
      {!masjid.jumuahOnly && (
        <div>
          <table className="w-full tabular-nums">
            <caption className="sr-only">Today’s prayers</caption>
            <thead className="text-[min(0.875rem,6vw)] text-muted-foreground">
              <tr>
                <th scope="col" className={cn(COLUMN, "text-left font-normal")}>
                  Prayer
                </th>
                <th
                  scope="col"
                  className={cn(COLUMN, "text-right font-normal")}
                >
                  Starts
                </th>
                <th
                  scope="col"
                  className={cn(COLUMN, "text-right font-normal")}
                >
                  Iqama
                </th>
              </tr>
            </thead>
            <tbody>
              {PRAYERS.map((prayer, k) => {
                const cell = daily[k];
                const start = day.events.find(({ label }) => label === prayer);
                const replaced =
                  prayer === "Dhuhr" && jumuahReplacesDhuhr(masjid, now);
                return (
                  <tr
                    key={prayer}
                    className={cn(
                      "h-14 border-t sm:h-16",
                      cell?.state === "next" && NEXT,
                      cell?.state === "past" && "text-subtle-foreground",
                    )}
                  >
                    <th
                      scope="row"
                      className={cn(
                        COLUMN,
                        "text-left text-[min(1.125rem,7vw)]",
                        cell?.state === "past"
                          ? "font-normal"
                          : "font-semibold",
                      )}
                    >
                      {prayer}
                      {cell?.state === "next" && (
                        <span className="sr-only"> next</span>
                      )}
                    </th>
                    <td
                      className={cn(COLUMN, "text-right text-[min(1rem,6vw)]")}
                    >
                      {start &&
                        day.clock.format(start.time).replace(/\s?[AP]M/, "")}
                    </td>
                    <td
                      className={cn(
                        COLUMN,
                        "text-right font-heading",
                        cell?.state !== "past" && "font-semibold",
                        cell?.time ? timeSize(cell.time) : "text-base",
                      )}
                    >
                      {replaced ? (
                        <Replaced />
                      ) : cell?.time ? (
                        formatTime(cell.time)
                      ) : (
                        <span className="font-sans">
                          <Check>
                            Check
                            <span className="sr-only"> with the masjid</span>
                          </Check>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="border-t px-(--gutter) pt-2 text-xs text-muted-foreground">
            Start times are calculated.
            {!daily.length &&
              " We have no recently confirmed iqama times, so check with the masjid."}
          </p>
        </div>
      )}
      {!now.friday && !masjid.jumuahOnly && jumuah}
    </section>
  );
}
