// Sends the event details to Google Calendar. It replaces changes made by hand there, and guests get an email.
// Run from apps/events: CALENDAR_HOOK_URL=... CALENDAR_HOOK_KEY=... pnpm calendar
import { calendarEvent } from "../src/data/calendar.ts";

const { CALENDAR_HOOK_URL: url, CALENDAR_HOOK_KEY: key } = process.env;
if (!url || !key)
  throw new Error("Set CALENDAR_HOOK_URL and CALENDAR_HOOK_KEY");
const res = await fetch(url, {
  method: "POST",
  body: JSON.stringify({ key, action: "event", event: calendarEvent }),
});
console.log(await res.text());
