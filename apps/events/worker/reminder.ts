// The one email to guests who haven't answered the questions, as plain text and as HTML with a button.
import { event } from "../src/data/event.ts";

export type Guest = { id: string; name: string; email: string };

/** The guest's own link to the questions. It sets the cookie, so it works on any device. */
export const questionsUrl = (id: string) =>
  `https://events.ourjamaah.org/q/${id}`;

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!,
  );

export function reminder(to: Guest) {
  const hello = `Salam ${to.name},`;
  const ask = `Thank you for reserving your seat at ${event.title}. Would you answer a few short questions? It takes about 2 minutes, and it helps us plan the class around you.`;
  const own = "This link is only for you. Please don't share it.";
  const bye = `See you on ${event.day},`;
  const label = "🤖 Written by Claude Opus 5.6 (AI) on behalf of Our Jamaah.";
  const url = questionsUrl(to.id);
  const p = (s: string) => `<p style="margin:0 0 20px">${s}</p>`;
  return {
    subject: `A few questions before ${event.title}`,
    text: [hello, ask, url, own, `${bye}\nOur Jamaah`, label].join("\n\n"),
    // Mail apps ignore style sheets, so the brand navy and cream are inline. The table cell keeps the button's colour in Outlook.
    html: `<!doctype html><html lang="en"><body style="margin:0;padding:24px 20px;font:16px/1.5 Arial,sans-serif;color:#1f2937"><div style="max-width:520px">${p(escapeHtml(hello))}${p(ask)}<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 20px"><tr><td bgcolor="#1f3560" style="border-radius:10px"><a href="${url}" style="display:inline-block;padding:14px 24px;font-weight:bold;color:#fff9ec;text-decoration:none">Answer the questions</a></td></tr></table>${p(own)}${p(`${bye}<br>Our Jamaah`)}<p style="margin:0;font-size:14px;color:#4b5563">${label}</p></div></body></html>`,
  };
}
