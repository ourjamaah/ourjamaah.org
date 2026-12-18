import { FOCUS } from "@/lib/focus";
import { ChevronDownIcon } from "lucide-react";
import { Fragment } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Masjid } from "@/lib/masjid-schema";
import { jumuahLead, PRAYERS, type Schedule } from "@/lib/schedule";
import {
  markerFor,
  shownFor,
  type Shown,
  type Venue,
  type View,
} from "@/lib/shown";
import { CHECK } from "@/lib/wording";
import { formatTime, type Now } from "@/lib/time";
import type { Upcoming } from "@/lib/upcoming";
import { cn } from "@/lib/utils";
import {
  ArabicName,
  Directions,
  MasjidNote,
  OtherSchedule,
  PinButton,
  PlaceLine,
  SourceAndActions,
} from "./MasjidDetail";
import { MasjidMark } from "./MasjidMark";
import { SpecialTimes } from "./SpecialTimes";
import { DailyGrid, JumuahOrCheck, Replaced } from "./Times";
import { HEAD, HeadActions, HeadName } from "./MasjidHead";

export interface Row {
  masjid: Masjid;
  schedule: Schedule;
  /** Straight-line miles from the visitor, only while sorted by distance */
  miles?: number;
  event?: Upcoming | null;
}

/** The Jumu‘ah column already says Jumu‘ah, so only the daily view names a Jumu‘ah-only masjid. */
function namesJumuahOnly(masjid: Masjid, view: View) {
  return view === "daily" && masjid.jumuahOnly;
}

function Cells({
  masjid,
  schedule,
  view,
  shown,
}: Row & { view: View; shown: Shown }) {
  const wide = "h-12 px-1 text-center whitespace-normal sm:h-14 sm:text-sm";
  if (shown.times === "daily")
    return schedule.daily.map(({ time, state }, k) => (
      <TableCell
        key={PRAYERS[k]}
        className={cn(
          "h-12 px-1 text-center text-xs tabular-nums sm:h-14 sm:text-sm",
          state === "past" && "text-subtle-foreground",
        )}
      >
        <Badge
          size="pill"
          variant={state === "next" ? "default" : "plain"}
          className={cn(state === "next" && "font-bold")}
        >
          {time ? formatTime(time) : <Replaced />}
          {state === "next" && <span className="sr-only"> next</span>}
        </Badge>
      </TableCell>
    ));
  const times = (
    <JumuahOrCheck
      masjid={masjid}
      schedule={schedule}
      shown={shown}
      prefixed={namesJumuahOnly(masjid, view)}
    />
  );
  if (view === "jumuah") return <TableCell className={wide}>{times}</TableCell>;
  return (
    <TableCell colSpan={PRAYERS.length} className={wide}>
      {times}
    </TableCell>
  );
}

function RowDetail({ masjid, schedule, view }: Row & { view: View }) {
  return (
    <div className="flex flex-col gap-2 text-sm">
      <SpecialTimes special={schedule.special} />
      <OtherSchedule masjid={masjid} schedule={schedule} view={view} />
      <div>
        {masjid.arabicName && (
          <p>
            <ArabicName masjid={masjid} />
          </p>
        )}
        <p className="text-muted-foreground">{masjid.address}</p>
      </div>
      <SourceAndActions masjid={masjid} schedule={schedule} />
    </div>
  );
}

function UpcomingRow({
  masjid,
  miles,
  schedule,
  event,
  view,
  venue,
}: Row & { event: Upcoming | null; view: View; venue?: Venue }) {
  // No confirmed next time (a Friday whose Jumu‘ah has expired): same row, no time to show.
  const label = !event
    ? schedule.next.kind === "unconfirmed" && schedule.next.what === "Jumu‘ah"
      ? "Jumu‘ah time unconfirmed"
      : "Next time unconfirmed"
    : view === "jumuah"
      ? schedule.jumuah?.timeIs
        ? jumuahLead(schedule.jumuah.timeIs)
        : ""
      : event.label;
  const status =
    event?.when === "Tomorrow" || event?.when === "Now" ? event.when : "";
  const clock = Boolean(event?.time.endsWith("M"));
  return (
    <>
      <div className="flex items-center gap-1 @max-[21rem]/directory:gap-0">
        <CollapsibleTrigger
          data-key={FOCUS.row(masjid.id)}
          className="group/row flex min-h-14 min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 text-left @max-[21rem]/directory:gap-x-1"
        >
          <MasjidMark masjid={masjid} variant="upcoming" />
          <span className="min-w-0 flex-1 basis-24 wrap-break-word">
            <span className="block font-bold">
              {masjid.name}{" "}
              <ChevronDownIcon
                aria-hidden="true"
                className="inline size-3.5 text-subtle-foreground group-aria-expanded/row:rotate-180"
              />
            </span>
            <PlaceLine
              masjid={masjid}
              venue={venue}
              miles={miles}
              className="flex-wrap @max-[21rem]/directory:text-[0.75rem]"
              areaClassName="whitespace-normal"
            />
          </span>
          <span className="ml-auto max-w-full text-right @max-[21rem]/directory:max-w-20">
            <span
              className={cn(
                "block font-heading font-semibold leading-tight tracking-tight tabular-nums text-primary",
                clock ? "text-xl" : "text-base",
              )}
            >
              {!event ? (
                <span className="font-sans text-sm text-muted-foreground">
                  {CHECK}
                </span>
              ) : clock ? (
                <>
                  {event.time.slice(0, -3)}{" "}
                  <span className="font-sans text-xs">
                    {event.time.slice(-2)}
                  </span>
                </>
              ) : (
                event.time
              )}
            </span>
            <span className="block text-xs text-muted-foreground first-letter:uppercase">
              {[status, label].filter(Boolean).join(" · ")}
            </span>
          </span>
        </CollapsibleTrigger>
        <Directions masjid={masjid} venue={venue} iconOnly quiet />
      </div>
      {event?.venue && (
        <p className="text-sm font-semibold">At {event.venue.name}</p>
      )}
    </>
  );
}

export function MasjidTable({
  rows,
  contactsOnly = false,
  earlier,
  view,
  now,
  openId,
  pins,
  onToggle,
  onPin,
}: {
  rows: Row[];
  contactsOnly?: boolean;
  earlier?: { rows: Row[]; expanded: boolean; toggle: () => void };
  view: View;
  now: Now | null;
  openId: string | null;
  pins: string[];
  onToggle: (id: string) => void;
  onPin: (id: string) => void;
}) {
  const columns = view === "daily" ? [...PRAYERS] : ["Jumu‘ah"];
  const caption = view === "daily" ? "Daily iqama times" : "Jumu‘ah times";
  const sticky = "sticky left-0 z-10";

  function mobileList(items: Row[], title: string, past = false) {
    return (
      <Card
        render={<ul aria-label={title} />}
        className={cn(
          "divide-y",
          !contactsOnly && "@min-[42rem]/directory:hidden",
        )}
      >
        {items.map((row) => {
          const { masjid, schedule } = row;
          const open = openId === masjid.id;
          const shown = shownFor(masjid, schedule, view);
          const marker = markerFor(now, shown, "times");
          const pinned = pins.includes(masjid.id);
          const compact = !contactsOnly && !past;
          return (
            <Collapsible
              key={masjid.id}
              open={open}
              onOpenChange={() => onToggle(masjid.id)}
              render={<li />}
              className={cn(
                "flex flex-col gap-1 px-3 py-2.5",
                compact && "pr-1 @max-[21rem]/directory:pl-2",
              )}
            >
              {!compact ? (
                <>
                  {/* The icons overlay the button's first line, so the location keeps the full width. */}
                  <div className="relative">
                    <CollapsibleTrigger
                      className="group/row flex w-full flex-col items-stretch gap-1 text-left font-semibold"
                      data-key={FOCUS.row(masjid.id)}
                    >
                      <span className={HEAD.row}>
                        <HeadName masjid={masjid} />
                      </span>
                      <PlaceLine
                        masjid={masjid}
                        venue={shown.venue}
                        miles={row.miles}
                        areaClassName="group-aria-expanded/row:whitespace-normal"
                      />
                      <MasjidNote masjid={masjid} />
                    </CollapsibleTrigger>
                    {/* With enlarged text there is no room beside the name. */}
                    <HeadActions
                      masjid={masjid}

                      venue={shown.venue}
                      pinned={pinned}
                      onPin={() => onPin(masjid.id)}
                    />
                  </div>
                  {contactsOnly && !masjid.comingSoon ? (
                    masjid.jumuahOnly && <p className="text-sm">Jumu‘ah only</p>
                  ) : shown.times === "daily" ? (
                    <DailyGrid daily={schedule.daily} />
                  ) : (
                    <p className="text-sm">
                      <JumuahOrCheck
                        masjid={masjid}
                        schedule={schedule}
                        shown={shown}
                        prefixed={namesJumuahOnly(masjid, view)}
                      />
                    </p>
                  )}
                </>
              ) : (
                <UpcomingRow
                  {...row}
                  event={row.event ?? null}
                  view={view}
                  venue={row.event ? row.event.venue : shown.venue}
                />
              )}
              {shown.change && (
                <p className="text-sm font-semibold">{shown.change}</p>
              )}
              {marker && (
                <p className="text-xs text-warning-foreground">{marker}</p>
              )}
              <CollapsibleContent>
                <div className="rounded-lg bg-background p-3">
                  {compact && (
                    <div className="mb-3 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-x-2 text-sm">
                        <span>{row.event?.when}</span>
                        <PinButton
                          masjid={masjid}
                          pinned={pinned}
                          onPin={() => onPin(masjid.id)}
                        />
                      </div>
                      <MasjidNote masjid={masjid} />
                      {shown.times === "daily" ? (
                        <DailyGrid daily={schedule.daily} />
                      ) : (
                        <JumuahOrCheck
                          masjid={masjid}
                          schedule={schedule}
                          shown={shown}
                          prefixed={namesJumuahOnly(masjid, view)}
                        />
                      )}
                    </div>
                  )}
                  <RowDetail {...row} view={view} />
                </div>
              </CollapsibleContent>
            </Collapsible>
          );
        })}
      </Card>
    );
  }
  const current = earlier ? rows.filter((row) => row.event) : rows;
  return (
    <div className="@container/directory">
      {current.length > 0 &&
        mobileList(current, contactsOnly ? "Other masjids" : caption)}
      {earlier && (
        <div className="@min-[42rem]/directory:hidden">
          <button
            type="button"
            className="group flex min-h-11 cursor-pointer items-center gap-2 text-sm text-muted-foreground"
            aria-expanded={earlier.expanded}
            aria-controls="earlier-services"
            onClick={earlier.toggle}
          >
            Earlier today · {earlier.rows.length}{" "}
            {earlier.rows.length === 1 ? "masjid" : "masjids"}
            <ChevronDownIcon
              aria-hidden="true"
              className="size-4 group-aria-expanded:rotate-180"
            />
          </button>
          <div id="earlier-services" hidden={!earlier.expanded}>
            {earlier.expanded &&
              mobileList(earlier.rows, "Earlier today", true)}
          </div>
        </div>
      )}
      {!contactsOnly && (
        <Table
          className="text-xs"
          containerProps={{
            role: "region",
            "aria-label": `${caption} table`,
            tabIndex: 0,
            className:
              "hidden rounded-xl border bg-card shadow-lift [container-type:inline-size] @min-[42rem]/directory:block",
          }}
        >
          <TableCaption className="sr-only">{caption}</TableCaption>
          <TableHeader className="bg-muted">
            <TableRow className="hover:bg-muted">
              <TableHead
                scope="col"
                className={cn(
                  sticky,
                  "h-10 bg-muted pr-1 pl-3 font-semibold sm:h-11 sm:pl-5",
                )}
              >
                Masjid
              </TableHead>
              {columns.map((name) => (
                <TableHead
                  key={name}
                  scope="col"
                  className={cn(
                    "h-10 px-1 text-center font-semibold sm:h-11",
                    view === "daily" && "w-12 sm:w-[12%]",
                  )}
                >
                  {name}
                </TableHead>
              ))}
              <TableHead scope="col" className="pr-3 text-right">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => {
              const { masjid } = row;
              const open = openId === masjid.id;
              const shown = shownFor(masjid, row.schedule, view);
              const marker = markerFor(now, shown, "times");
              const pinned = pins.includes(masjid.id);
              return (
                <Fragment key={masjid.id}>
                  <TableRow className="hover:bg-transparent has-aria-expanded:bg-transparent">
                    <TableHead
                      scope="row"
                      className={cn(sticky, "bg-card p-0 whitespace-normal")}
                    >
                      <button
                        type="button"
                        className="group/row flex min-h-12 w-full min-w-22 cursor-pointer items-center gap-1 py-1.5 pr-2 pl-2 text-left text-xs font-semibold hover:bg-muted aria-expanded:bg-muted sm:min-h-14 sm:gap-2 sm:pl-4 sm:text-sm -outline-offset-3!"
                        aria-expanded={open}
                        data-key={FOCUS.row(masjid.id)}
                        aria-controls={open ? `detail-${masjid.id}` : undefined}
                        onClick={() => onToggle(masjid.id)}
                      >
                        <ChevronDownIcon
                          aria-hidden="true"
                          className="size-4 shrink-0 group-aria-expanded/row:rotate-180"
                        />
                        <MasjidMark masjid={masjid} />
                        <span>
                          {masjid.name}
                          <PlaceLine
                            masjid={masjid}
                            venue={row.event?.venue ?? shown.venue}
                            miles={row.miles}
                            className="block sm:text-sm"
                            areaClassName="whitespace-normal"
                          />
                          {row.event && (
                            <span className="block text-xs font-semibold whitespace-normal text-primary">
                              {row.event.label} · {row.event.time}{" "}
                              {row.event.when && "· " + row.event.when}
                              {row.event.venue && " at " + row.event.venue.name}
                            </span>
                          )}
                          {shown.change && (
                            <span className="block font-semibold whitespace-normal">
                              {shown.change}
                            </span>
                          )}
                          {marker && (
                            <span className="block font-normal text-warning-foreground">
                              {marker}
                            </span>
                          )}
                        </span>
                      </button>
                    </TableHead>
                    <Cells {...row} view={view} shown={shown} />
                    <TableCell className="pr-3 text-right">
                      <div className="flex justify-end">
                        <Directions
                          masjid={masjid}
                          venue={row.event?.venue ?? shown.venue}
                        />
                        <PinButton
                          masjid={masjid}
                          pinned={pinned}
                          onPin={() => onPin(masjid.id)}
                          compact
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                  {open && (
                    <TableRow
                      id={`detail-${masjid.id}`}
                      className="hover:bg-transparent"
                    >
                      <TableCell
                        colSpan={columns.length + 2}
                        className="bg-background p-0 whitespace-normal"
                      >
                        <div className="sticky left-0 w-[100cqw] p-5">
                          <MasjidNote masjid={masjid} />
                          <RowDetail {...row} view={view} />
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </Fragment>
              );
            })}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
