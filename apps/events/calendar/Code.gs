// Keeps the event in Google Calendar and invites the people who reserved a seat.
// The source of the Apps Script web app "Our Jamaah events calendar": paste it there and deploy a new version after a change.
// It can only reach the calendar it made itself (scope calendar.app.created). Every request needs the script property KEY.

function doPost(e) {
  const props = PropertiesService.getScriptProperties();
  const reply = (o) =>
    ContentService.createTextOutput(JSON.stringify(o)).setMimeType(
      ContentService.MimeType.JSON,
    );
  let req = {};
  try {
    req = JSON.parse(e.postData.contents);
  } catch (err) {}
  const key = props.getProperty("KEY");
  if (!key || req.key !== key) return reply({ ok: false, error: "forbidden" });
  // One request at a time, so two sign-ups in the same second can't drop a guest.
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    if (req.action === "event")
      return reply({ ok: true, result: saveEvent(props, req.event) });
    if (req.action === "invite")
      return reply({ ok: true, result: invite(props, req.email, req.name) });
    if (req.action === "status")
      return reply({ ok: true, result: status(props) });
    if (req.action === "clear")
      return reply({ ok: true, result: setGuests(props, [], "none") });
    return reply({ ok: false, error: "unknown action" });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

const TZ = "America/New_York";

// Makes the calendar and the event the first time, then updates them. Guests get an email about a change.
function saveEvent(props, ev) {
  let cal = props.getProperty("CALENDAR");
  if (!cal) {
    cal = Calendar.Calendars.insert({
      summary: "Our Jamaah Events",
      timeZone: TZ,
    }).id;
    props.setProperty("CALENDAR", cal);
  }
  const body = {
    summary: ev.title,
    location: ev.location,
    description: ev.description,
    start: { dateTime: ev.starts, timeZone: TZ },
    end: { dateTime: ev.ends, timeZone: TZ },
    guestsCanSeeOtherGuests: false,
    guestsCanInviteOthers: false,
    guestsCanModify: false,
  };
  const id = props.getProperty("EVENT");
  const saved = id
    ? Calendar.Events.patch(body, cal, id, { sendUpdates: "all" })
    : Calendar.Events.insert(body, cal);
  props.setProperty("EVENT", saved.id);
  return { link: saved.htmlLink };
}

const current = (props) =>
  Calendar.Events.get(
    props.getProperty("CALENDAR"),
    props.getProperty("EVENT"),
  );

function setGuests(props, attendees, sendUpdates) {
  const saved = Calendar.Events.patch(
    { attendees: attendees },
    props.getProperty("CALENDAR"),
    props.getProperty("EVENT"),
    { sendUpdates: sendUpdates },
  );
  return { guests: (saved.attendees || []).length };
}

function invite(props, email, name) {
  const guests = current(props).attendees || [];
  if (guests.some((g) => g.email.toLowerCase() === email.toLowerCase()))
    return { guests: guests.length };
  return setGuests(
    props,
    guests.concat({ email: email, displayName: name }),
    "all",
  );
}

// Counts only, no names.
function status(props) {
  const ev = current(props),
    count = {};
  (ev.attendees || []).forEach(
    (g) => (count[g.responseStatus] = (count[g.responseStatus] || 0) + 1),
  );
  return {
    link: ev.htmlLink,
    title: ev.summary,
    starts: ev.start.dateTime,
    guests: count,
  };
}

// Run once from the editor: Google asks for permission here.
function authorize() {
  return Calendar.CalendarList ? "ready" : "turn on the Calendar service";
}
