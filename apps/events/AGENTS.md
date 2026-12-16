# events.ourjamaah.org (apps/events)

Sign-up site for Our Jamaah's in-person events. Today it sells one event, the "Put AI to Work"
workshop. Read the repo-root `AGENTS.md` first; its rules come first (no personal names, phone
numbers or personal emails on the site).

Astro 7 static pages, the shared `@ourjamaah/ui` layout, and a small Worker (`worker/index.ts`)
that handles the forms, the Stripe webhook and the admin list. Data lives in D1.

## Map

| Path                       | Holds                                                                                                          |
| -------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `src/data/event.ts`        | The event: date, place, price, seats, schedule, FAQ                                                            |
| `src/pages/`               | `/` event page, `/thanks/`, `/waitlist/`, `/setup/` checklist                                                  |
| `src/components/sections/` | One file per section                                                                                           |
| `src/styles/forms.css`     | Shared form look; wrap a form in `.form`                                                                       |
| `src/styles/event.css`     | The event's own palette (one colour per ladder rung) and the hero pattern; see `DESIGN.md`                     |
| `src/assets/logos/`        | Tool logo badges, shown with `components/Logo.astro`; sources in `DESIGN.md`                                   |
| `worker/index.ts`          | `/api/seats`, `/api/register`, `/api/details`, `/api/stripe-webhook`, `/admin`, `/admin.csv`, daily data purge |
| `worker/stripe.ts`         | Stripe signature check (Web Crypto, no SDK)                                                                    |
| `migrations/`              | D1 schema                                                                                                      |

## How a sign-up works

1. The form posts to `/api/register`. The Worker saves a `pending` row (or `waitlist` once paid seats
   reach `event.seats`) and redirects to the Stripe Payment Link with `client_reference_id` set to
   the row id. A `reg` cookie remembers the id.
2. Stripe sends `checkout.session.completed` to `/api/stripe-webhook`; the row becomes `paid` and the
   Worker emails a confirmation. Free seats are a 100%-off promotion code in Stripe.
3. Stripe redirects to `/thanks/`, where the optional questions post to `/api/details`.

The Payment Link itself stops at 20 payments, so the last seat can't sell twice.

## Before the first deploy (owner approval needed)

1. In Stripe: a $15 product, a Payment Link limited to 20 payments with promotion codes on and
   "after payment" set to `https://events.ourjamaah.org/thanks/`, a 100%-off promotion code for
   free seats, and a webhook to `https://events.ourjamaah.org/api/stripe-webhook` for
   `checkout.session.completed`. Put the link in `wrangler.jsonc` `PAYMENT_LINK`.
2. `wrangler d1 create ourjamaah-events`, put the id in `wrangler.jsonc`, then
   `wrangler d1 migrations apply DB --remote`.
3. `wrangler secret put STRIPE_WEBHOOK_SECRET` and `wrangler secret put ADMIN_PASSWORD`.
4. Set up Cloudflare Email Sending for `events@ourjamaah.org`.
5. Uncomment the route, then `wrangler deploy`.

## Commands

`pnpm dev:events` builds, applies migrations locally and runs the Worker on port 8787.
`pnpm --filter @ourjamaah/events test` runs the Worker tests. After a `wrangler.jsonc` change, run
`pnpm --filter @ourjamaah/events types`.
