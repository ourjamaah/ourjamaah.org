import { describe, expect, it } from "vitest";
import type { Masjid } from "./masjid-schema";
import {
  FIRST_VISIT,
  linkedId,
  listing,
  openLinked,
  pin,
  search,
  searchStatus,
  toggleOpen,
  type Visit,
} from "./visit";

const masjid = (id: string, name: string) =>
  ({
    id,
    name,
    address: "1 Main St, Tampa, FL",
    aliases: [] as string[],
  }) as Masjid;
const alpha = masjid("a", "Alpha Masjid");
const beta = masjid("b", "Beta Masjid");
const gamma = masjid("c", "Gamma Center");
const masjids = [alpha, beta, gamma];
const rows = masjids.map((m) => ({ masjid: m }));
const ids = (list: { masjid: Masjid }[]) => list.map((r) => r.masjid.id);

const visit = (changes: Partial<Visit>): Visit => ({
  ...FIRST_VISIT,
  ...changes,
});

describe("visit", () => {
  it("a shared link opens its row and clears a search that could hide it", () => {
    const known = ["a", "b"];
    expect(linkedId("#b", known)).toBe("b");
    expect(linkedId("#nope", known)).toBe(null);
    expect(linkedId("", known)).toBe(null);
    const before = visit({ query: "alpha", pins: ["a"] });
    expect(openLinked(before, "a")).toEqual({
      ...before,
      query: "",
      openId: "a",
    });
  });

  it("Find lists every masjid, pinned or not", () => {
    const view = listing(visit({ pins: ["c", "a"] }), rows);
    expect(view.searching).toBe(false);
    expect(ids(view.pinned)).toEqual(["c", "a"]);
    expect(ids(view.rows)).toEqual(["a", "b", "c"]);
  });

  it("pinning announces and leaves the search and the open row alone", () => {
    const before = visit({ query: "beta", openId: "b" });
    const pinned = pin(before, beta);
    expect(pinned.visit).toEqual({ ...before, pins: ["b"] });
    expect(pinned.status).toBe("Pinned Beta Masjid");
    const unpinned = pin(pinned.visit, beta);
    expect(unpinned.visit).toEqual(before);
    expect(unpinned.status).toBe("Unpinned Beta Masjid");
  });

  it("a search filters the rows and keeps the pinned masjids", () => {
    const view = listing(visit({ query: "beta", pins: ["a"] }), rows);
    expect(view.searching).toBe(true);
    expect(ids(view.pinned)).toEqual(["a"]);
    expect(ids(view.rows)).toEqual(["b"]);
  });

  it("toggling an open row", () => {
    const open = toggleOpen(FIRST_VISIT, "a");
    expect(open.openId).toBe("a");
    expect(toggleOpen(open, "b").openId).toBe("b");
    expect(toggleOpen(open, "a").openId).toBe(null);
  });

  it("typing a search closes the open row", () => {
    expect(search(visit({ openId: "a" }), "gam").openId).toBe(null);
  });

  it("announces the result count", () => {
    expect(searchStatus(masjids, "  ")).toBe("");
    expect(searchStatus(masjids, "alpha")).toBe("1 masjid found");
    expect(searchStatus(masjids, "masjid")).toBe("2 masjids found");
    expect(searchStatus(masjids, "orlando")).toBe(
      "No masjid matches your search",
    );
  });
});
