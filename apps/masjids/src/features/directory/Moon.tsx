import {
  FAST_NAMES,
  type fastNotice,
  type lunarMonth,
  moonPath,
} from "@/lib/moon";
import { formatDate, formatWeekdayDate } from "@/lib/time";
import { cn } from "@/lib/utils";

type Lunar = NonNullable<ReturnType<typeof lunarMonth>>;

/** The moon at a phase: the lit part over a faint dark side and an outline, so a new moon still shows. */
export function MoonDisc({ phase, r }: { phase: number; r: number }) {
  const line = r / 10;
  return (
    <>
      <circle r={r} fill="var(--moon)" fillOpacity=".16" />
      <path d={moonPath(phase, r)} fill="var(--moon)" />
      <circle
        r={r - line / 2}
        fill="none"
        stroke="var(--night-line)"
        strokeWidth={line}
        strokeOpacity=".7"
      />
    </>
  );
}

export function Moon({
  phase,
  className,
}: {
  phase: number;
  className?: string;
}) {
  return (
    <svg viewBox="-12 -12 24 24" aria-hidden="true" className={className}>
      <MoonDisc phase={phase} r={10.5} />
    </svg>
  );
}

/** A coming fast: one line, then its days as a row like the five prayer starts, with today underlined and days already fasted quiet. */
export function FastDays({
  notice,
  phase,
  date,
  islamicDay,
}: {
  notice: NonNullable<ReturnType<typeof fastNotice>>;
  phase: number;
  /** Today's calendar date. */
  date: string;
  /** The Islamic day: tomorrow's date once Maghrib has passed. */
  islamicDay: string;
}) {
  return (
    <span className="mt-2 block border-t border-sky-muted/25 pt-2">
      <span className="flex items-center gap-2 text-sm font-semibold">
        <Moon phase={phase} className="size-4.5 shrink-0" />
        {notice.text}
      </span>
      <span className="mt-1 grid auto-cols-fr grid-flow-col gap-1 text-center tabular-nums">
        {notice.days.map((day) => {
          const current = day === date && day === islamicDay;
          return (
            <span
              key={day}
              className={cn(
                "py-1",
                current && "shadow-[inset_0_-2px_0_var(--sky-sun)]",
              )}
            >
              <span
                className={cn(
                  "block text-xs",
                  current ? "font-semibold text-sky-sun" : "text-sky-muted",
                )}
              >
                {formatWeekdayDate(day).slice(0, 3)}
              </span>
              <span
                className={cn(
                  "block text-sm",
                  day >= islamicDay ? "font-semibold" : "text-sky-muted",
                )}
              >
                {formatDate(day)}
                {current && <span className="sr-only"> today</span>}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

/** The Hijri date, the month as one moon per day with the fast days drawn larger under their name, and their dates. */
export function LunarMonth({
  lunar,
  phaseName,
  islamicDay,
}: {
  lunar: Lunar;
  phaseName: string;
  islamicDay: string;
}) {
  const { days, fasts, white, whitePassed } = lunar;
  const last = days.at(-1);
  const cell = ({ date, day, phase, fast }: Lunar["days"][number]) => {
    const today = date === islamicDay;
    return (
      <span
        key={date}
        className={cn(
          "min-w-0 flex-1 text-center",
          today && "shadow-[inset_0_-2px_0_var(--sky-sun)]",
        )}
      >
        <Moon phase={phase} className="block w-full px-[0.5px]" />
        <span
          className={cn(
            "-mx-2 block h-4.5 text-xs font-semibold whitespace-nowrap",
            today ? "text-sky-sun" : "text-sky-muted",
          )}
        >
          {/* The last day's number would run into today's beside it. */}
          {today ||
          day === 1 ||
          fast ||
          (day === last?.day && lunar.day < day - 1)
            ? day
            : ""}
        </span>
      </span>
    );
  };
  // A fast's days sit together under its name; the days between stand alone.
  const strip = days.flatMap((day, index) => {
    if (!day.fast) return [cell(day)];
    if (days[index - 1]?.fast === day.fast) return [];
    const group = days.filter(({ fast }) => fast === day.fast);
    return [
      <span
        key={day.fast}
        className="min-w-0"
        style={{ flex: group.length * 2.3 }}
      >
        <span className="mb-1 flex justify-center border-b border-sky-muted/70 pb-0.5 text-xs font-semibold whitespace-nowrap">
          {FAST_NAMES[day.fast]}
        </span>
        <span className="flex gap-0.5">{group.map(cell)}</span>
      </span>,
    ];
  });
  const named = fasts.find(
    ({ kind, days }) => kind !== "white" && (days.at(-1) ?? "") >= islamicDay,
  );
  const range =
    white.length > 0 &&
    `${formatWeekdayDate(white[0])} to ${formatWeekdayDate(white.at(-1) ?? white[0])}.`;
  return (
    <div className="mt-2 border-t border-sky-muted/25 pt-2">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-semibold">
          {lunar.day} {lunar.monthName} {lunar.year}
        </p>
        <p className="text-xs text-sky-muted">{phaseName}</p>
      </div>
      <div
        role="img"
        aria-label={`The moon on each day of ${lunar.monthName}. Today is day ${lunar.day} of ${days.length}.`}
        className="mt-1.5 flex items-end gap-px"
      >
        {strip}
      </div>
      <div className="mt-2 space-y-1 text-sm">
        {named && (
          <p>
            {named.kind === "ashura"
              ? `Ashura is expected ${formatWeekdayDate(named.days[1])}. The day before is fasted with it.`
              : `The Day of Arafah is expected ${formatWeekdayDate(named.days[0])}, a fast for those not on Hajj.`}
          </p>
        )}
        <p>
          {lunar.month === 9
            ? "Ramadan: the whole month is fasted."
            : !range
              ? "This month’s white days have passed. Next month is Ramadan."
              : whitePassed
                ? `This month’s white days have passed. Next: ${range}`
                : `White days: ${range}`}
          {lunar.month !== 9 &&
            white.length === 2 &&
            " The 13th is a day of Tashreeq and is not fasted."}
        </p>
        {lunar.month === 10 && (
          <p>Six days of Shawwal are a sunnah fast, on any days after Eid.</p>
        )}
      </div>
      <p className="mt-1 text-xs text-sky-muted">
        Umm al-Qura calendar. A local moon sighting can differ by a day.
      </p>
    </div>
  );
}
