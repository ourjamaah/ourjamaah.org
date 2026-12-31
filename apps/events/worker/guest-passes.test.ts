import { expect, it, vi } from "vitest";
import worker from "./index";
import { event } from "../src/data/event";

it.each([
  [5, 0, -1, true],
  [0, 0, -1, false],
  [1, 8, -1, false],
  [1, 0, 0, false],
] as const)(
  "checks %i passes, age %ih, start offset %ih",
  async (remaining, age, offset, available) => {
    const now = Date.parse(event.starts) + offset * 3600000;
    const first = async () => ({
      remaining,
      checked_at: now / 1000 - age * 3600,
    });
    const env = { DB: { prepare: () => ({ first }) } } as unknown as Env;
    const clock = vi.spyOn(Date, "now").mockReturnValue(now);
    try {
      const response = await worker.fetch(
        new Request("https://example.org/api/guest-passes") as Request<
          unknown,
          IncomingRequestCfProperties
        >,
        env,
      );
      expect(await response.json()).toEqual({ available });
      expect(response.headers.get("Cache-Control")).toBe("no-store");
    } finally {
      clock.mockRestore();
    }
  },
);
