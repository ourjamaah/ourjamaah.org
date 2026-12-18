import {
  ChevronDownIcon,
  LocateFixedIcon,
  MoonIcon,
  MoonStarIcon,
  SunIcon,
  SunriseIcon,
  SunsetIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { solarDay, TAMPA_SKY } from "@/lib/solar-day";
import { formatDate } from "@/lib/time";
import { SkyChart, SkyPreview, useSkyMotion } from "./SkyChart";
import type { useNearest } from "./useNearest";

const eventIcons = {
  fajr: SunriseIcon,
  sunrise: SunriseIcon,
  dhuhr: SunIcon,
  asr: SunIcon,
  maghrib: SunsetIcon,
  isha: MoonIcon,
  midnight: MoonIcon,
  lastThird: MoonStarIcon,
};

const listLabels: Partial<Record<keyof typeof eventIcons, string>> = {
  maghrib: "Maghrib · Sunset",
  lastThird: "Last third begins",
};

export function SolarClock({
  location,
}: {
  /** Shared with the list, so one grant serves both. */
  location: ReturnType<typeof useNearest>;
}) {
  const [instant, setInstant] = useState<Date | null>(null);
  const [useTampa, setUseTampa] = useState(false);
  const { here, finding } = location;
  const local = !useTampa && here !== null;
  const place = useMemo(
    () =>
      !useTampa && here
        ? {
            latitude: here.lat,
            longitude: here.lng,
            zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          }
        : TAMPA_SKY,
    [useTampa, here],
  );
  const data = useMemo(
    () => instant && solarDay(instant, place),
    [instant, place],
  );
  const { motion, changed } = useSkyMotion(data?.isNight);
  const HeaderIcon = data?.isNight ? MoonIcon : SunIcon;
  const tonight = data?.isNight ? data.night : null;
  const next = data?.nextPrayer;
  const minutesLeft =
    next && instant
      ? Math.ceil((next.time.getTime() - instant.getTime()) / 60_000)
      : null;
  const hoursLeft = minutesLeft === null ? 0 : Math.floor(minutesLeft / 60);
  const countdown =
    minutesLeft === null
      ? null
      : hoursLeft > 0
        ? `${hoursLeft}h ${minutesLeft % 60}m`
        : `${minutesLeft} min`;
  // Naming the start that just passed keeps this line from reading as a rival to
  // a masjid's next iqama, which is still the earlier prayer until it is held.
  const previous = data?.previousEvent;
  const started =
    data &&
    previous &&
    `${previous.label} ${previous.key === "sunrise" ? "was" : "started"} ${data.clock.format(previous.time)}`;

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const now = new Date();
      setInstant(now);
      clearTimeout(timer);
      timer = setTimeout(tick, 60_000 - (now.getTime() % 60_000));
    };
    tick();
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);

  function switchPlace() {
    if (local) return setUseTampa(true);
    setUseTampa(false);
    if (!here) location.locate();
  }

  return (
    <Card
      render={
        <Collapsible render={<section aria-labelledby="solar-heading" />} />
      }
      className="sky-panel border-0 p-1"
      data-night={data?.isNight || undefined}
      data-live={changed || undefined}
      data-flipping={motion?.kind === "flip" || undefined}
    >
      <h2 id="solar-heading" className="sr-only">
        Sun and prayer times
      </h2>
      <CollapsibleTrigger className="group/sun w-full min-h-11 cursor-pointer rounded-lg px-3 py-2 text-left hover:bg-sky-foreground/5">
        <span className="flex flex-wrap items-center gap-2 sm:gap-5">
          <span className="min-w-0 flex-1 basis-28 wrap-break-word">
            <span className="flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold text-sky-muted">
              <HeaderIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-sky-sun"
              />
              {local ? "Calculated near you" : "Calculated for Tampa"}
            </span>
            <span className="mt-1 block text-balance text-base leading-tight sm:font-heading font-semibold text-sky-sun tabular-nums sm:text-xl">
              {!data
                ? "Calculating prayer starts…"
                : next
                  ? `${next.label} starts in ${countdown?.replace(" ", "\u00a0")}`
                  : "Next prayer start unavailable"}
            </span>
            {started && (
              <span className="mt-1 block text-xs text-sky-muted">
                {started}
              </span>
            )}
          </span>
          {data && <SkyPreview data={data} />}
          <span className="sr-only">Sun and prayer times</span>
          <ChevronDownIcon
            aria-hidden="true"
            className="size-4 shrink-0 group-aria-expanded/sun:rotate-180"
          />
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <SkyChart data={data} motion={motion} />
        <div className="mt-1 border-t border-sky-muted/25 px-2 pt-2 pb-2 sm:px-4">
          <div className="flex items-center justify-between gap-2">
            <p className="min-w-0 truncate text-xs text-sky-muted">
              {local ? "Your location" : "Tampa, Florida"}
              {data && ` · ${formatDate(data.date)}`}
            </p>
            <Button
              variant="ghost"
              size="touch"
              onClick={switchPlace}
              disabled={finding}
              className="shrink-0 text-sky-foreground hover:bg-sky-foreground/10 hover:text-sky-foreground"
            >
              {finding ? (
                // The button's own label says what is happening.
                <Spinner
                  role={undefined}
                  aria-label={undefined}
                  aria-hidden="true"
                  className="motion-reduce:animate-none"
                />
              ) : (
                <LocateFixedIcon aria-hidden="true" />
              )}
              {local ? "Use Tampa" : finding ? "Locating…" : "Use my location"}
            </Button>
          </div>
          {location.failed && (
            // The list's status line speaks the failure.
            <p className="text-xs text-sky-muted">
              Location unavailable. Showing Tampa.
            </p>
          )}
          {data && (
            <>
              {tonight && (
                <p className="border-t border-sky-muted/25 py-2 text-xs text-sky-muted">
                  Tonight is {Math.floor(tonight.minutes / 60)}h{" "}
                  {tonight.minutes % 60}m from Maghrib to Fajr. Islamic midnight
                  and the last third are measured across it.
                </p>
              )}
              <dl className="divide-y divide-sky-muted/20 border-t border-sky-muted/25 text-sm tabular-nums">
                {(tonight ?? data).events.map(({ key, label, time }) => {
                  const Icon = eventIcons[key];
                  return (
                    <div
                      key={key}
                      className="flex items-baseline justify-between gap-3 py-2"
                    >
                      <dt className="flex items-center gap-2">
                        <Icon
                          aria-hidden="true"
                          className="size-4 shrink-0 text-sky-sun"
                        />
                        {listLabels[key] ?? label}
                      </dt>
                      <dd className="font-semibold">
                        {data.clock.format(time)}
                      </dd>
                    </div>
                  );
                })}
              </dl>
              <p className="pt-2 text-xs text-sky-muted">
                North America method, standard Asr. See the directory for masjid
                iqama times.
              </p>
            </>
          )}
        </div>
      </CollapsibleContent>
    </Card>
  );
}
