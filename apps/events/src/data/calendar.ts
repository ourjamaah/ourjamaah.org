import { event, schedule } from "./event.ts";

const site = "https://events.ourjamaah.org";

// The same event for Google Calendar, the "Add to calendar" links and the .ics file.
export const calendarEvent = {
  title: event.title,
  location: `Bayaan Academy, ${event.address}`,
  starts: event.starts,
  ends: event.ends,
  description: `Your seat is reserved. Doors open at 9:30 for Wi-Fi and setup help.

BEFORE YOU COME
Set up your laptop. It takes about 15 minutes: ${site}/setup/

BRING
- A Windows or Mac laptop and its charger
- Your phone
- A paid AI plan for the month, about $20 (ChatGPT, Claude or Google AI)

THE MORNING
${schedule.map((s) => `${s.time} ${s.title}`).join("\n")}
1:30 Free halal lunch

GOOD TO KNOW
- ${event.audience}
- Can't come? You can give your seat to a friend.
- Questions: salam@ourjamaah.org

Event page: ${site}`,
};

const utc = (iso: string) =>
  new Date(iso).toISOString().replace(/[-:]|\.\d+/g, "");

export const googleCalendarUrl = `https://calendar.google.com/calendar/render?${new URLSearchParams(
  {
    action: "TEMPLATE",
    text: calendarEvent.title,
    dates: `${utc(calendarEvent.starts)}/${utc(calendarEvent.ends)}`,
    details: calendarEvent.description,
    location: calendarEvent.location,
  },
)}`;

/** The .ics file for Apple Calendar and Outlook. Lines longer than 75 bytes are folded, as RFC 5545 asks. */
export function ics() {
  const text = (s: string) =>
    s.replace(/[\\;,]/g, "\\$&").replaceAll("\n", "\\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Our Jamaah//Events//EN",
    "BEGIN:VEVENT",
    "UID:put-ai-to-work-2027@ourjamaah.org",
    "DTSTAMP:20261222T000000Z",
    `DTSTART:${utc(calendarEvent.starts)}`,
    `DTEND:${utc(calendarEvent.ends)}`,
    `SUMMARY:${text(calendarEvent.title)}`,
    `LOCATION:${text(calendarEvent.location)}`,
    `DESCRIPTION:${text(calendarEvent.description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ]
    .map((line) => line.replace(/(.{70})(?=.)/gu, "$1\r\n "))
    .join("\r\n");
}
