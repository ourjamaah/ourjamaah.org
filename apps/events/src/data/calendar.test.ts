import { expect, it } from "vitest";
import { googleCalendarUrl, ics } from "./calendar";

it("puts the workshop at 10:00 to 1:30 Eastern on January 30", () => {
  expect(new URL(googleCalendarUrl).searchParams.get("dates")).toBe(
    "20270130T150000Z/20270130T183000Z",
  );
  expect(ics()).toContain("DTSTART:20270130T150000Z\r\nDTEND:20270130T183000Z");
});

it("folds long lines without losing text", () => {
  const file = ics();
  expect(
    file.split("\r\n").every((l) => new TextEncoder().encode(l).length <= 75),
  ).toBe(true);
  expect(file.replaceAll("\r\n ", "")).toContain(
    "https://events.ourjamaah.org/setup/",
  );
});
