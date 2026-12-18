import {
  ChevronDownIcon,
  LocateFixedIcon,
  SearchIcon,
  XIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription } from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Masjid } from "@/lib/masjid-schema";
import { byDistance } from "@/lib/distance";
import { FOCUS } from "@/lib/focus";
import { readPins, writePins } from "@/lib/pins";
import { upcoming } from "@/lib/upcoming";
import { formatWeekdayDate } from "@/lib/time";
import { scheduleFor } from "@/lib/schedule";
import {
  closeSearch,
  FIRST_VISIT,
  linkedId,
  listing,
  openLinked,
  openSearch,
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

export default function Directory({ masjids }: { masjids: Masjid[] }) {
  const now = useNow();
  const [visit, setVisit] = useState<Visit>(FIRST_VISIT);
  const { query, searchOpen, openId, pins } = visit;
  const [chosenView, setChosenView] = useState<View | null>(null);
  const [showOthers, setShowOthers] = useState(false);
  const [showEarlier, setShowEarlier] = useState(false);
  const [later, setLater] = useState(false);
  const nearest = useNearest();
  const feedback = useFocusStatus(now !== null);

  useEffect(() => {
    const ids = masjids.map((m) => m.id);
    setVisit((v) => ({ ...v, pins: readPins(ids) }));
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

  const view: View = chosenView ?? (now?.friday ? "jumuah" : "daily");
  // Pinned cards keep their pin order; everything else follows this one.
  const all: Row[] = byDistance(
    masjids.map((masjid) => ({ masjid, schedule: scheduleFor(masjid, now) })),
    nearest.here,
  );
  const { searching, showSearch, pinned, rows } = listing(visit, all);
  const confirmed: Row[] = [];
  const others: Row[] = [];
  const filtering = later && !searching && (view === "daily" || now?.friday);
  const dates: string[] = [];
  for (const row of rows) {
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
    onPin: (id: string) => pin(id),
  };

  function search(value: string) {
    setLater(false);
    setVisit(searchVisit(visit, value));
    feedback.sayLater(searchStatus(masjids, value));
  }

  function pin(id: string, fromMap = false) {
    const masjid = masjids.find((m) => m.id === id);
    if (!masjid) return;
    // A card joins or leaves the pinned group: glide between the two layouts instead of jumping.
    if (
      document.startViewTransition &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      document
        .startViewTransition(() => flushSync(() => move(masjid, fromMap)))
        // A hidden tab skips the glide; the pin still applies.
        .ready.catch(() => {});
    else move(masjid, fromMap);
  }

  function move(masjid: Masjid, fromMap: boolean) {
    const id = masjid.id;
    setLater(false);
    const next = pinVisit(visit, masjid, fromMap);
    // Reveal the group containing the unpinned masjid before restoring focus.
    if (!fromMap && !searching && pins.includes(id)) {
      const row = all.find((item) => item.masjid.id === id);
      if (row && shownFor(masjid, row.schedule, view).times === "unconfirmed")
        setShowOthers(true);
      else if (
        row &&
        now?.friday &&
        view === "jumuah" &&
        !upcoming(masjid, row.schedule, view, now)
      )
        setShowEarlier(true);
    }
    setVisit(next.visit);
    writePins(next.visit.pins);
    feedback.say(next.status);
    // Pinning moves a masjid between the cards and the table; focus follows it.
    feedback.focusNext(next.focus, FOCUS.row(id));
  }

  return (
    // Until the time is known the list is empty; a screen's height keeps the footer from
    // showing and then being pushed away.
    <div className={`flex flex-col gap-4 sm:gap-5 ${now ? "" : "min-h-svh"}`}>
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
            <ToggleGroupItem key={value} value={value} className="flex-1 px-2!">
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
      <SolarClock location={nearest} />
      {/* Sized from the saved pins before the first paint (MasjidDirectory.astro). */}
      {!now && <div aria-hidden="true" className="pinned-placeholder" />}
      {now && pinned.length > 0 && (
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
        </section>
      )}

      <AreaMap
        rows={all}
        view={view}
        now={now}
        pins={pins}
        onPin={(id) => pin(id, true)}
        showSearch={showSearch}
      >
        <div
          id="directory-search"
          hidden={!showSearch}
          className="min-w-0 flex-1 basis-48"
        >
          <div className="flex flex-wrap gap-2">
            <InputGroup size="lg" className="flex-1 basis-40">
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
            {pins.length > 0 && searchOpen && (
              <Button
                variant="outline"
                size="touch"
                aria-label="Close search"
                className="min-h-13"
                onClick={() => {
                  const next = closeSearch(visit);
                  setVisit(next.visit);
                  feedback.focusNext(next.focus);
                  feedback.sayLater("");
                }}
              >
                <XIcon aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
        {!showSearch && (
          <Button
            variant="outline"
            size="touch"
            aria-expanded={false}
            aria-controls="directory-search"
            data-key={FOCUS.openSearch}
            className="min-w-0 flex-1"
            onClick={() => {
              const next = openSearch(visit);
              setVisit(next.visit);
              feedback.focusNext(next.focus);
            }}
          >
            <SearchIcon aria-hidden="true" />
            Search
          </Button>
        )}
      </AreaMap>
      <p role="status" className="sr-only">
        {feedback.status}
      </p>

      {rows.length === 0 && !searching ? (
        <p className="text-xs text-muted-foreground">Every masjid is pinned.</p>
      ) : (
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
                    searching ? undefined : "hidden @min-[42rem]/results:inline"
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
              No confirmed {view === "daily" ? "daily iqama" : "Jumu‘ah"} times
              for these masjids yet.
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
              Tampa time · Checked {checked}. Tap a masjid for its schedule and
              source.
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
      )}
      <div className="py-2">
        <ShareButton className="w-full sm:w-fit" />
      </div>
    </div>
  );
}
