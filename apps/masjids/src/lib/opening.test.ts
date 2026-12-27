import { describe, expect, it } from "vitest";
import { openingPath } from "./opening";

const home = { pathname: "/", search: "", hash: "" };

describe("openingPath", () => {
  it("opens on Find first, and on Pinned once a masjid is pinned", () => {
    expect(openingPath(home, null, 0)).toBe(null);
    expect(openingPath(home, null, 2)).toBe("/pinned/");
  });

  it("lets the visitor's own choice win", () => {
    expect(openingPath(home, "now", 2)).toBe("/now/");
    expect(openingPath(home, "find", 2)).toBe(null);
    expect(openingPath(home, "pinned", 0)).toBe("/pinned/");
    expect(openingPath(home, "nonsense", 0)).toBe(null);
  });

  it("never redirects a link that names something", () => {
    expect(openingPath({ ...home, hash: "#istaba" }, "now", 2)).toBe(null);
    expect(openingPath({ ...home, search: "?view=jumuah" }, null, 2)).toBe(
      null,
    );
    expect(openingPath({ ...home, pathname: "/now/" }, "pinned", 2)).toBe(null);
  });
});
