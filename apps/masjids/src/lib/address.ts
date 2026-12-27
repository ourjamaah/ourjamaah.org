import type { View } from "./shown";

/** What a link to the directory can reopen. */
export interface Address {
  view: View | null;
  query: string;
  map: boolean;
  later: boolean;
}

/** The query string is untrusted: anything unknown falls back to the default. */
export function readAddress(search: string): Address {
  const params = new URLSearchParams(search);
  const view = params.get("view");
  return {
    view: view === "daily" || view === "jumuah" ? view : null,
    query: (params.get("q") ?? "").slice(0, 80),
    map: params.get("map") === "1",
    later: params.get("later") === "1",
  };
}

/** `search` with these choices written in; other parameters are kept. */
export function writeAddress(search: string, address: Address): string {
  const params = new URLSearchParams(search);
  const set = (key: string, value: string | null) =>
    value ? params.set(key, value) : params.delete(key);
  set("view", address.view);
  set("q", address.query.trim() && address.query);
  set("map", address.map ? "1" : null);
  set("later", address.later ? "1" : null);
  const text = params.toString();
  return text ? `?${text}` : "";
}
