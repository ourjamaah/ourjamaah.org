import type { Point } from "./distance";

const KEY = "here";

/** `at` is when the position was read, in epoch milliseconds; older saves lack it. */
export type Here = Point & { at?: number };

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;
const browserStore = (): Store => localStorage;

/** The visitor's last shared location. Stored text is untrusted. */
export function readHere(store = browserStore): Here | null {
  try {
    const value = JSON.parse(store().getItem(KEY) ?? "null") as Here | null;
    return Number.isFinite(value?.lat) && Number.isFinite(value?.lng)
      ? {
          lat: value!.lat,
          lng: value!.lng,
          ...(Number.isFinite(value!.at) && { at: value!.at }),
        }
      : null;
  } catch {
    return null;
  }
}

/** `null` forgets it. Three decimals (about 100 m) are enough to sort by. */
export function writeHere(here: Here | null, store = browserStore): void {
  const round = (degrees: number) => Math.round(degrees * 1000) / 1000;
  try {
    if (!here) return store().removeItem(KEY);
    store().setItem(
      KEY,
      JSON.stringify({
        lat: round(here.lat),
        lng: round(here.lng),
        at: here.at,
      }),
    );
  } catch {
    // Storage may be blocked or full; the location then lasts until the page closes.
  }
}
