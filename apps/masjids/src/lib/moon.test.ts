import { describe, expect, it } from "vitest";
import {
  fastNotice,
  hijri,
  lunarMonth,
  moonPath,
  moonPhase,
  phaseName,
} from "./moon";

/** The panel's line on a date; `islamicDay` is the next date once Maghrib has passed. */
const say = (date: string, islamicDay = date) => {
  const month = lunarMonth(islamicDay);
  return (month && fastNotice(date, islamicDay, month.fasts)?.text) ?? null;
};

describe("moon", () => {
  it("names the phase and draws new and full moons", () => {
    const at = (iso: string) => phaseName(moonPhase(new Date(iso)));
    expect(at("2026-12-27T02:00:00Z")).toBe("Waning gibbous");
    expect(at("2027-01-22T17:00:00Z")).toBe("Full moon");
    expect(at("2027-01-08T02:00:00Z")).toBe("New moon");
    // Both edges on the same side enclose nothing; opposite sides enclose the disc.
    expect(moonPath(0, 10)).toBe(
      "M0 -10A10 10 0 0 1 0 10A10.00 10 0 0 0 0 -10Z",
    );
    expect(moonPath(0.5, 10)).toBe(
      "M0 -10A10 10 0 0 0 0 10A10.00 10 0 0 0 0 -10Z",
    );
  });

  it("reads a date in the Umm al-Qura calendar", () => {
    expect(hijri("2026-12-26")).toEqual({
      day: 17,
      month: 7,
      year: 1448,
      monthName: "Rajab",
    });
  });

  it("lists a month's days and the white days still to come", () => {
    const rajab = lunarMonth("2026-12-26");
    expect(rajab?.days).toHaveLength(30);
    expect(rajab?.days[0].date).toBe("2026-12-10");
    expect(
      rajab?.days.filter((day) => day.fast === "white").map((day) => day.date),
    ).toEqual(["2026-12-22", "2026-12-23", "2026-12-24"]);
    const shaban = ["2027-01-21", "2027-01-22", "2027-01-23"];
    expect(rajab).toMatchObject({ white: shaban, whitePassed: true });
    expect(lunarMonth("2027-01-23")).toMatchObject({
      white: shaban,
      whitePassed: false,
    });
    // After Sha'ban's comes Ramadan, which has none.
    expect(lunarMonth("2027-01-24")).toMatchObject({
      white: [],
      whitePassed: true,
    });
    expect(lunarMonth("2027-02-10")?.fasts).toEqual([]);
  });

  it("speaks of the white days from three days before until the last is fasted", () => {
    expect(say("2027-01-17")).toBeNull();
    expect(say("2027-01-18")).toBe("White days start Thursday");
    expect(say("2027-01-20")).toBe("White days start tomorrow");
    expect(say("2027-01-20", "2027-01-21")).toBe("White days start tomorrow");
    expect(say("2027-01-21")).toBe("Today is a white day");
    expect(say("2027-01-21", "2027-01-22")).toBe("Tomorrow is a white day");
    expect(say("2027-01-23")).toBe("Today is a white day");
    expect(say("2027-01-23", "2027-01-24")).toBeNull();
    expect(say("2027-02-10", "2027-02-11")).toBeNull();
  });

  it("gives Dhul-Hijjah Arafah on the 9th and white days without the 13th", () => {
    expect(lunarMonth("2027-05-12")?.fasts).toEqual([
      { kind: "arafah", days: ["2027-05-15"] },
      { kind: "white", days: ["2027-05-20", "2027-05-21"] },
    ]);
    expect(say("2027-05-11")).toBeNull();
    expect(say("2027-05-12")).toBe("Arafah is expected Saturday");
    expect(say("2027-05-14", "2027-05-15")).toBe("Arafah is expected tomorrow");
    expect(say("2027-05-15")).toBe("Arafah is expected today");
    // Eid, then the days of Tashreeq.
    expect(say("2027-05-15", "2027-05-16")).toBeNull();
    expect(say("2027-05-17")).toBe("White days start Thursday");
  });

  it("gives Muharram Ashura with the day before, then the white days", () => {
    expect(lunarMonth("2027-06-11")?.fasts[0]).toEqual({
      kind: "ashura",
      days: ["2027-06-14", "2027-06-15"],
    });
    expect(say("2027-06-10")).toBeNull();
    expect(say("2027-06-11")).toBe("Ashura is expected Tuesday");
    expect(say("2027-06-14")).toBe("Ashura is expected tomorrow");
    expect(say("2027-06-15")).toBe("Ashura is expected today");
    expect(say("2027-06-15", "2027-06-16")).toBe("White days start Friday");
  });
});
