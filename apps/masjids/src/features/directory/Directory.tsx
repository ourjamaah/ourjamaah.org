import { ChevronDownIcon, LocateFixedIcon, SearchIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Button, buttonVariants } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription } from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { readAddress, writeAddress } from "@/lib/address";
import type { Masjid } from "@/lib/masjid-schema";
import { byDistance } from "@/lib/distance";
import { FOCUS } from "@/lib/focus";
import { readPins, writePins } from "@/lib/pins";
import { upcoming } from "@/lib/upcoming";
import { formatWeekdayDate } from "@/lib/time";
import { scheduleFor } from "@/lib/schedule";
import {
  FIRST_VISIT,
  linkedId,
  listing,
  openLinked,
  pin as pinVisit,
  search as searchVisit,
  searchStatus,
  toggleOpen,
  type Visit,
} from "@/lib/visit";
import { MasjidTable, type Row } from "./MasjidTable";
import { AreaMap } from "./AreaMap";
import { SolarClock } from "./SolarClock";
import { PinnedCard } from "./PinnedCard";
import { ShareButton } from "./ShareButton";
import { checkedRange, shownFor, type View } from "@/lib/shown";
import { useNearest } from "./useNearest";
import { useNow } from "./useNow";
import { useFocusStatus } from "./useFocusStatus";

/** The directory's three screens: one question each. */
export type Screen = "now" | "pinned" | "find";

export default function Directory({
  masjids,
  screen,
}: {
  masjids: Masjid[];
  screen: Screen;
}) {
  const now = useNow();
  const [visit, setVisit] = useState<Visit>(FIRST_VISIT);
  const { query, openId, pins } = visit;
  const [chosenView, setChosenView] = useState<View | null>(null);
  const [mapOpen, setMapOpen] = useState(false);
  // The address is read once the page is in the browser; until then it is not written.
  const [linked, setLinked] = useState(false);
  // The pins as they were before the last unpin on the Pinned screen.
  const [undo, setUndo] = useState<{ name: string; pins: string[] } | null>(
    null,
  );
  const [showOthers, setShowOthers] = useState(false);
  const [showEarlier, setShowEarlier] = useState(false);
  const [later, setLater] = useState(false);
  const nearest = useNearest();
  const feedback = useFocusStatus(now !== null);

  useEffect(() => {
    const ids = masjids.map((m) => m.id);
    const address = readAddress(window.location.search);
    setVisit((v) => ({ ...v, pins: readPins(ids), query: address.query }));
    setChosenView(address.view);
    setMapOpen(address.map);
    setLater(address.later);
    setLinked(true);
    const arrive = () => {
      const id = linkedId(window.location.hash, ids);
      if (!id) return;
      setVisit((v) => openLinked(v, id));
      setLater(false);
      feedback.arriveAt(id);
    };
    arrive();
    window.addEventListener("hashchange", arrive);
    return () => window.removeEventListener("hashchange", arrive);
  }, [masjids]);

  // The address names what is on screen, so copying it reopens the same thing.
  useEffect(() => {
    if (!linked || screen === "now") return;
    const { pathname, search } = window.location;
    const address = { view: chosenView, query, map: mapOpen, later };
    try {
      history.replaceState(
        history.state,
        "",
        pathname + writeAddress(search, address) + (openId ? `#${openId}` : ""),
      );
    } catch {
      // Safari refuses more than 100 address changes in 30 seconds; the next one catches up.
    }
  }, [linked, screen, chosenView, query, mapOpen, later, openId]);

  // Now always shows what is next; the other screens follow the Daily / Jumu‘ah choice.
  const view: View =
    screen === "now"
      ? "daily"
      : (chosenView ?? (now?.friday ? "jumuah" : "daily"));
  // Pinned cards keep their pin order; everything else follows this one.
  const all: Row[] = byDistance(
    masjids.map((masjid) => ({ masjid, schedule: scheduleFor(masjid, now) })),
    nearest.here,
  );
  const { searching, pinned, rows } = listing(visit, all);
  const confirmed: Row[] = [];
  const others: Row[] = [];
  const filtering = later && !searching && (view === "daily" || now?.friday);
  const dates: string[] = [];
  // Now lists the pinned masjids' next times; Find lists every masjid.
  for (const row of screen === "now" ? pinned : rows) {
    const shown = shownFor(row.masjid, row.schedule, view);
    if (shown.times === "unconfirmed") others.push(row);
    else if (now) {
      const event = upcoming(
        row.masjid,
        row.schedule,
        view,
        now,
        filtering ? 30 : 0,
      );
      if (filtering && !event) continue;
      confirmed.push({ ...row, event });
    }
    if (shown.checked) dates.push(shown.checked);
  }
  if (!nearest.here)
    confirmed.sort(
      (a, b) =>
        (a.event?.rank ?? Number.MAX_SAFE_INTEGER) -
        (b.event?.rank ?? Number.MAX_SAFE_INTEGER),
    );
  const earlier =
    view === "jumuah" && now?.friday && !searching
      ? confirmed.filter((row) => !row.event)
      : [];
  const earlierOpen = earlier.some((row) => row.masjid.id === openId);
  const checked = checkedRange(dates);
  const linkedOrOpen = others.some(({ masjid }) => masjid.id === openId);
  const expanded = showOthers || linkedOrOpen;
  const tableProps = {
    view,
    now,
    openId,
    pins,
    onToggle: (id: string) => {
      if (earlierOpen) setShowEarlier(true);
      if (linkedOrOpen && !searching) setShowOthers(true);
      setVisit(toggleOpen(visit, id));
    },
    onPin: pin,
  };

  function search(value: string) {
    setLater(false);
    setVisit(searchVisit(visit, value));
    feedback.sayLater(searchStatus(masjids, value));
  }

  function pin(id: string) {
    const masjid = masjids.find((m) => m.id === id);
    if (!masjid) return;
    const next = pinVisit(visit, masjid);
    const apply = () => {
      setVisit(next.visit);
      writePins(next.visit.pins);
      feedback.say(next.status);
    };
    // In Find and Now the row stays put, and so does focus.
    if (screen !== "pinned") return apply();
    // A card leaves the Pinned screen: the rest glide together, and Undo brings it back.
    const leave = () => {
      apply();
      setUndo({ name: masjid.name, pins });
      feedback.focusNext(FOCUS.undo);
    };
    if (
      document.startViewTransition &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      document
        .startViewTransition(() => flushSync(leave))
        // A hidden tab skips the glide; the unpin still applies.
        .ready.catch(() => {});
    else leave();
  }

  const findLink = (
    <a className={buttonVariants({ size: "touch" })} href="/">
      <SearchIcon aria-hidden="true" />
      Find a masjid
    </a>
  );

  return (
    // Until the time is known the list is empty; a screen's height keeps the footer from
    // showing and then being pushed away.
    <div className={`flex flex-col gap-4 sm:gap-5 ${now ? "" : "min-h-svh"}`}>
      {screen !== "now" && (
        <div className="flex flex-wrap items-center justify-between gap-x-4 border-b">
          <ToggleGroup
            aria-label="Prayer schedule"
            value={[view]}
            // Pressing the active choice again must not leave neither selected.
            onValueChange={([value]) => {
              if (value) {
                setChosenView(value as View);
                setLater(false);
              }
            }}
            size="touch"
            variant="underline"
            className="max-w-full flex-wrap gap-2 rounded-none!"
          >
            {(
              [
                ["daily", "Daily"],
                ["jumuah", "Jumu‘ah"],
              ] as const
            ).map(([value, label]) => (
              <ToggleGroupItem
                key={value}
                value={value}
                className="flex-1 px-2!"
              >
                {label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          {now && (
            <span className="animate-arrive text-sm text-muted-foreground">
              {formatWeekdayDate(now.date)}
            </span>
          )}
        </div>
      )}
      {/* Find goes straight to the masjids; the starts are one tab away on Now. */}
      {screen !== "find" && (
        <SolarClock location={nearest} open={screen === "now"} />
      )}
      <p role="status" className="sr-only">
        {feedback.status}
      </p>
      {screen === "now" && now && (
        <section
          aria-labelledby="pinned-heading"
          className="animate-arrive space-y-3"
        >
          <h2
            id="pinned-heading"
            className="font-heading text-xl font-semibold"
          >
            Pinned masjids
          </h2>
          {pinned.length > 0 ? (
            <MasjidTable rows={[...confirmed, ...others]} {...tableProps} />
          ) : (
            <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              Pin a masjid to see its next iqama here.
              {findLink}
            </p>
          )}
        </section>
      )}
      {/* Sized from the saved pins before the first paint (MasjidDirectory.astro). */}
      {screen === "pinned" && !now && (
        <div aria-hidden="true" className="pinned-placeholder" />
      )}
      {screen === "pinned" && now && (
        <section
          aria-labelledby="pinned-heading"
          className="animate-arrive space-y-3"
        >
          <h2
            id="pinned-heading"
            className="font-heading text-xl font-semibold"
          >
            Pinned masjids
          </h2>
          {undo && (
            <p className="flex flex-wrap items-center gap-x-2 text-sm">
              Unpinned {undo.name}.
              <Button
                variant="link"
                size="touch"
                data-key={FOCUS.undo}
                onClick={() => {
                  setVisit({ ...visit, pins: undo.pins });
                  writePins(undo.pins);
                  setUndo(null);
                  feedback.say(`Pinned ${undo.name}`);
                  const back = undo.pins.find((id) => !pins.includes(id));
                  if (back) feedback.focusNext(FOCUS.row(back));
                }}
              >
                Undo
              </Button>
            </p>
          )}
          {pinned.length > 0 ? (
            <div className="grid gap-3 md:grid-cols-2">
              {pinned.map(({ masjid, schedule, miles }) => (
                <PinnedCard
                  key={masjid.id}
                  masjid={masjid}
                  schedule={schedule}
                  miles={miles}
                  now={now}
                  view={view}
                  onPin={() => pin(masjid.id)}
                />
              ))}
            </div>
          ) : (
            <Empty className="gap-4 p-4 md:py-4">
              <EmptyDescription className="text-foreground">
                Pin the masjids you go to, and their iqama times open here.
              </EmptyDescription>
              <EmptyContent>{findLink}</EmptyContent>
            </Empty>
          )}
        </section>
      )}
      {screen === "find" && (
        <>
          <AreaMap
            rows={all}
            view={view}
            now={now}
            pins={pins}
            onPin={pin}
            open={mapOpen}
            onOpenChange={setMapOpen}
          >
            <InputGroup size="lg" className="min-w-0 flex-1 basis-48">
              <InputGroupAddon>
                <SearchIcon
                  aria-hidden="true"
                  className="size-4 text-muted-foreground"
                />
              </InputGroupAddon>
              <InputGroupInput
                data-key={FOCUS.searchInput}
                type="search"
                value={query}
                onChange={(event) => search(event.target.value)}
                placeholder="Search masjid or area"
                aria-label="Search masjid or area"
                autoComplete="off"
                enterKeyHint="search"
              />
            </InputGroup>
          </AreaMap>
          <div className="@container/results flex flex-col gap-4">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <h2 className="font-heading text-2xl font-semibold tracking-tight">
                  {view === "daily" ? "Daily iqamas" : "Jumu‘ah"}
                </h2>
                <p role="status" className="text-sm text-muted-foreground">
                  {!searching && (
                    <span className="@min-[42rem]/results:hidden">
                      {confirmed.filter((row) => row.event).length} upcoming
                    </span>
                  )}
                  <span
                    className={
                      searching
                        ? undefined
                        : "hidden @min-[42rem]/results:inline"
                    }
                  >
                    {confirmed.length}{" "}
                    {confirmed.length === 1 ? "masjid" : "masjids"} ·{" "}
                    {nearest.here ? "Nearest first" : "Earliest first"}
                  </span>
                </p>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Button
                  variant="toggle"
                  size="touch"
                  data-key={FOCUS.nearest}
                  aria-pressed={nearest.on}
                  className="text-sm font-semibold aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                  onClick={nearest.toggle}
                >
                  {nearest.finding ? (
                    // The status line below speaks the progress.
                    <Spinner
                      role={undefined}
                      aria-label={undefined}
                      aria-hidden="true"
                      className="motion-reduce:animate-none"
                    />
                  ) : (
                    <LocateFixedIcon aria-hidden="true" />
                  )}
                  Nearest
                </Button>
                {!searching && (view === "daily" || now?.friday) && (
                  <Button
                    variant="toggle"
                    size="touch"
                    className="text-sm font-semibold aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                    data-key={FOCUS.later}
                    aria-pressed={later}
                    onClick={() => setLater(!later)}
                  >
                    Starts in 30+ min
                  </Button>
                )}
              </div>
              {/* Only a failure or an old position is shown: the button and the miles show the rest. */}
              <div
                className={
                  nearest.failed || nearest.old
                    ? "flex flex-wrap items-center gap-x-2 pt-2 text-xs text-muted-foreground"
                    : "sr-only"
                }
              >
                <p role="status">{nearest.message}</p>
                {nearest.old && (
                  <Button
                    variant="link"
                    size="touch"
                    className="text-xs sm:text-xs"
                    onClick={() => {
                      // This button goes away, so focus moves to Nearest.
                      feedback.focusNext(FOCUS.nearest);
                      nearest.locate();
                    }}
                  >
                    Update location
                  </Button>
                )}
              </div>
            </div>
            {confirmed.length > 0 && (
              <MasjidTable
                rows={confirmed}
                {...tableProps}
                earlier={
                  earlier.length
                    ? {
                        rows: earlier,
                        expanded: showEarlier || earlierOpen,
                        toggle: () => {
                          if (earlierOpen) setVisit({ ...visit, openId: null });
                          setShowEarlier(!(showEarlier || earlierOpen));
                        },
                      }
                    : undefined
                }
              />
            )}
            {filtering && !confirmed.length && (
              <p className="text-sm">
                No matching upcoming times.{" "}
                <Button
                  variant="link"
                  size="touch"
                  onClick={() => {
                    setLater(false);
                    feedback.focusNext(FOCUS.later);
                  }}
                >
                  Show all times
                </Button>
              </p>
            )}
            {now && !filtering && !searching && !confirmed.length && (
              <p className="text-sm text-muted-foreground">
                No confirmed {view === "daily" ? "daily iqama" : "Jumu‘ah"}{" "}
                times for these masjids yet.
              </p>
            )}
            {!rows.length && (
              <Empty className="gap-4 p-4 md:py-4">
                <EmptyDescription className="text-foreground">
                  No masjid matches your search.
                </EmptyDescription>
                <EmptyContent>
                  <Button
                    variant="outline"
                    size="touch"
                    className="w-full font-semibold"
                    onClick={() => {
                      search("");
                      feedback.focusNow(FOCUS.searchInput);
                    }}
                  >
                    Clear search
                  </Button>
                </EmptyContent>
              </Empty>
            )}
            {checked && (
              <p className="text-xs text-muted-foreground">
                Tampa time · Checked {checked}. Tap a masjid for its schedule
                and source.
              </p>
            )}
            {now && others.length > 0 && (
              <div className="space-y-2">
                {!searching && (
                  <Button
                    variant="outline"
                    size="touch"
                    className="group h-auto min-h-11 w-full justify-between whitespace-normal"
                    aria-expanded={expanded}
                    aria-controls="other-masjids"
                    onClick={() => {
                      if (linkedOrOpen) setVisit({ ...visit, openId: null });
                      setShowOthers(!expanded);
                    }}
                  >
                    Times unconfirmed ({others.length})
                    <ChevronDownIcon
                      aria-hidden="true"
                      className="group-aria-expanded:rotate-180"
                    />
                  </Button>
                )}
                <div id="other-masjids" hidden={!searching && !expanded}>
                  {(searching || expanded) && (
                    <>
                      <p className="pb-3 text-sm text-muted-foreground">
                        Check with the masjid for{" "}
                        {view === "daily" ? "daily iqama" : "Jumu‘ah"} times.
                      </p>
                      <MasjidTable rows={others} {...tableProps} contactsOnly />
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
          <div className="py-2">
            <ShareButton className="w-full sm:w-fit" />
          </div>
        </>
      )}
    </div>
  );
}
