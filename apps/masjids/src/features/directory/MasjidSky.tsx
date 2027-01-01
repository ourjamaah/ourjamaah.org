import { useId } from "react";
import { moonPhase } from "@/lib/moon";
import { HORIZON, skyAt, type solarDay } from "@/lib/solar-day";
import { MoonDisc } from "./Moon";
import { Courtyard } from "./PrayerArt";

/** Where the scene's water line is, and how far above it the sun peaks, in SVG units. */
const WATER = 224;
const PEAK = 175;

function Palm({ x, size }: { x: number; size: number }) {
  return (
    <path
      transform={`translate(${x} ${WATER}) scale(${size})`}
      d="M-3 0 0-46 4 0ZM1-44Q-16-58-30-44-16-50 0-42-20-44-24-28-12-40 1-42 20-44 26-28 16-50 0-43 18-60 32-46 16-50 1-44-4-62-16-62-4-54 1-44Z"
    />
  );
}

/**
 * A masjid by the water, under today's sun or tonight's moon at its real place along the
 * chart the Now screen draws. Decoration: the same picture for every masjid.
 */
export function MasjidSky({
  day,
  className,
}: {
  day: ReturnType<typeof solarDay> | null;
  className?: string;
}) {
  const clip = useId();
  const night = day?.isNight ? day.night : null;
  const path = night?.path ?? day?.path ?? "";
  const top = Math.min(...path.split(" ").map((p) => Number(p.split(",")[1])));
  const rise = PEAK / (HORIZON - top);
  const light = day && (night ? night.point(day.instant) : day.sun);
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 480 ${WATER}`}
      className={className}
      overflow="visible"
    >
      <clipPath id={clip}>
        <path d={`M0-20H480V${WATER}H0Z`} />
      </clipPath>
      {day && path && (
        <g clipPath={`url(#${clip})`}>
          <polyline
            points={path}
            transform={`translate(0 ${WATER}) scale(1 ${rise}) translate(0 ${-HORIZON})`}
            fill="none"
            stroke="currentColor"
            strokeOpacity=".4"
            strokeWidth="1.5"
            strokeDasharray="1 6"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          {light && (
            <g
              transform={`translate(${light.x} ${WATER - (HORIZON - light.y) * rise})`}
            >
              {night ? (
                <MoonDisc phase={moonPhase(day.instant)} r={20} />
              ) : (
                <circle
                  r="24"
                  // A pale sun on the gold sky, a gold one on the pale skies.
                  fill={
                    skyAt(day) === "gold" ? "var(--moon)" : "var(--sun-core)"
                  }
                  stroke="var(--sun-ray)"
                  strokeWidth="2"
                />
              )}
            </g>
          )}
        </g>
      )}
      <g fill="var(--green-990)" color="var(--green-990)">
        <Palm x={48} size={1.6} />
        <Palm x={440} size={1.8} />
        <g transform={`translate(92 ${WATER - 100 * 1.85}) scale(1.85)`}>
          <g fill="currentColor">
            <Courtyard />
          </g>
        </g>
      </g>
      <path
        fill="var(--sky-sun)"
        opacity=".8"
        transform={`translate(240 ${WATER + 12}) scale(1.6)`}
        d="M-23 0h46l-25 2zm5 7h28l-15 2zm10 6h24l-9 2z"
      />
    </svg>
  );
}
