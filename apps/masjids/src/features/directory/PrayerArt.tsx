import { useId } from "react";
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

const scenes = [Skyway, Courtyard, Marina, Lanterns];

// Use Tampa's calendar date as a day number. DST and New Year's Day never reset the cycle.
function weeklyScene(date: string) {
  const weeks = Math.floor(
    (Date.parse(date) - Date.parse("1970-01-05")) / 604800000,
  );
  return scenes[weeks % scenes.length];
}

export function PrayerArt({ date, prayer }: { date: string; prayer: Prayer }) {
  const id = useId();
  const Scene = weeklyScene(date);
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
        {prayer === "Isha" ? (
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
      </g>
    </svg>
  );
}
