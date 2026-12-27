/** The screen a visitor chose to open on; "auto" (nothing saved) follows their pins. */
export type OpenOn = "auto" | "now" | "pinned" | "find";

export const OPEN_ON_KEY = "open-on";

export const OPEN_ON: [OpenOn, string][] = [
  ["auto", "Auto"],
  ["now", "Now"],
  ["pinned", "Pinned"],
  ["find", "Find"],
];

/**
 * Where a fresh open of the home page lands, or null to stay on it. A link that
 * names anything (a search, a masjid, another screen) is never redirected.
 * Self-contained: SeoHead.astro inlines this function's source.
 */
export function openingPath(
  at: { pathname: string; search: string; hash: string },
  choice: string | null,
  pinCount: number,
): string | null {
  if (at.pathname !== "/" || at.search || at.hash) return null;
  if (choice === "now") return "/now/";
  if (choice === "pinned" || (choice !== "find" && pinCount > 0))
    return "/pinned/";
  return null;
}
