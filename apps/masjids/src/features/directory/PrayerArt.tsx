import { useId } from "react";
import type { Masjid } from "@/lib/masjid-schema";
import type { PRAYERS } from "@/lib/schedule";

type Prayer = (typeof PRAYERS)[number];

const skies = {
  Fajr: ["var(--sky-night)", "var(--night-line)", "var(--sky-sun)", 83],
  Dhuhr: ["var(--sky-muted)", "var(--moon)", "var(--sky-foreground)", 35],
  Asr: ["var(--sky-muted)", "var(--sky-sun)", "var(--sun-ring)", 59],
  Maghrib: ["var(--night-third)", "var(--dusk)", "var(--sun-ray)", 88],
  Isha: ["var(--sky-night)", "var(--night-line)", "var(--sky)", 42],
} as const;

function Skyway() {
  return (
    <g>
      <path
        fill="var(--sky)"
        d="M0 100V87h27v-9h5v7h4V73h6v10h6v-6h4v10h8v4h15v10Z"
        opacity=".66"
      />
      <path
        strokeWidth="3"
        stroke="currentColor"
        fill="none"
        d="M0 98Q83 76 160 80M96 98V42m5 56V42M48 91v8m88-20v21"
      />
      <path
        fill="none"
        stroke="currentColor"
        d="M58 85 96 47 67 84 96 56 76 83 96 65 86 82 96 73M101 47l37 32-37-23 28 23-28-14 17 14-17-6"
      />
    </g>
  );
}

function Courtyard() {
  return (
    <g>
      <path d="M0 102V83h38v-6h12v-6h60v6h12v6h38v19ZM54 69C48 51 73 46 80 34 87 46 112 51 106 69Z" />
      {[35, 125].map((x) => (
        <path
          key={x}
          transform={`translate(${x})`}
          d="M-4 85V53h-2v-3h3l3-18 3 18h3v3H4v32Z"
        />
      ))}
      <path
        fill="var(--sky-sun)"
        d="M73 100V87q0-5 7-10 7 5 7 10v13Zm-14-6V84l3-4 3 4v10Zm36 0V84l3-4 3 4v10Z"
      />
      <path fill="none" stroke="var(--sky-sun)" d="M50 70h60M80 37v-8" />
    </g>
  );
}

function Marina() {
  return (
    <g>
      <path
        fill="var(--sky)"
        opacity=".7"
        d="M0 99V88l24-4 21 4 13-5 12 6 30-5 34 3 26-8v20Z"
      />
      {["translate(93 100)", "translate(45 94) scale(.48)"].map((t) => (
        <g transform={t} key={t}>
          <path d="M-26-7h51L15 0h-31Z" />
          <path fill="var(--moon)" d="M-2-59v49h-23q17-21 23-49Z" />
          <path fill="var(--sky-sun)" d="M2-55q17 23 17 45H2Z" />
          <path stroke="currentColor" d="M0-62v56" />
        </g>
      ))}
    </g>
  );
}

function Lanterns() {
  return (
    <g>
      {["translate(103 66)", "translate(45 46) scale(.64)"].map((t) => (
        <g transform={t} key={t} stroke="var(--sky-sun)" strokeLinejoin="round">
          <path d="M0-90v62M-15-12Q-14-21 0-28Q14-21 15-12L12-8v27l3 3L0 32l-15-10 3-3V-8Z" />
          <path
            fill="var(--sun-core)"
            d="M-9 16V-5l2 2v19Zm6 0V-4l3-4 3 4v20Zm10 0V-3l2-2v21Z"
          />
          <path fill="none" d="M-14-12h28M-14 21h28M-7-12l7-14 7 14M0 32v7" />
          <circle cy="40" r="2" fill="var(--sky-sun)" />
        </g>
      ))}
    </g>
  );
}

function Ramadan() {
  return (
    <g>
      <path
        fill="var(--sky)"
        d="M10 99V85h14v-7h13v10h9V72h4v9h9v18Zm96 0V78h9V64h5v20h9V71h5v10h16v18Z"
      />
      <path d="M12 100V91h20v-5h23V73h7V57h-2v-4h3l2-11 2 11h3v4h-2v16h7v-4h36v14h10v6h28v11ZM76 68c-3-12 13-16 17-24 5 8 20 12 17 24Z" />
      <path
        fill="var(--sky-sun)"
        d="M88 98V83q0-4 5-7 5 3 5 7v15Zm-9-7v-9l2-3 2 3v9zm24 0v-9l2-3 2 3v9zM45 34a17 17 0 1 0 14 27 17 17 0 0 1-14-27Z"
      />
      <path stroke="var(--sky-sun)" d="M43 0v35m72-35v34M76 69h34" />
      <path fill="var(--sky-sun)" d="m115 30 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
    </g>
  );
}

function Eid() {
  return (
    <g>
      <path
        fill="none"
        stroke="var(--sky)"
        strokeWidth="1.5"
        d="M4 20Q80 79 156 20"
      />
      {Array.from({ length: 11 }, (_, i) => {
        const x = 20 + i * 12;
        const y = 49.5 - 29.5 * ((x - 80) / 76) ** 2;
        return (
          <path
            key={x}
            transform={`translate(${x} ${y}) rotate(${(80 - x) * 0.5})`}
            fill={["var(--dusk)", "var(--sky)", "var(--sky-sun)"][i % 3]}
            d="M-5 0H5L0 11Z"
          />
        );
      })}
      <path d="M0 100V79h21v-5h9V60l3-9 3 9v14h8v5h72v-5h8V60l3-9 3 9v14h9v5h21v21Z" />
      <path
        fill="var(--sky)"
        d="M45 78q-4-7 11-15 15 8 11 15zm20 0q-1-7 15-18 16 11 15 18zm28 0q-4-7 11-15 15 8 11 15z"
      />
      {[32, 56, 80, 104, 128].map((x) => (
        <path
          key={x}
          transform={`translate(${x} 0)`}
          fill="var(--sky-sun)"
          d="M-6 98v-9q0-4 6-7 6 3 6 7v9Z"
        />
      ))}
    </g>
  );
}

function DhulHijjah() {
  return (
    <g>
      <path
        fill="var(--sky)"
        opacity=".7"
        d="M0 80l33-20 17 10 17-6 24 8 33-21 36 24v25H0Z"
      />
      <path d="M0 90l22-16 17 4 14-5 30 9 34-12 28 9 15-4v25H0Z" />
      <path fill="var(--sky-muted)" d="M0 88h160v60H0Z" />
      <path fill="var(--moon)" d="M0 96h160v52H0Z" />
      {[25, 135].map((x) => (
        <path
          key={x}
          transform={`translate(${x} 0)`}
          fill="var(--moon)"
          d="M-4 90V65h-2v-3h3V50l3-10 3 10v12h3v3H4v25Z"
        />
      ))}
      {[24, 38, 52, 108, 122, 136].map((x) => (
        <path
          key={x}
          transform={`translate(${x} 0)`}
          d="M-5 95v-9q5-10 10 0v9Z"
        />
      ))}
      <path fill="var(--sky-muted)" d="M14 118l48-15 52 1 32 18-59 10Z" />
      <path d="M49 65l37-12 27 11v44l-27 11-37-10Z" />
      <path fill="var(--sky)" d="M86 53l27 11v44l-27 11Z" />
      <path
        fill="var(--sky-sun)"
        d="M49 72l37-12 27 11v4L86 64 49 76Zm24 12 8-2v19l-8 1Z"
      />
      <path
        stroke="var(--sky-sun)"
        fill="none"
        strokeDasharray="3 3"
        d="M49 80l37-12 27 11"
      />
    </g>
  );
}

// This calendar only picks decorative artwork. Prayer times always come from the masjid.
const calendar = new Intl.DateTimeFormat("en-US", {
  calendar: "islamic-umalqura",
  timeZone: "UTC",
  month: "numeric",
  day: "numeric",
});

function seasonalScene(date: string, masjid: Pick<Masjid, "eid" | "ramadan">) {
  const eid = masjid.eid?.find(
    (e) => Math.abs(Date.parse(e.date) - Date.parse(date)) <= 14 * 86400000,
  );
  if (eid?.date === date) return Eid;
  if (masjid.ramadan?.some((r) => r.from <= date && date <= r.to))
    return Ramadan;
  if (eid) {
    if (date > eid.date) return null;
    if (eid.eid === "fitr") return Ramadan;
    return Date.parse(eid.date) - Date.parse(date) <= 9 * 86400000
      ? DhulHijjah
      : null;
  }
  if (calendar.resolvedOptions().calendar !== "islamic-umalqura") return null;
  const parts = calendar.formatToParts(Date.parse(date));
  const month = Number(parts.find((p) => p.type === "month")?.value);
  const day = Number(parts.find((p) => p.type === "day")?.value);
  if (month === 9) return Ramadan;
  if ((month === 10 && day === 1) || (month === 12 && day === 10)) return Eid;
  if (month === 12 && day < 10) return DhulHijjah;
  return null;
}

// The directory-wide sky has no masjid-specific calendar. Use the same
// decorative calendar as the pinned cards, with a Tampa skyline by default.
export function SolarLandscape({ date }: { date: string }) {
  const Scene = seasonalScene(date, {}) ?? Skyway;
  if (Scene === DhulHijjah)
    return (
      <g
        transform="translate(152 47) scale(1.1)"
        color="var(--sky-night)"
        fill="currentColor"
      >
        <DhulHijjah />
      </g>
    );
  return (
    <g
      transform="translate(128 54) scale(1.4)"
      color="var(--sky-muted)"
      fill="currentColor"
    >
      <Scene />
    </g>
  );
}

const scenes = [Skyway, Courtyard, Marina, Lanterns];

// Use Tampa's calendar date as a day number. DST and New Year's Day never reset the cycle.
function weeklyScene(date: string) {
  const weeks = Math.floor(
    (Date.parse(date) - Date.parse("1970-01-05")) / 604800000,
  );
  return scenes[weeks % scenes.length];
}

export function PrayerArt({
  date,
  prayer,
  masjid,
}: {
  date: string;
  prayer: Prayer;
  masjid: Pick<Masjid, "eid" | "ramadan">;
}) {
  const id = useId();
  const Scene = seasonalScene(date, masjid) ?? weeklyScene(date);
  const [top, mid, horizon, y] = skies[prayer];
  const arch =
    "M14 145V76Q14 43 48 27Q67 18 80 5Q93 18 112 27Q146 43 146 76V145Z";
  const x = Scene === Skyway ? 69 : Scene === Courtyard ? 57 : 65;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 148"
      className="pointer-events-none w-full"
    >
      <defs>
        <linearGradient id={id + "sky"} x2="0" y2="1">
          <stop stopColor={top} />
          <stop offset=".68" stopColor={mid} />
          <stop offset="1" stopColor={horizon} />
        </linearGradient>
        <clipPath id={id + "window"}>
          <path d={arch} />
        </clipPath>
      </defs>
      <path
        d={arch}
        fill="none"
        stroke="var(--sky-sun)"
        strokeWidth="1.5"
        transform="translate(-5.6 -4) scale(1.07 1.04)"
      />
      <g
        clipPath={`url(#${id}window)`}
        color="var(--sky-night)"
        fill="currentColor"
      >
        <rect width="160" height="102" fill={`url(#${id}sky)`} />
        {prayer === "Isha" && Scene === Ramadan ? null : prayer === "Isha" ? (
          <path
            fill="var(--moon)"
            transform={
              Scene === Courtyard ? "translate(7 16) scale(.68)" : undefined
            }
            d="M77 24a15 15 0 1 0 12 22 16 16 0 0 1-12-22"
          />
        ) : (
          <circle cx={x} cy={y} r="15" fill="var(--moon)" />
        )}
        {prayer === "Fajr" || prayer === "Isha" ? (
          <g fill="var(--sky-foreground)">
            {[
              [42, 35],
              [62, 24],
              [118, 48],
              [82, 16],
              [95, 32],
              [29, 61],
              [130, 68],
              [55, 54],
            ].map(([a, b]) => (
              <path
                key={a}
                transform={`translate(${a} ${b})`}
                d="M0-3Q0 0 2 0Q0 0 0 3Q0 0-2 0Q0 0 0-3"
              />
            ))}
          </g>
        ) : (
          <path
            fill="none"
            stroke="var(--sky)"
            strokeLinecap="round"
            d="M80 26q3 0 5 2l4-4m-16 8q2 0 3 2l3-3"
          />
        )}
        <path fill="var(--sky)" d="M0 98h160v50H0Z" />
        {Scene === DhulHijjah ? (
          <DhulHijjah />
        ) : (
          <>
            {" "}
            <Scene />
            <path
              fill="var(--sky-muted)"
              opacity=".48"
              d="M12 104h60l-25 2zm80 3h60l-40 2zm-56 9h51l-22 2zm39 12h62l-40 2zm-45 9h62l-31 2Z"
            />
            <path
              fill="var(--sky-sun)"
              transform={`translate(${x} 0)`}
              d="M-23 101h46l-25 2zm5 7h28l-15 2zm10 5h24l-9 2zm-8 8h20l-13 2zm10 6h10l-5 2Z"
            />
            <path d="M0 148v-43q14 6 21 18l-1-18 10 22q5-11 21-14l-14 16 17-3-14 10 36 12Zm160 0v-49l-20 22 2-16-13 20-11-9 4 15-18-5 9 11-36 11Z" />
          </>
        )}
      </g>
    </svg>
  );
}
