import { type lunarMonth, moonPath } from "@/lib/moon";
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

/** The white days as a row like the five prayer starts: today underlined, days already fasted quiet. */
export function WhiteDays({
  lunar,
  notice,
  phase,
  date,
  islamicDay,
}: {
  lunar: Lunar;
  notice: string;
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
        {notice}
      </span>
      <span className="mt-1 grid auto-cols-fr grid-flow-col gap-1 text-center tabular-nums">
        {lunar.white.map((day) => {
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

/** The Hijri date, the month as one moon per day with the white days drawn larger, and their dates. */
export function LunarMonth({
  lunar,
  phaseName,
  islamicDay,
}: {
  lunar: Lunar;
  phaseName: string;
  islamicDay: string;
}) {
  const { days, white, whitePassed } = lunar;
  const last = days.at(-1);
  const cell = ({
    date,
    day,
    phase,
    white: isWhite,
  }: Lunar["days"][number]) => {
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
          isWhite ||
          (day === last?.day && lunar.day < day - 1)
            ? day
            : ""}
        </span>
      </span>
    );
  };
  const marked = days.filter((day) => day.white);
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
        {days.filter((day) => day.day < (marked[0]?.day ?? 99)).map(cell)}
        {marked.length > 0 && (
          <span className="min-w-0" style={{ flex: `${marked.length * 2.3}` }}>
            <span className="mx-0.5 mb-1 block border-b border-sky-muted/70 pb-0.5 text-center text-xs font-semibold whitespace-nowrap">
              White days
            </span>
            <span className="flex gap-0.5">{marked.map(cell)}</span>
          </span>
        )}
        {days.filter((day) => day.day > (marked.at(-1)?.day ?? 99)).map(cell)}
      </div>
      <p className="mt-2 text-sm">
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
      <p className="mt-1 text-xs text-sky-muted">
        Umm al-Qura calendar. A local moon sighting can differ by a day.
      </p>
    </div>
  );
}
