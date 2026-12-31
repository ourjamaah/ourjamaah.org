// Secrets set with `wrangler secret put`; `wrangler types` only sees vars and bindings.
interface Env {
  STRIPE_WEBHOOK_SECRET: string;
  ADMIN_PASSWORD: string;
  // The Apps Script web app in calendar/Code.gs
  CALENDAR_HOOK_URL?: string;
  CALENDAR_HOOK_KEY?: string;
}
