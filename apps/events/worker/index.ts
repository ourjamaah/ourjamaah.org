// The registration Worker. Static pages come from ./dist; this handles /api/* and /admin.
import { event } from "../src/data/event";
import { sameText, verifyStripeSignature } from "./stripe";

type Fields = Record<string, string>;

const LADDER = ["chat", "made", "terminal", "git", "hosted", "automated"];
const DETAIL_KEYS = [
  "work",
  "owner",
  "team",
  "apps",
  "paid_ai",
  "task",
  "worries",
  "heard",
  "followup",
  "access",
];

const redirect = (to: string, headers: HeadersInit = {}) =>
  new Response(null, { status: 303, headers: { Location: to, ...headers } });
const bad = (msg: string) =>
  new Response(`${msg} Go back and try again.`, { status: 400 });
const clip = (v: FormDataEntryValue | null, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

async function paidSeats(db: D1Database) {
  const row = await db
    .prepare("SELECT count(*) AS n FROM registrations WHERE status = 'paid'")
    .first<{ n: number }>();
  return row?.n ?? 0;
}

async function register(request: Request, env: Env) {
  const form = await request.formData();
  const f: Fields = {
    name: clip(form.get("name"), 100),
    email: clip(form.get("email"), 200).toLowerCase(),
    phone: clip(form.get("phone"), 30),
    seating: clip(form.get("seating"), 10),
    laptop: clip(form.get("laptop"), 10),
  };
  const ladder = form
    .getAll("ladder")
    .filter((v): v is string => typeof v === "string" && LADDER.includes(v));
  if (!f.name || !f.phone) return bad("Please give your name and phone.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email))
    return bad("Please give a valid email.");
  if (!["brother", "sister"].includes(f.seating))
    return bad("Please choose brother or sister.");
  if (!["windows", "mac", "other"].includes(f.laptop))
    return bad("Please choose your laptop type.");

  const already = await env.DB.prepare(
    "SELECT id FROM registrations WHERE email = ? AND status = 'paid'",
  )
    .bind(f.email)
    .first();
  if (already) return redirect("/thanks/");

  const full = (await paidSeats(env.DB)) >= event.seats;
  const id = crypto.randomUUID();
  await env.DB.prepare(
    "INSERT INTO registrations (id, status, name, email, phone, seating, laptop, ladder) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
  )
    .bind(
      id,
      full ? "waitlist" : "pending",
      f.name,
      f.email,
      f.phone,
      f.seating,
      f.laptop,
      ladder.join(","),
    )
    .run();
  if (full) return redirect("/waitlist/");

  // The id rides through Stripe as client_reference_id; the cookie ties the optional answers to it.
  const pay = new URL(env.PAYMENT_LINK);
  pay.searchParams.set("client_reference_id", id);
  pay.searchParams.set("prefilled_email", f.email);
  return redirect(pay.toString(), {
    "Set-Cookie": `reg=${id}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`,
  });
}

async function saveDetails(request: Request, env: Env) {
  const id = /(?:^|;\s*)reg=([\w-]{36})/.exec(
    request.headers.get("Cookie") ?? "",
  )?.[1];
  if (!id) return redirect("/thanks/?saved=0");
  const form = await request.formData();
  const details: Fields = {};
  for (const key of DETAIL_KEYS) {
    const value = form
      .getAll(key)
      .map((v) => clip(v, 1000))
      .filter(Boolean)
      .join(", ");
    if (value) details[key] = value;
  }
  await env.DB.prepare("UPDATE registrations SET details = ? WHERE id = ?")
    .bind(JSON.stringify(details), id)
    .run();
  return redirect("/thanks/?saved=1");
}

async function stripeWebhook(request: Request, env: Env) {
  const body = await request.text();
  const ok = await verifyStripeSignature(
    body,
    request.headers.get("Stripe-Signature"),
    env.STRIPE_WEBHOOK_SECRET,
  );
  if (!ok) return new Response("Bad signature", { status: 400 });
  const evt = JSON.parse(body);
  if (evt.type !== "checkout.session.completed") return new Response("Ignored");
  const s = evt.data.object;
  // A 100%-off code completes with "no_payment_required"; that is a free seat, still a seat.
  if (!s.client_reference_id || s.payment_status === "unpaid")
    return new Response("Ignored");
  const row = await env.DB.prepare(
    "UPDATE registrations SET status = 'paid', paid_cents = ?, stripe_session = ?, paid_at = datetime('now') WHERE id = ? AND status != 'paid' RETURNING name, email",
  )
    .bind(s.amount_total ?? 0, s.id, s.client_reference_id)
    .first<{ name: string; email: string }>();
  if (row) await sendConfirmation(env, row);
  return new Response("OK");
}

async function sendConfirmation(env: Env, to: { name: string; email: string }) {
  const text = `Salam ${to.name},

Your seat at ${event.title} is reserved.

When: ${event.date}, ${event.time}
Where: ${event.place}

Before you come, set up your laptop (about 15 minutes):
https://events.ourjamaah.org/setup/

Bring a Windows or Mac laptop, its charger and your phone.

See you there,
Our Jamaah`;
  try {
    await env.EMAIL.send({
      from: { email: env.FROM_EMAIL, name: "Our Jamaah Events" },
      to: to.email,
      subject: `You're in: ${event.title}`,
      text,
    });
  } catch (err) {
    // The seat is already saved; the "You're in" page shows the same steps.
    console.error("confirmation email failed", err);
  }
}

function authorized(request: Request, env: Env) {
  const header = request.headers.get("Authorization") ?? "";
  let pass = "";
  try {
    pass = atob(header.replace(/^Basic /, ""))
      .split(":")
      .slice(1)
      .join(":");
  } catch {
    return false;
  }
  return Boolean(env.ADMIN_PASSWORD) && sameText(pass, env.ADMIN_PASSWORD);
}

const COLUMNS = [
  "created_at",
  "status",
  "name",
  "email",
  "phone",
  "seating",
  "laptop",
  "ladder",
  "details",
  "paid_cents",
];

async function admin(request: Request, env: Env, csv: boolean) {
  if (!authorized(request, env))
    return new Response("Sign in", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="events admin"' },
    });
  const { results } = await env.DB.prepare(
    `SELECT ${COLUMNS.join(", ")} FROM registrations ORDER BY status, created_at`,
  ).all<Record<string, unknown>>();
  const cell = (v: unknown) => String(v ?? "");
  if (csv) {
    const quote = (v: unknown) => `"${cell(v).replaceAll('"', '""')}"`;
    const lines = [COLUMNS, ...results.map((r) => COLUMNS.map((c) => r[c]))];
    return new Response(lines.map((l) => l.map(quote).join(",")).join("\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="registrations.csv"',
      },
    });
  }
  const esc = (v: unknown) =>
    cell(v).replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!,
    );
  const paid = results.filter((r) => r.status === "paid").length;
  const rows = results
    .map(
      (r) => `<tr>${COLUMNS.map((c) => `<td>${esc(r[c])}</td>`).join("")}</tr>`,
    )
    .join("");
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Registrations</title>
<style>body{font-family:system-ui;margin:1rem}table{border-collapse:collapse;font-size:.85rem}td,th{border:1px solid #999;padding:.3rem;vertical-align:top;text-align:left}</style>
<h1>${esc(event.title)}: ${paid} of ${event.seats} seats paid</h1><p><a href="/admin.csv">Download CSV</a></p>
<table><tr>${COLUMNS.map((c) => `<th>${c}</th>`).join("")}</tr>${rows}</table>`,
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
      },
    },
  );
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const post = request.method === "POST";
    if (pathname === "/api/guest-passes") {
      const row = await env.DB.prepare(
        "SELECT remaining, checked_at FROM guest_passes WHERE id = 1",
      ).first<{ remaining: number; checked_at: number }>();
      const now = Date.now();
      const available =
        !!row &&
        row.remaining > 0 &&
        now < (row.checked_at + 8 * 3600) * 1000 &&
        now < Date.parse(event.starts);
      return Response.json(
        { available },
        { headers: { "Cache-Control": "no-store" } },
      );
    }
    if (pathname === "/api/seats") {
      const taken = await paidSeats(env.DB);
      return Response.json(
        { seats: event.seats, left: Math.max(0, event.seats - taken) },
        { headers: { "Cache-Control": "no-store" } },
      );
    }
    if (post && pathname === "/api/register") return register(request, env);
    if (post && pathname === "/api/details") return saveDetails(request, env);
    if (post && pathname === "/api/stripe-webhook")
      return stripeWebhook(request, env);
    if (pathname === "/admin") return admin(request, env, false);
    if (pathname === "/admin.csv") return admin(request, env, true);
    return env.ASSETS.fetch(request);
  },

  // Daily: once PURGE_AFTER has passed, drop names, emails, phones; keep the anonymous answers.
  async scheduled(_controller, env) {
    if (new Date() < new Date(env.PURGE_AFTER)) return;
    await env.DB.prepare(
      "UPDATE registrations SET name = NULL, email = NULL, phone = NULL WHERE email IS NOT NULL",
    ).run();
  },
} satisfies ExportedHandler<Env>;
