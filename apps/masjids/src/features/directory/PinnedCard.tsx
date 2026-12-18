import {
  ChevronDownIcon,
  CloudSunIcon,
  MoonIcon,
  NavigationIcon,
  SunIcon,
  SunriseIcon,
  SunsetIcon,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { FOCUS } from "@/lib/focus";
import { directionsUrl } from "@/lib/links";
import type { Masjid } from "@/lib/masjid-schema";
import { PRAYERS, type Schedule } from "@/lib/schedule";
import { markerFor, shownFor, type View } from "@/lib/shown";
import { formatTime, type Now } from "@/lib/time";
import { upcoming } from "@/lib/upcoming";
import { cn } from "@/lib/utils";
import { CHECK, COMING_SOON } from "@/lib/wording";
import {
  ArabicName,
  JumuahLine,
  MasjidNote,
  PinButton,
  PlaceLine,
  SourceAndActions,
} from "./MasjidDetail";
import { MasjidMark } from "./MasjidMark";
import { PrayerArt } from "./PrayerArt";
import { SpecialTimes } from "./SpecialTimes";
import { Check, DailyGrid, Replaced } from "./Times";

const PRAYER_ICONS = [SunriseIcon, SunIcon, CloudSunIcon, SunsetIcon, MoonIcon];

/** Every time the masjid has confirmed, one per line, with Jumu‘ah beside them. */
function FullSchedule({
  masjid,
  schedule,
  view,
}: {
  masjid: Masjid;
  schedule: Schedule;
  view: View;
}) {
  const jumuah = <JumuahLine masjid={masjid} schedule={schedule} />;
  return (
    <div className="flex flex-col gap-2">
      {view === "jumuah" && jumuah}
      {schedule.daily.length > 0 ? (
        <dl className="divide-y tabular-nums">
          {schedule.daily.map(({ time, state }, k) => {
            const Icon = PRAYER_ICONS[k];
            return (
              <div
                key={PRAYERS[k]}
                className={cn(
                  "flex flex-wrap items-center justify-between gap-x-3 px-2 py-2",
                  state === "next" && "rounded-md bg-accent font-bold",
                  state === "past" && "text-subtle-foreground",
                )}
              >
                <dt className="flex items-center gap-2">
                  <Icon aria-hidden="true" className="size-4 shrink-0" />
                  {PRAYERS[k]}
                </dt>
                <dd className="text-base font-semibold">
                  {time ? formatTime(time) : <Replaced />}
                  {state === "next" && <span className="sr-only"> next</span>}
                </dd>
              </div>
            );
          })}
        </dl>
      ) : (
        !masjid.jumuahOnly && (
          <p className="text-sm">
            Daily iqama: <Check masjid={masjid} />
          </p>
        )
      )}
      {view === "daily" && jumuah}
    </div>
  );
}

export function PinnedCard({
  masjid,
  schedule,
  miles,
  now,
  view,
  onPin,
}: {
  masjid: Masjid;
  schedule: Schedule;
  miles?: number;
  now: Now;
  view: View;
  onPin: () => void;
}) {
  const shown = shownFor(masjid, schedule, view);
  const marker = markerFor(now, shown, "both");
  const next = upcoming(masjid, schedule, view, now);
  // Directions goes where the time on the card is prayed.
  const venue = next ? next.venue : shown.venue;
  const headingId = `pinned-${masjid.id}`;

  return (
    <Card
      render={<Collapsible render={<section aria-labelledby={headingId} />} />}
      // Lets the cards glide when one joins or leaves the group (Directory pin).
      style={{ viewTransitionName: `pin-${masjid.id}` }}
      className="group/card grid gap-0 overflow-hidden md:row-span-2 md:grid-rows-subgrid md:gap-y-0"
    >
      <div className="sky-panel @container/hero relative isolate flex min-w-0 flex-col items-start gap-1 p-4 wrap-break-word">
        <div className="flex w-full items-start justify-between gap-2">
          <p className="min-w-0 pt-3 text-xs font-bold tracking-wider text-sky-sun uppercase">
            {next ? `Next · ${next.label}` : "Prayer times"}
          </p>
          <div className="shrink-0 [&_button]:text-sky-muted [&_button:hover]:bg-sky-foreground/10 [&_button:hover]:text-sky-foreground">
            <PinButton masjid={masjid} pinned onPin={onPin} iconOnly />
          </div>
        </div>
        {next ? (
          <div className="flex w-full items-center justify-between gap-1">
            <div className="min-w-0 flex-1">
              <p
                className={cn(
                  "max-w-full font-heading leading-tight font-semibold tabular-nums",
                  // "After sunset" and the like need a smaller size on a phone.
                  next.time.length > 8 ? "text-3xl" : "text-5xl",
                )}
              >
                {next.time.endsWith("M") ? (
                  <>
                    {next.time.slice(0, -3)}{" "}
                    <span className="font-sans text-xl">
                      {next.time.slice(-2)}
                    </span>
                  </>
                ) : (
                  next.time
                )}
              </p>
              {next.when && (
                <p className="text-sm text-sky-muted">{next.when}</p>
              )}
            </div>
            <div className="flex w-[40%] max-w-36 shrink-0 justify-end @max-[15rem]/hero:hidden forced-colors:hidden">
              <PrayerArt
                masjid={masjid}
                date={now.date}
                prayer={
                  view === "jumuah" ||
                  masjid.jumuahOnly ||
                  schedule.next.kind === "jumuah"
                    ? "Dhuhr"
                    : schedule.next.kind === "prayer"
                      ? schedule.next.prayer
                      : "Fajr"
                }
              />
            </div>
          </div>
        ) : (
          <p className="text-xl font-bold">
            {shown.times === "unconfirmed"
              ? masjid.comingSoon
                ? COMING_SOON
                : CHECK
              : (shown.next?.line ?? "Confirmed times are below")}
          </p>
        )}
        <div className="mt-4 flex w-full flex-wrap items-center justify-between gap-2">
          <div className="min-w-0 flex-1 basis-40">
            <h3 className="w-full font-heading text-xl font-bold">
              <CollapsibleTrigger
                data-key={FOCUS.row(masjid.id)}
                className="group/details flex min-h-11 w-full items-center gap-3 rounded-md text-left"
              >
                <span className="shrink-0 rounded-md bg-card text-card-foreground">
                  <MasjidMark masjid={masjid} variant="pinned" />
                </span>
                <span className="min-w-0 flex-1">
                  <span id={headingId} className="block">
                    {masjid.name}
                  </span>
                  <span className="flex items-center gap-1 font-sans text-sm font-semibold text-sky-sun">
                    Full schedule
                    <ChevronDownIcon
                      aria-hidden="true"
                      className="size-4 shrink-0 group-aria-expanded/details:rotate-180"
                    />
                  </span>
                </span>
              </CollapsibleTrigger>
            </h3>
            <PlaceLine
              masjid={masjid}
              venue={venue}
              miles={miles}
              className="text-sm text-sky-muted"
              areaClassName="whitespace-normal"
            />
          </div>
          <a
            className={cn(
              buttonVariants({ size: "touch" }),
              "bg-sky-foreground px-4 font-bold text-sky hover:bg-sky-muted data-pressed:bg-sky-muted",
            )}
            href={directionsUrl(venue ?? masjid)}
            target="_blank"
            rel="noopener"
          >
            <NavigationIcon aria-hidden="true" />
            <span>
              Directions
              <span className="sr-only"> to {venue?.name ?? masjid.name}</span>
            </span>
          </a>
        </div>{" "}
        <ArabicName masjid={masjid} />
        <MasjidNote masjid={masjid} />
        {venue && (
          <p className="text-sm">
            <span className="block font-semibold">At {venue.name}</span>
            <span className="text-sky-muted">{venue.address}</span>
          </p>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-2 p-4 wrap-break-word empty:hidden">
        {/* With nothing upcoming, the confirmed times show without opening the card. */}
        {!next && shown.times !== "unconfirmed" && (
          <div className="group-has-aria-expanded/card:hidden">
            {shown.times === "jumuah" ? (
              <JumuahLine masjid={masjid} schedule={schedule} />
            ) : (
              <DailyGrid daily={schedule.daily} pinned />
            )}
          </div>
        )}
        {shown.changes.map((line) => (
          <p key={line} className="text-sm font-semibold">
            {line}
          </p>
        ))}
        <SpecialTimes special={schedule.special} />
        {marker && <p className="text-xs text-warning-foreground">{marker}</p>}
        <CollapsibleContent>
          <div className="flex flex-col gap-2">
            <FullSchedule masjid={masjid} schedule={schedule} view={view} />
            <p className="text-xs text-muted-foreground">{masjid.address}</p>
            <SourceAndActions masjid={masjid} schedule={schedule} />
          </div>
        </CollapsibleContent>
      </div>
    </Card>
  );
}
