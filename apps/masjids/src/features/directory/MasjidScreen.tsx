import {
  ArrowLeftIcon,
  GlobeIcon,
  MessageCircleIcon,
  NavigationIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { SITE } from "@/data/site";
import { directionsUrl, masjidPath } from "@/lib/links";
import type { Masjid } from "@/lib/masjid-schema";
import { readPins, writePins } from "@/lib/pins";
import { scheduleFor } from "@/lib/schedule";
import { markerFor, shownFor } from "@/lib/shown";
import { skyAt, solarDay, TAMPA_SKY } from "@/lib/solar-day";
import { upcoming } from "@/lib/upcoming";
import { cn } from "@/lib/utils";
import { CHECK, COMING_SOON } from "@/lib/wording";
import { DayBoard } from "./DayBoard";
import { MasjidNote, PinButton, TimesFootnote } from "./MasjidDetail";
import { MasjidMark } from "./MasjidMark";
import { MasjidSky } from "./MasjidSky";
import { ShareButton } from "./ShareButton";
import { SpecialTimes } from "./SpecialTimes";
import { useNow } from "./useNow";

/** Quiet actions on the sky take its text colour. */
const ON_SKY =
  "px-2 font-semibold text-current hover:bg-current/10 hover:text-current";

/** One masjid on its own page: what is next, then the whole day, then how to reach it. */
export default function MasjidScreen({
  masjid,
  ids,
}: {
  masjid: Masjid;
  ids: string[];
}) {
  // Null in the static page: times and sky wait until the browser knows the date.
  const now = useNow();
  const [pinned, setPinned] = useState(false);
  useEffect(() => setPinned(readPins(ids).includes(masjid.id)), [ids, masjid]);

  const schedule = scheduleFor(masjid, now);
  const shown = shownFor(masjid, schedule, "daily");
  const { location } = masjid;
  const day =
    now &&
    solarDay(
      new Date(),
      location
        ? { ...TAMPA_SKY, latitude: location.lat, longitude: location.lng }
        : TAMPA_SKY,
    );
  // With no daily times to count to, the coming Jumu‘ah is the next thing known.
  const next =
    now &&
    upcoming(
      masjid,
      schedule,
      schedule.next.kind === "none" ? "jumuah" : "daily",
      now,
    );
  const marker = markerFor(now, shown, "both");

  function togglePin() {
    const others = readPins(ids).filter((id) => id !== masjid.id);
    writePins(pinned ? others : [...others, masjid.id]);
    setPinned(!pinned);
  }

  return (
    <article>
      <header>
        <div
          className="masjid-sky relative overflow-x-clip"
          data-sky={day ? skyAt(day) : undefined}
        >
          <div className="site-shell relative z-10 pt-2 sm:min-h-96">
            <div className="-mx-2 flex flex-wrap items-start justify-between">
              <a
                className={cn(
                  buttonVariants({ variant: "ghost", size: "touch" }),
                  ON_SKY,
                )}
                href="/"
              >
                <ArrowLeftIcon aria-hidden="true" />
                All masjids
              </a>
              <div className="flex flex-wrap [&_button]:px-2 [&_button>.grid]:justify-items-end [&_button]:font-semibold [&_button]:text-current [&_button:hover]:bg-current/10 [&_button:hover]:text-current">
                <PinButton masjid={masjid} pinned={pinned} onPin={togglePin} />
                <ShareButton
                  variant="ghost"
                  shared={{
                    title: `${masjid.name} · ${SITE.name}`,
                    text: `${masjid.name} prayer times and directions`,
                    url: SITE.url + masjidPath(masjid),
                  }}
                >
                  <span>
                    Share<span className="sr-only"> {masjid.name}</span>
                  </span>
                </ShareButton>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <span className="shrink-0 rounded-md bg-card">
                <MasjidMark masjid={masjid} variant="detail" />
              </span>
              <div className="min-w-0">
                <h1 className="text-[min(1.875rem,10vw)] leading-tight font-bold tracking-tight wrap-break-word sm:text-4xl">
                  {masjid.name}
                </h1>
                {masjid.arabicName && (
                  <p lang="ar" dir="rtl" className="w-fit text-lg">
                    {masjid.arabicName}
                  </p>
                )}
              </div>
            </div>
            {/* Holds its room in the static page, so nothing moves when the time arrives. */}
            <div className="mt-3 min-h-26 sm:mt-6 sm:min-h-32">
              {next ? (
                <>
                  <p
                    className={cn(
                      "font-heading font-bold tracking-tight tabular-nums",
                      next.time.length > 8
                        ? "text-[min(2.25rem,13vw)] leading-none sm:text-5xl sm:leading-none"
                        : "text-[min(4.5rem,22vw)] leading-none sm:text-8xl sm:leading-none",
                    )}
                  >
                    {next.time.replace(/ [AP]M$/, "")}
                    {next.time.endsWith("M") && (
                      <span className="font-sans text-2xl tracking-normal">
                        {" "}
                        {next.time.slice(-2)}
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-lg font-bold">
                    {next.label}{" "}
                    {next.when === "Friday"
                      ? "Friday"
                      : next.when.toLowerCase()}
                  </p>
                  {next.venue && <p>At {next.venue.name}</p>}
                </>
              ) : (
                now && (
                  <p className="max-w-sm pt-4 font-heading text-3xl font-bold text-balance">
                    {masjid.comingSoon
                      ? COMING_SOON
                      : (shown.next?.line ?? CHECK)}
                  </p>
                )
              )}
            </div>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 40"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-10 w-full fill-sky opacity-35 forced-colors:hidden"
          >
            <path d="M0 40V18Q12 0 25 16T50 12T78 18T100 6V40Z" />
          </svg>
          <div className="site-shell pointer-events-none relative z-10 max-sm:w-full sm:absolute sm:inset-x-0 sm:bottom-0">
            <MasjidSky
              day={day}
              className="mx-auto block w-full max-w-md sm:mr-0 sm:w-3/5 sm:max-w-none lg:max-w-xl forced-colors:hidden"
            />
          </div>
        </div>
        <div className="sky-panel py-4 max-sm:pt-12">
          <div className="site-shell">
            <a
              className={cn(
                buttonVariants({ size: "touch" }),
                "bg-sky-foreground px-6 text-base font-bold text-sky hover:bg-sky-muted data-pressed:bg-sky-muted max-sm:w-full forced-colors:bg-sky forced-colors:text-sky-foreground",
              )}
              href={directionsUrl(next?.venue ?? masjid)}
              target="_blank"
              rel="noopener"
            >
              <NavigationIcon aria-hidden="true" />
              <span>
                Directions
                <span className="sr-only">
                  {" "}
                  to {next?.venue?.name ?? masjid.name}
                </span>
              </span>
            </a>
          </div>
        </div>
      </header>
      <div className="site-shell mt-6 grid gap-8 md:grid-cols-[1.7fr_1fr] md:gap-14">
        <div className="-mx-(--gutter) min-w-0 [--gutter:clamp(0.75rem,3vw,2rem)] md:[--gutter:1rem]">
          {now && day && !masjid.comingSoon && (
            <DayBoard
              masjid={masjid}
              schedule={schedule}
              now={now}
              day={day}
              marker={marker}
            />
          )}
        </div>
        <div className="flex min-w-0 flex-col items-start gap-3">
          <MasjidNote masjid={masjid} />
          {shown.changes.map((line) => (
            <p key={line} className="font-semibold">
              {line}
            </p>
          ))}
          <SpecialTimes special={schedule.special} />
          <address className="text-base not-italic">{masjid.address}</address>
          <div className="flex flex-wrap gap-2">
            {masjid.whatsapp && (
              <a
                className={buttonVariants({
                  variant: "outline",
                  size: "touch",
                })}
                href={masjid.whatsapp.url}
                target="_blank"
                rel="noopener"
              >
                <MessageCircleIcon aria-hidden="true" />
                <span>
                  WhatsApp<span className="sr-only"> for {masjid.name}</span>
                </span>
              </a>
            )}
            {masjid.website && (
              <a
                className={buttonVariants({
                  variant: "outline",
                  size: "touch",
                })}
                href={masjid.website}
                target="_blank"
                rel="noopener"
              >
                <GlobeIcon aria-hidden="true" />
                <span>
                  Website<span className="sr-only"> for {masjid.name}</span>
                </span>
              </a>
            )}
          </div>
          <TimesFootnote masjid={masjid} schedule={schedule} />
        </div>
      </div>
    </article>
  );
}
