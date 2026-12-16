import { describe, expect, it } from "vitest";
import { hmacHex, verifyStripeSignature } from "./stripe";

const secret = "whsec_test";
const body = '{"type":"checkout.session.completed"}';
const now = 1_800_000_000;

async function header(t: number, key = secret) {
  return `t=${t},v1=${await hmacHex(key, `${t}.${body}`)}`;
}

describe("verifyStripeSignature", () => {
  it("accepts a fresh signature from the right secret", async () => {
    expect(
      await verifyStripeSignature(body, await header(now), secret, now),
    ).toBe(true);
  });
  it("rejects a wrong secret, a stale timestamp, a changed body and no header", async () => {
    expect(
      await verifyStripeSignature(body, await header(now, "x"), secret, now),
    ).toBe(false);
    expect(
      await verifyStripeSignature(body, await header(now - 301), secret, now),
    ).toBe(false);
    expect(
      await verifyStripeSignature(`${body} `, await header(now), secret, now),
    ).toBe(false);
    expect(await verifyStripeSignature(body, null, secret, now)).toBe(false);
  });
});
