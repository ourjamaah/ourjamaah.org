import { describe, expect, it } from "vitest";
import { inTampaZone, placeOf } from "./place";

const orlando = { lat: 28.538, lng: -81.379 };

describe("place name", () => {
  it.each([
    ["Wesley Chapel", "33544", 28.1936, -82.3515],
    ["Tampa", "33602", 27.95, -82.46],
    ["Tampa", "33620", 28.0605, -82.4131], // USF, a ZIP inside another
    ["St. Petersburg", "33701", 27.7709, -82.6393],
  ])("names %s %s", async (town, zip, lat, lng) => {
    expect(await placeOf({ lat, lng })).toEqual({ town, zip });
  });

  it("gives distance and direction where it has no names", async () => {
    expect(await placeOf(orlando)).toEqual({ town: "77 mi NE of Tampa" });
    expect((await placeOf({ lat: 51.507, lng: -0.128 })).town).toMatch(
      /^4,\d{3} mi NE of Tampa$/,
    );
    expect((await placeOf({ lat: 25.77, lng: -82.46 })).town).toBe(
      "151 mi S of Tampa",
    );
  });

  it("uses Tampa's clock nearby only", () => {
    expect(inTampaZone(orlando)).toBe(true);
    expect(inTampaZone({ lat: 34.05, lng: -118.24 })).toBe(false);
  });
});
