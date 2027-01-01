# Official website inventory

Reviewed on 2026-12-13 in Tampa. IDs match the files in [the masjid directory](../src/data/masjids/).
This is a list of places to look. Open the source again before proposing any value or advancing
a `checked` date. See the [proposal workflow](grok-schedule-workflow.md).

"Ahead" is how far the source held deliberate future iqama data on the review date. The methods are in
[Reading future dates](#reading-future-dates).

| Masjid ID | Official site and schedule entry point | Format and ahead | What to verify |
| --- | --- | --- | --- |
| `abu-bakr` | No working site confirmed. The [candidate domain](https://www.masjedabubakr.com/) returned 404. | None. WhatsApp only. | The directory cites a masjid WhatsApp photo. A website-only review cannot refresh it. |
| `al-qassam` | [Islamic Community of Tampa](https://ictampa.org/) links to the [Al-Qassam monthly calendar](https://timing.athanplus.com/masjid/widgets/monthly?masjid_id=0aAegzKj&theme=4) from its [prayer times page](https://ictampa.org/prayer-times/), beside a Masjidal widget. | Masjidal HTML, masjid ID `0aAegzKj`. Iqama and Jumu‘ah. Ahead: to the last change entered, in mid-December 2026; later dates only repeat it. | Verify the site still links to this calendar and that it names Al-Qassam. The HTML table has no Maghrib iqama; the widget on the masjid's site does. |
| `an-noor` | The WhatsApp group posts a dated two-week iqama flyer, usually on a Saturday: check it first. [Masjid An-Noor](https://www.wesleychapelmasjid.org/), which loads its daily times from [/getprayertimes](https://www.wesleychapelmasjid.org/getprayertimes), and the [Noor Center site](https://wesleychapelmasjid.com/). | JSON, one day. Daily iqama there; Jumu‘ah in the home page HTML. Ahead: none. | **Stale on the review date:** the JSON `date` was 2026-11-30. Use it only when `date` is today; the page itself does not warn. The monthly PDF button (`<mon>_<yyyy>.pdf`) returned 404. The two sites, and the record’s WhatsApp source, disagree on the number of Friday services. The Noor Center site shows a dialog saying the facility is for sale, with no date; confirm before publishing anything about it. |
| `daarusalam` | [ISONET](https://www.newtampamasjid.org/) embeds its [prayer display](https://themasjidapp.org/492/prayers) on the [official schedule page](https://www.newtampamasjid.org/prayer-schedule). | Masjid App JSON, ID 492. Iqama and Jumu‘ah (start and iqama). Ahead: to 31 December. | Begins and Iqama are separate columns. Days 1–21 of January are missing, so the app repeats the late-December times there, Maghrib included. |
| `istaba` | [ISTABA](https://istaba.org/) embeds its [prayer display](https://themasjidapp.org/7856/prayers) and has a [Prayer page](https://istaba.org/prayer/). | Masjid App JSON, ID 7856. Iqama and Jumu‘ah (khutbah and iqama). Ahead: to 31 December. | Non-Maghrib prayers are listed only on change days, so carry them forward. Asr changes often by five minutes. The Prayer page says the Friday khutbah time is the same all year, and gives one start time for both Eids. The home page advertises a 2027 masjid calendar; it was not online. |
| `omar` | No standalone site confirmed for the Busch Boulevard location. | None. WhatsApp only. | The directory cites masjid WhatsApp posts. The similarly named [Omar Al Mokhtar site](https://www.masjidomaralmokhtar.org/) identifies a different Tampa address. |
| `tmc` | [The Muslim Connection](https://tmcflorida.org/) home page (daily iqama) and its [Jummah Khutbahs page](https://tmcflorida.org/jummah-time). | JavaScript only, so use a browser. Iqama and khutbah ranges. Ahead: none; no dates on either page. | The home card alternates between Adhan Times and Iqama Times every few seconds; read the one headed Iqama. The site computes Maghrib as sunset plus 10 minutes. For Friday, match the TMC MASJID section to 8080 N 56th Street, not Plant City or USF, and use the khutbah start. The record uses a different Friday venue from WhatsApp; confirm which applies. |
| `usf-jumuah` | [TMC’s Jummah Khutbahs page](https://tmcflorida.org/jummah-time), TMC@USF section. | JavaScript only. Jumu‘ah only. Ahead: none. | The entry is marked as resuming for the fall semester, so it does not show that the service runs during a break. Confirm the specific Friday. |
| `wesley-chapel` | [Islamic Community of Wesley Chapel](https://icwc.us/) embeds its [prayer display](https://themasjidapp.org/129458/prayers) on its [Prayer Times page](https://icwc.us/prayer-times/). | Masjid App JSON, ID 129458. Iqama and Jumu‘ah (start and iqama). Ahead: to 31 December. | This is the Masjid Ibrahim entry. Most iqama values move by a minute a day, so they look calculated; confirm before publishing. The site says daily prayers are held at Masjid Ibrahim and that the new masjid at 19130 Livingston Ave is under construction; confirm where people pray now. |
| `ispc` | [Islamic Society of Pinellas County](https://www.ispcfl.org/); the next-prayer card opens the full table and a seven-day view. | Dated data in the home page HTML. Iqama and Jumu‘ah. Ahead: to 31 December 2026. | Iqama changes on Saturdays. On Fridays the Dhuhr entry is the Jumu‘ah time. The site says the new location opened on 20 March; its “Find address” link goes to 7100 142nd Ave N, Largo, while older listings show 67th St. |
| `jsmc` | [JSMC Prayer Schedule](https://www.jsmctampa.org/prayer-schedule). | One monthly image with two date ranges. Iqama and Jumu‘ah (khutbah). Ahead: to the end of the month shown. | Read the month printed on the image: the December 2026 image is still named `December+2024.jpg`. It was uploaded on the 1st, so look for the next month then. Add each range as a dated period. |
| `issb` | [ISSB monthly prayer times](https://issb.net/monthly-prayer-times) embeds a [Masjidal calendar](https://timing.athanplus.com/masjid/widgets/monthly?theme=1&masjid_id=QL010DAZ). | Masjidal HTML, masjid ID `QL010DAZ`. Iqama and Jumu‘ah. Ahead: no planned change found. Fajr moves with adhan; the fixed times were last changed on 1 November 2026 and only repeat after that. | The widget on the masjid's site gives the Maghrib iqama that the table omits. The site does not say whether the Friday time is khutbah or iqama. Its events give a 44th St address, not the Lockwood Ridge Rd address in the footer. |
| `gunn-highway` | [Islamic Center of Gunn Highway](https://www.tampamasjid.org/) home page. | JavaScript only. Jumu‘ah only. Ahead: none. | The “Iqama” column is not a masjid schedule: the page code adds 20 minutes to a calculated Fajr and 15 to the rest. On 2026-12-13 the desktop layout showed Jumu‘ah at 1:45 and the phone layout 1:30, so check both widths and publish a time only when they agree. A new masjid is being built. |
| `isra` | [ISRA Masjid](https://www.isramasjid.org/) home page. | HTML. Jumu‘ah only. Daily times are WhatsApp only. | Only Fajr and Isha are held daily; the site shows no time for them and sends visitors to its WhatsApp group. |
| `al-salaam-dunedin` | [Al-Salam Mosque](https://www.dunedinmasjid.org/) home page. | HTML. Jumu‘ah only. Ahead: none. | The five daily values are adhan times calculated in the browser, not iqama. |
| `al-sunnah-st-pete` | [Islamic Society of St. Petersburg](https://isspmosque.com/) now links to its [Mawaqit page](https://mawaqit.net/en/m/islamic-society-of-saint-petersburg-saint-petersburg). | Mawaqit JSON in the page. Iqama and Jumu‘ah. Ahead: a 12-month calendar with no year. | Fajr, Maghrib and Isha are minutes after adhan; Dhuhr and Asr are clock times. The iqama calendar changes on the 2026 clock-change dates, so it was set for 2026. Confirm with the masjid before first use. |
| `brandon` | [Brandon Masjid](https://www.brandonmasjid.org/). | HTML. Ahead: none. | **Stale:** the undated iqama list still looks older than the 1 November clock change, and a second “Azan Time” list gives a different Friday time. Do not use. |

## Reading future dates

A future value is a plan, not a confirmation. Check the source again before the date, and above all at
US clock changes, Ramadan and the new year. No Ramadan 2027 timetable was found on
2026-12-13; the [JSMC](https://www.jsmctampa.org/ramadan) and [Brandon](https://www.brandonmasjid.org/ramadanrules)
Ramadan pages still showed 1447 (2026).

### Masjidal and Athan+ (`al-qassam`, `issb`)

- Widget on the masjid's own site (`ictampa.org`, `issb.net`): open the page in a browser and read the rendered
  widget, which includes the Maghrib iqama. It loads seven days from `api.masjidal.com/timings` with a key that
  belongs to that site's widget, so do not call that address directly or copy the key here. The older open
  address, `masjidal.com/api/v1/time/range`, answered "Not found" for both masjids on 2027-01-01.
- Use `theme=2` to read iqama in the day rows; themes 1 and 4 list only adhan there. `check-drift.mjs` always asks for
  theme 2, whichever one the record cites.
- HTML for any month: add `&date=YYYY-MM-01` to the calendar URL, for example
  [January 2027](https://timing.athanplus.com/masjid/widgets/monthly?theme=2&masjid_id=0aAegzKj&date=2027-01-01).
  The page’s own link, `&action=next&date=YYYY-MM-01`, returns the month after that date. The table has no
  Maghrib iqama, and one Jumu‘ah list for the whole month.
- Both answer for dates years ahead, including 29 February 2028, but **repeat the last iqama entered**. In
  June 2027 that puts Isha before sunset. Trust dates only up to the last change; treat a flat run after it,
  or any time that does not move at a clock change, as not yet published.

### The Masjid App (`daarusalam`, `istaba`, `wesley-chapel`)

- Page: `https://themasjidapp.org/<id>/prayers`. In the `__NEXT_DATA__` JSON, read
  `props.pageProps.masjid.iqamas`, keyed by day of year, 1–365.
- A day may list only some prayers. The app looks back, prayer by prayer, for the latest value, and
  wraps from 1 January into December. `check-drift.mjs` does not wrap, so it can report missing values in
  early January.
- Keys use a 365-day year. In a leap year the app subtracts 1 from every day after day 59, so 28 and
  29 February share key 59 and 1 March stays 60. The checker uses this mapping.
- **The keys carry no year.** On 2026-12-13 the spring clock change sat at day 67 (8 March), the 2026 date;
  in 2027 it is day 73 (14 March). So keys after 31 December can be last year’s times. Use this feed only
  to 31 December, then read it again in January. `iqamasLastUpdatedAt` does not show which days changed.
- Jumu‘ah is in `masjid.events` where `isJuma` is true: `timeDesc` is the start and `desc` holds the iqama. It
  has no dates, so it describes the current schedule only.

### Other sources

- `ispc`: search the [home page](https://www.ispcfl.org/) HTML for `"YYYY-MM-DD":{Fajr:{adhan:…,iqama:…}`. On
  2026-12-13 it held every day from 1 November to 31 December 2026. The year is in the key, so this is the safest
  future source here. Look for the next block near the end of the last month. On 2027-01-01 it still ended on
  31 December. `check-drift.mjs` reads this page and reports changed days, or the date it ends.
- `al-sunnah-st-pete`: in the [Mawaqit page](https://mawaqit.net/en/m/islamic-society-of-saint-petersburg-saint-petersburg),
  read `confData.iqamaCalendar[month - 1][day]`, in the order Fajr, Dhuhr, Asr, Maghrib, Isha. `+N` means
  minutes after the adhan in `confData.calendar`. Jumu‘ah is `jumua`, `jumua2` and `jumua3`. There is no year: on
  2026-12-13 its spring change was on 8 March, the 2026 date, so do not reuse it for 2027 unchecked.
- `jsmc`: open the [schedule page](https://www.jsmctampa.org/prayer-schedule), take the image URL from it and read
  the image. The HTTP `Last-Modified` header shows when it was uploaded.

## Drift check

Run `node scripts/check-drift.mjs [YYYY-MM-DD]` from the app. It reads Athan+ for the selected day and checks The Masjid App even when the directory's times have expired. It writes nothing. Exit 1 means review a difference, hold or unreadable source.

The checker reads one public page per mapped masjid in `scripts/masjid-app.mjs`. It also recognizes numeric prayer URLs cited in records. When checking official websites, follow new widget links and verify the publisher, address and campus before using a schedule. Report new mappings for review separately from data updates.

- Compare current Friday starts or iqamas according to the record's label. Confirm the label on the official site.
- Review changed or uncovered iqama periods through the earliest of 62 days ahead, the day before a clock change and 31 December. Missing days stop the scan. Preserve sunset wording and check it separately.
- Treat HOLD values as leads only. Confirm the year, dates and values independently before updating any record. Never publish times for a coming-soon location.

### Finding new schedules

The same command checks a small set of public profiles around Tampa Bay and deduplicates their nearby listings by numeric ID. A CANDIDATE means the listing has iqama data. Verify the link from the masjid's website, current location and times before adding a mapping. Nearby results are limited, so keep checking official sites too. If the widget shows an old date, the checker can compare a current profile with the same ID and reports the alternate URL.

On 18 December 2026, additional listings including Abu Bakr, Al-Qassam, Brandon, Gunn Highway, TMC, Dunedin and Masjid Umar had no published iqamas. The Pinellas County listing had an older address. Keep existing official sources until new schedules can be confirmed.
