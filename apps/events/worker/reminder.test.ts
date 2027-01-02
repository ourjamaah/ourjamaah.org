import { expect, it } from "vitest";
import { reminder } from "./reminder";

it("puts the guest's own link in both versions and escapes the name", () => {
  const { text, html } = reminder({
    id: "abc",
    name: "<b>A&B",
    email: "a@example.com",
  });
  expect(text).toContain("https://events.ourjamaah.org/q/abc");
  expect(html).toContain('href="https://events.ourjamaah.org/q/abc"');
  expect(html).toContain("Salam &lt;b&gt;A&amp;B,");
});
