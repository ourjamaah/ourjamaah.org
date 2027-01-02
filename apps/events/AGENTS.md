# events.ourjamaah.org (apps/events)

Sign-up site for Our Jamaah's in-person events. Today it sells one event, the "Put AI to Work"
workshop. Read the repo-root `AGENTS.md` first; its rules come first (no personal names, phone
numbers or personal emails on the site).

Astro 7 static pages, the shared `@ourjamaah/ui` layout, and a small Worker (`worker/index.ts`)
that handles the forms, the Stripe webhook and the admin list. Data lives in D1.

## Map

| Path                       | Holds                                                                                                                                                                                  |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/data/event.ts`        | The event: date, place, price, seats, schedule, FAQ                                                                                                                                    |
| `src/pages/`               | `/` event page, `/thanks/`, `/waitlist/`, `/setup/` checklist, `/video/` how the promo video was made (`src/data/video.ts`)                                                            |
| `src/components/sections/` | One file per section                                                                                                                                                                   |
| `src/styles/forms.css`     | Shared form look; wrap a form in `.form`                                                                                                                                               |
| `src/styles/event.css`     | The event's own palette (one colour per ladder rung) and the hero pattern; see `DESIGN.md`                                                                                             |
| `src/assets/logos/`        | Tool logo badges, shown with `components/Logo.astro`; sources in `DESIGN.md`                                                                                                           |
| `flyers/`                  | `build.py` makes the approved flyer; `concepts.py` makes the other designs, the WhatsApp picture and the Facebook cover; `attending.py` makes the "I'm going" story picture for guests |
| `src/data/calendar.ts`     | The calendar text, the "Add to calendar" link and the `.ics` file                                                                                                                      |
| `calendar/`                | `Code.gs` runs in Google Apps Script and keeps the Google Calendar event; `sync.ts` updates it                                                                                         |
| `worker/index.ts`          | `/api/seats`, `/api/register`, `/api/details`, `/api/stripe-webhook`, `/admin`, `/admin.csv`, daily data purge                                                                         |
| `worker/stripe.ts`         | Stripe signature check (Web Crypto, no SDK)                                                                                                                                            |
| `migrations/`              | D1 schema                                                                                                                                                                              |

The lessons, board, skills and tools for the workshop live in their own repo, `Today20092/put-ai-to-work`.

## How a sign-up works

1. The form posts to `/api/register`. The Worker saves a `pending` row (or `waitlist` once paid seats
   reach `event.seats`) and redirects to the Stripe Payment Link with `client_reference_id` set to
   the row id. A `reg` cookie remembers the id.
2. Stripe sends `checkout.session.completed` to `/api/stripe-webhook`; the row becomes `paid` and the
   Worker emails a confirmation with the "I'm going" story picture attached. Free seats are a 100%-off promotion code in Stripe.
3. Stripe redirects to `/thanks/`, where the optional questions post to `/api/details`.

After payment the Worker also asks `calendar/Code.gs` to add the guest to the Google Calendar event, and
Google emails them an invitation with Yes, No and Maybe. If that fails, the sign-up still works: the
confirmation email and `/thanks/` have their own calendar links.

The questions (`Shape.astro`) are on `/thanks/` and `/questions/`. The confirmation email has each guest's own link,
`/q/<registration id>`, which sets the `reg` cookie and opens `/questions/`. The daily cron sends one reminder two days
after payment to guests who haven't answered (`reminded_at`; text in `worker/reminder.ts`). Answers show on `/admin`.

A T3 Code workflow on the owner's PC (`~/.t3/workflows/workshop-seats.ts`) reads `/api/seats` every 15 minutes
and posts in the Facebook group at 5, 10, 17 and 20 paid seats, with a picture from `flyers/exports/seats/`.
If `event.seats` changes, change `SEATS` and `MILESTONES` there and rebuild the pictures.

The Payment Link itself stops at 21 payments (20 seats plus one test payment), so the last seat can't sell twice.

## Live setup

Live at https://events.ourjamaah.org since 2026-12-18, deployed by hand with `wrangler deploy` from
`apps/events` (the owner approves each deploy).

- Stripe (the Alpha Bravo Media account): product "Put AI to Work: workshop seat", a Payment Link
  limited to 21 payments (one was a test) with promotion codes on and redirect to `/thanks/`, the 100%-off promotion
  code (this product only; it is in Stripe, keep it out of this public repo) for free seats, and the webhook destination
  `ourjamaah-events` for `checkout.session.completed`. Checkouts from the account's other links reach
  the webhook too; the Worker ignores ones without a matching registration id.
- D1 `ourjamaah-events`; migrations go out with `wrangler d1 migrations apply DB --remote`.
- Secrets `STRIPE_WEBHOOK_SECRET` and `ADMIN_PASSWORD` (the owner's password manager holds the admin
  login).
- Google Calendar: the Apps Script project "Our Jamaah events calendar" in the Google account
  salam@ourjamaah.org. Its permission covers only the calendar it made, "Our Jamaah Events". Secrets `CALENDAR_HOOK_URL` and
  `CALENDAR_HOOK_KEY` (the same key is the script property `KEY`).
  Guests can't see each other, but the invitation shows "Our Jamaah" and salam@ourjamaah.org as the sender. Keep the
  account's Google Calendar time zone on Eastern, because Google writes the invitation in that zone. Don't make
  that calendar public: it holds the guest list.
- To change the time or the notes, edit `event.ts` or `calendar.ts`, deploy, then run `pnpm calendar` with
  both secrets set. It overwrites edits made in Google Calendar, and guests get an email. After an edit made
  by hand in Google Calendar, put the same change in `event.ts`, or the site will be wrong.
- After a change to `Code.gs`, paste it in Apps Script and deploy a new version of the same deployment, so the
  URL stays the same.
- Cloudflare Email Sending is on for ourjamaah.org.

## Commands

`pnpm dev:events` builds, applies migrations locally and runs the Worker on port 8787.
`pnpm --filter @ourjamaah/events test` runs the Worker tests. After a `wrangler.jsonc` change, run
`pnpm --filter @ourjamaah/events types`.
