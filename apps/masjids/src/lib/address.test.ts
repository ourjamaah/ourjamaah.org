import { describe, expect, it } from "vitest";
import { readAddress, writeAddress } from "./address";

describe("address", () => {
  it("reads the choices a link carries", () => {
    expect(readAddress("?view=jumuah&q=wesley&map=1&later=1")).toEqual({
      view: "jumuah",
      query: "wesley",
      map: true,
      later: true,
    });
  });

  it("ignores values it does not know", () => {
    expect(readAddress("?view=weekly&map=yes&q=" + "x".repeat(200))).toEqual({
      view: null,
      query: "x".repeat(80),
      map: false,
      later: false,
    });
  });

  it("writes only what differs from the defaults and keeps other parameters", () => {
    const none = { view: null, query: " ", map: false, later: false };
    expect(writeAddress("", none)).toBe("");
    expect(writeAddress("?utm_source=fb&map=1", none)).toBe("?utm_source=fb");
    const all = readAddress("?view=daily&q=new+tampa&map=1&later=1");
    expect(readAddress(writeAddress("", all))).toEqual(all);
  });
});
