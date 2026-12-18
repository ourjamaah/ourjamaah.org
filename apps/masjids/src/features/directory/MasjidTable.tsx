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
import { PRAYERS, type Schedule } from "@/lib/schedule";
import { markerFor, shownFor, type Shown, type View } from "@/lib/shown";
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

export function MasjidTable({
  rows,
  contactsOnly = false,
  view,
  now,
  openId,
  pins,
  onToggle,
  onPin,
}: {
  rows: Row[];
  contactsOnly?: boolean;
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

  return (
    <div className="@container/directory">
      <Card
        render={<ul aria-label={contactsOnly ? "Other masjids" : caption} />}
        className={cn(
          "divide-y",
          !contactsOnly && "@min-[42rem]/directory:hidden",
        )}
      >
        {rows.map((row) => {
          const { masjid, schedule } = row;
          const open = openId === masjid.id;
          const shown = shownFor(masjid, schedule, view);
          const marker = markerFor(now, shown, "times");
          const pinned = pins.includes(masjid.id);
          return (
            <Collapsible
              key={masjid.id}
              open={open}
              onOpenChange={() => onToggle(masjid.id)}
              render={<li />}
              className="flex flex-col gap-1 px-3 py-2.5"
            >
              {contactsOnly || !row.event ? (
                <>
                  {/* The icons overlay the button's first line, so the location keeps the full width. */}
                  <div className="relative">
                    <CollapsibleTrigger
                      className="group/row flex w-full flex-col items-stretch gap-1 text-left font-semibold"
                      data-key={FOCUS.row(masjid.id)}
                    >
                      <span className={HEAD.list.row}>
                        <HeadName masjid={masjid} size="list" />
                      </span>
                      <PlaceLine
                        masjid={masjid}
                        shown={shown}
                        miles={row.miles}
                        view={view}
                        areaClassName="group-aria-expanded/row:whitespace-normal"
                      />
                      <MasjidNote masjid={masjid} />
                    </CollapsibleTrigger>
                    {/* With enlarged text there is no room beside the name. */}
                    <HeadActions
                      masjid={masjid}
                      size="list"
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
                <>
                  <div className="flex flex-wrap items-center gap-x-1">
                    <CollapsibleTrigger
                      data-key={FOCUS.row(masjid.id)}
                      className="group/row flex min-h-14 min-w-0 flex-1 basis-40 flex-wrap items-center gap-x-2 gap-y-1 text-left"
                    >
                      <span className="flex w-[5.25rem] shrink-0 flex-col">
                        <span className="font-heading text-xl font-semibold leading-tight tracking-tight tabular-nums">
                          {row.event.time.split(" ")[0]}{" "}
                          <span className="font-sans text-xs font-semibold">
                            {row.event.time.split(" ").slice(1).join(" ")}
                          </span>
                        </span>
                        <span className="text-xs font-semibold text-primary">
                          {row.event.when}
                        </span>
                      </span>
                      <span className="min-w-0 flex-1 basis-20 wrap-anywhere">
                        <span className="block font-bold">
                          {masjid.name}{" "}
                          <ChevronDownIcon
                            aria-hidden="true"
                            className="inline size-3.5 text-subtle-foreground group-aria-expanded/row:rotate-180"
                          />
                        </span>
                        <PlaceLine
                          masjid={masjid}
                          shown={{ ...shown, venue: row.event.venue }}
                          miles={row.miles}
                          view={row.event.venue ? "jumuah" : view}
                          areaClassName="whitespace-normal"
                        />
                        <span className="block text-xs font-semibold text-primary">
                          {row.event.label}
                        </span>
                      </span>
                    </CollapsibleTrigger>
                    <div className="ml-auto flex items-center">
                      <Directions
                        masjid={masjid}
                        venue={row.event.venue}
                        iconOnly
                      />
                      <PinButton
                        masjid={masjid}
                        pinned={pinned}
                        onPin={() => onPin(masjid.id)}
                        iconOnly
                      />
                    </div>
                  </div>
                  {row.event.venue && (
                    <p className="text-sm font-semibold">
                      At {row.event.venue.name}
                    </p>
                  )}
                  {shown.times === "jumuah" &&
                    schedule.jumuah &&
                    schedule.jumuah.times.length > 1 && (
                      <p className="text-sm text-muted-foreground">
                        All services ·{" "}
                        {schedule.jumuah.times.map(formatTime).join(" · ")}
                      </p>
                    )}
                  <MasjidNote masjid={masjid} />
                </>
              )}
              {shown.change && (
                <p className="text-sm font-semibold">{shown.change}</p>
              )}
              {marker && (
                <p className="text-xs text-warning-foreground">{marker}</p>
              )}
              <CollapsibleContent>
                <div className="rounded-lg bg-background p-3">
                  {row.event && (
                    <div className="mb-3">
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
                            shown={shown}
                            miles={row.miles}
                            view={view}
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
