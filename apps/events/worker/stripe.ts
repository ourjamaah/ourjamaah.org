// Stripe webhook signature check with Web Crypto, so the Worker needs no Stripe SDK.
// https://docs.stripe.com/webhooks#verify-manually
const encoder = new TextEncoder();

async function hmacHex(secret: string, payload: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const mac = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return [...new Uint8Array(mac)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Constant-time string comparison, for signatures and passwords. */
export function sameText(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** True when `header` is a valid Stripe-Signature for `body`, signed within `toleranceSec`. */
export async function verifyStripeSignature(
  body: string,
  header: string | null,
  secret: string,
  nowSec = Math.floor(Date.now() / 1000),
  toleranceSec = 300,
) {
  if (!header || !secret) return false;
  const parts = header.split(",").map((p) => p.split("="));
  const t = parts.find(([k]) => k === "t")?.[1];
  const sigs = parts.filter(([k]) => k === "v1").map(([, v]) => v ?? "");
  if (!t || !sigs.length || Math.abs(nowSec - Number(t)) > toleranceSec)
    return false;
  const expected = await hmacHex(secret, `${t}.${body}`);
  return sigs.some((s) => sameText(s, expected));
}

// Exported for the test, which signs a payload the same way Stripe does.
export { hmacHex };
