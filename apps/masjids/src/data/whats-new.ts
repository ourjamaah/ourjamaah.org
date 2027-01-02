/**
 * The What's new page. Add one entry per change a visitor would notice, dated the day it ships
 * (America/New_York). Entries sharing a date show together, in the order written here.
 * Say what changed for the visitor; leave out times, personal names and code terms.
 */
export interface Change {
  date: `${number}-${number}-${number}`;
  /** `masjid` covers a masjid's listing: new times, venue, links or details. */
  kind: "new" | "improved" | "fixed" | "masjid";
  text: string;
}

export const CHANGES: Change[] = [
  {
    date: "2027-01-02",
    kind: "masjid",
    text: "Abu Bakr’s Fajr, Asr and Isha iqamas are later starting January 2.",
  },
  {
    date: "2027-01-02",
    kind: "masjid",
    text: "An-Noor’s daily iqamas and four Friday khutbahs are listed through January 31.",
  },
  {
    date: "2027-01-01",
    kind: "improved",
    text: "Each masjid’s own page opens with its next prayer under a sky that follows the time of day, then the whole day as a table with start and iqama times. You can pin and share from there too.",
  },
  {
    date: "2027-01-01",
    kind: "masjid",
    text: "An-Noor, Abu Bakr, Al-Qassam and TMC: current daily and Friday times are back.",
  },
  {
    date: "2027-01-01",
    kind: "masjid",
    text: "Masjid Omar: Fajr iqama has changed.",
  },
  {
    date: "2027-01-01",
    kind: "masjid",
    text: "ISTABA: Fajr and Asr iqama are updated.",
  },
  {
    date: "2027-01-01",
    kind: "masjid",
    text: "ISSB in Sarasota now shows its January iqama times and its Friday time.",
  },
  {
    date: "2027-01-01",
    kind: "masjid",
    text: "Al-Sunnah in St. Petersburg now shows its Friday time.",
  },
  {
    date: "2027-01-01",
    kind: "masjid",
    text: "JSMC’s January schedule includes a later Isha iqama from January 16 and the Friday khutbah start.",
  },
  {
    date: "2027-01-01",
    kind: "masjid",
    text: "ISPC’s Friday khutbah start is back on the schedule.",
  },
  {
    date: "2026-12-28",
    kind: "new",
    text: "The sun panel now names the place its prayer starts are for, right above the countdown. On Now, look below the chart for the ZIP code and when your location was found.",
  },
  {
    date: "2026-12-28",
    kind: "fixed",
    text: "A location saved on an earlier visit is no longer called “near you”. The Now tab says when it was saved, and Update finds you again.",
  },
  {
    date: "2026-12-27",
    kind: "new",
    text: "The Now tab shows the Qibla, the direction to Mecca, in degrees from true north for your location or Tampa.",
  },
  {
    date: "2026-12-26",
    kind: "new",
    text: "The site now has three screens, with tabs at the bottom of a phone: Now for today’s prayer starts and the time left, Pinned for your masjids’ day, and Find for every masjid, the map and search.",
  },
  {
    date: "2026-12-26",
    kind: "new",
    text: "The site opens on Pinned once you have pinned a masjid. “Open on” in the footer lets you choose Now, Pinned or Find. Add the Now screen to your home screen and its icon opens straight there.",
  },
  {
    date: "2026-12-26",
    kind: "improved",
    text: "Today’s five prayer starts are always in view, a pinned masjid shows its whole day without a tap, and the address now keeps your search, Daily or Jumu‘ah, the map and the open masjid, so you can share exactly what you see.",
  },
  {
    date: "2026-12-26",
    kind: "new",
    text: "The moon on the sun panel now shows tonight’s real phase. Open the panel for the Hijri date and the whole month as moons.",
  },
  {
    date: "2026-12-26",
    kind: "new",
    text: "The sun panel tells you when the white days, Ashura and the Day of Arafah are coming, from three days before, and lists the days to fast. It stays quiet in Ramadan.",
  },
  {
    date: "2026-12-20",
    kind: "masjid",
    text: "Omar’s daily prayers and Jumu‘ah are back on the schedule, with a later Fajr iqama.",
  },
  {
    date: "2026-12-18",
    kind: "fixed",
    text: "A masjid whose next time is not confirmed now looks like the rest of the list, with “Check with the masjid” in place of the time and its schedule one tap away.",
  },
  {
    date: "2026-12-18",
    kind: "fixed",
    text: "The page no longer jumps while it loads. Opening the sun arc plays the sun’s path up to now, and pinned cards glide into place.",
  },
  {
    date: "2026-12-18",
    kind: "improved",
    text: "See the sun or night arc above the masjid list. Tap it for the full chart and calculated prayer starts.",
  },
  {
    date: "2026-12-18",
    kind: "improved",
    text: "On phones, tap an upcoming prayer to see the countdown, full schedule, notes and Pin. Earlier Friday services are grouped under Earlier today.",
  },
  {
    date: "2026-12-18",
    kind: "new",
    text: "Pinned masjids show a different scene each week. The sky changes with the next prayer, with special artwork for Ramadan, Eid and the first days of Dhul Hijjah.",
  },
  {
    date: "2026-12-18",
    kind: "improved",
    text: "Look for your masjid’s logo beside upcoming prayers, on pinned cards and on its own page.",
  },
  {
    date: "2026-12-18",
    kind: "improved",
    text: "Compare upcoming prayers in time order, filter for a later start and pin a masjid to see its next prayer first. The map now follows your light or dark theme.",
  },
  {
    date: "2026-12-18",
    kind: "improved",
    text: "Confirmed times appear first. Open Other masjids for directions and links, or search for any masjid.",
  },
  {
    date: "2026-12-18",
    kind: "masjid",
    text: "Al-Salaam: the Friday time now shows when the khutbah begins.",
  },
  {
    date: "2026-12-13",
    kind: "masjid",
    text: "ISTABA: Asr iqama time updated, and the changes for the rest of December added.",
  },
  {
    date: "2026-12-13",
    kind: "masjid",
    text: "Daarusalam: iqama times updated through the end of December.",
  },
  {
    date: "2026-12-13",
    kind: "masjid",
    text: "ISPC: iqama times updated through the end of December.",
  },
  {
    date: "2026-12-13",
    kind: "masjid",
    text: "JSMC: added the iqama schedule for December 2026.",
  },
  {
    date: "2026-12-13",
    kind: "masjid",
    text: "TMC: Fajr iqama time updated.",
  },
  {
    date: "2026-12-03",
    kind: "masjid",
    text: "ISTABA: Fajr and Asr iqama times updated.",
  },
  {
    date: "2026-11-29",
    kind: "improved",
    text: "Directions stands out: Pin, Website, Full page and Share are now quieter, so they no longer compete with it.",
  },
  {
    date: "2026-11-29",
    kind: "improved",
    text: "Calmer colors: green marks the next prayer, your selection and links.",
  },
  {
    date: "2026-11-29",
    kind: "new",
    text: "See a week ahead when a masjid’s dated prayer times are about to change.",
  },
  {
    date: "2026-11-29",
    kind: "new",
    text: "Each masjid has its own page with its confirmed times, address and directions.",
  },
  {
    date: "2026-11-29",
    kind: "new",
    text: "A masjid can show a short note, such as which prayers it holds. ISRA is the first.",
  },
  {
    date: "2026-11-29",
    kind: "masjid",
    text: "Added eight places: ISPC in Largo, JSMC, Gunn Highway, ISRA in Gibsonton, Brandon Masjid, ISSB in Sarasota, Al-Salaam in Dunedin and Al-Sunnah in St. Petersburg.",
  },
  {
    date: "2026-11-29",
    kind: "masjid",
    text: "ISTABA: Maghrib iqama is ten minutes after sunset.",
  },
  {
    date: "2026-11-29",
    kind: "new",
    text: "This What’s new page, linked from a tidier footer.",
  },
  {
    date: "2026-11-29",
    kind: "improved",
    text: "Nearest remembers your location in this browser until you turn it off.",
  },
  {
    date: "2026-11-27",
    kind: "new",
    text: "You can install the site on your phone and open it like an app.",
  },
  {
    date: "2026-11-27",
    kind: "new",
    text: "Times that a masjid sets for certain dates now switch on their own.",
  },
  {
    date: "2026-11-27",
    kind: "improved",
    text: "New colors: paper and ink in light mode, night and gold in dark mode.",
  },
  {
    date: "2026-11-27",
    kind: "improved",
    text: "Directions and Pin are easier to reach on phones and pinned masjids.",
  },
  {
    date: "2026-11-27",
    kind: "fixed",
    text: "Friday directions go to where Jumu‘ah is held, and open as a route preview.",
  },
  {
    date: "2026-11-27",
    kind: "fixed",
    text: "Buttons and rows no longer jump when you tap them.",
  },
  {
    date: "2026-11-27",
    kind: "masjid",
    text: "Al-Qassam: added the iqama schedule for December 2026.",
  },
  {
    date: "2026-11-26",
    kind: "new",
    text: "Tampa Bay Masjids is live, with confirmed prayer times and directions.",
  },
  {
    date: "2026-11-26",
    kind: "new",
    text: "Find masjids on a map, or sort them by nearest.",
  },
  {
    date: "2026-11-26",
    kind: "new",
    text: "A sun panel shows the next prayer and how long until it starts.",
  },
  {
    date: "2026-11-26",
    kind: "new",
    text: "Share the site, or a link that opens one masjid.",
  },
  {
    date: "2026-11-26",
    kind: "new",
    text: "Dark mode, with a theme switch at the bottom of the page.",
  },
  {
    date: "2026-11-26",
    kind: "improved",
    text: "Jumu‘ah times say whether they are khutbah or iqama, when the masjid says.",
  },
  {
    date: "2026-11-26",
    kind: "masjid",
    text: "Added daily iqama times for Al-Qassam and An-Noor.",
  },
];
