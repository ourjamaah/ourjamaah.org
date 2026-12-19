// Secrets set with `wrangler secret put`; `wrangler types` only sees vars and bindings.
interface Env {
  STRIPE_WEBHOOK_SECRET: string;
  ADMIN_PASSWORD: string;
}
