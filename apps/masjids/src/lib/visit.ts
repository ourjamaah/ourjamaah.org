import type { Masjid } from "./masjid-schema";
import { togglePin } from "./pins";
import { matches, normalize } from "./search";

/** What one visitor has done on the directory. */
export interface Visit {
  query: string;
  openId: string | null;
  pins: string[];
}

export const FIRST_VISIT: Visit = { query: "", openId: null, pins: [] };

const isSearching = (query: string) => normalize(query) !== "";

/** Typing a search closes the open row. */
export function search(visit: Visit, query: string): Visit {
  return { ...visit, query, openId: null };
}

/** The masjid a shared link (`#<id>`) names. The hash is untrusted. */
export const linkedId = (hash: string, known: readonly string[]) =>
  known.find((id) => `#${id}` === hash) ?? null;

/** Shows a linked masjid: its row opens and any search that could hide it is cleared. */
export function openLinked(visit: Visit, id: string): Visit {
  return { ...visit, query: "", openId: id };
}

export function toggleOpen(visit: Visit, id: string): Visit {
  return { ...visit, openId: visit.openId === id ? null : id };
}

/** Pinning changes only the pins: the row stays where it is in Find. */
export function pin(
  visit: Visit,
  masjid: { id: string; name: string },
): { visit: Visit; status: string } {
  const wasPinned = visit.pins.includes(masjid.id);
  return {
    visit: { ...visit, pins: togglePin(visit.pins, masjid.id) },
    status: `${wasPinned ? "Unpinned" : "Pinned"} ${masjid.name}`,
  };
}

/** The pinned masjids in pin order, and the rows Find lists. */
export function listing<T extends { masjid: Masjid }>(visit: Visit, all: T[]) {
  const searching = isSearching(visit.query);
  return {
    searching,
    pinned: visit.pins.flatMap((id) =>
      all.filter((row) => row.masjid.id === id),
    ),
    rows: searching
      ? all.filter((row) => matches(row.masjid, visit.query))
      : all,
  };
}

/** The screen-reader announcement for a search, or "" when it is empty. */
export function searchStatus(masjids: Masjid[], query: string): string {
  if (!isSearching(query)) return "";
  const count = masjids.filter((m) => matches(m, query)).length;
  if (!count) return "No masjid matches your search";
  return `${count} ${count === 1 ? "masjid" : "masjids"} found`;
}
