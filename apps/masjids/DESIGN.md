---
name: Tampa Bay Masjids
description: A phone-first masjid timetable that shows only confirmed times
colors:
  background: "#fbfaf9"
  foreground: "#23211e"
  card: "#ffffff"
  card-foreground: "#23211e"
  popover: "#ffffff"
  popover-foreground: "#23211e"
  primary: "#176248"
  primary-foreground: "#ffffff"
  secondary: "#f3f1ee"
  secondary-foreground: "#23211e"
  muted: "#f3f1ee"
  muted-foreground: "#55504a"
  accent: "#e6f0eb"
  accent-foreground: "#23211e"
  subtle-foreground: "#6b665f"
  destructive: "#a52a1a"
  destructive-foreground: "#a52a1a"
  border: "#e8e5e0"
  input: "#8c867d"
  ring: "#176248"
  success: "#176248"
  success-foreground: "#176248"
  info: "#1f4f8f"
  info-foreground: "#1f4f8f"
  warning: "#8f3a14"
  warning-foreground: "#8f3a14"
  sky: "#143c33"
  sky-foreground: "#ffffff"
  sky-sun: "#ffd88d"
  sky-muted: "#cfe0da"
  sky-night: "#0c1714"
  night-line: "#aebdf0"
  night-past: "#dbe3ff"
  night-third: "#d9c4ff"
  moon: "#f3ecd2"
  dusk: "#ff9a5c"
  brand: "#143c33"
  brand-foreground: "#fbfaf9"
  brand-action: "#ffffff"
  brand-action-foreground: "#143c33"
  logo-tile: "transparent"
  facebook: "#0866ff"
  facebook-foreground: "#ffffff"
  sun-core: "#ffdf87"
  sun-ring: "#ffbb5d"
  sun-ray: "#e89140"
typography:
  title:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 600
  masjid-name:
    fontFamily: "Source Serif 4 Variable, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 700
  body:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "0.875rem"
    lineHeight: 1.35
  label:
    fontFamily: "Source Sans 3 Variable, system-ui, sans-serif"
    fontSize: "0.8125rem"
    lineHeight: 1.35
  arabic-name:
    fontFamily: "Noto Naskh Arabic, serif"
    fontSize: "1.0625rem"
    lineHeight: 1.6
rounded:
  md: "8px"
  lg: "10px"
  xl: "14px"
spacing:
  xs: "4px"
  sm: "6px"
  md: "10px"
  lg: "16px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    height: "44px"
  button-outline:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    height: "44px"
  time-next:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
  card-pinned:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.xl}"
    padding: "16px 12px"
---

# Design System: Tampa Bay Masjids

The directory palette and controls are defined in `src/styles/global.css` and the components.

## Overview

**Creative North Star: "The masjid notice board" (inferred)**

A phone-first timetable with a wider comparison layout on desktop. Warm neutrals carry the page; one green accent marks the next time, the selected item, links and actions; a warning colour marks anything the visitor should verify. Everything else is
quiet so every masjid and five times can be compared at a glance. The site follows the phone's light or dark setting unless the visitor picks Light or Dark in the footer.

**Key Characteristics:**

- A shared content width of up to 64rem.
- A table for comparison, with pinned masjids separated by a rule.
- State is shown by fill and weight as well as colour.
- Depth is limited to three levels: lifted surfaces, raised buttons, and everything else flat.

## Brand assets

- **Mark: the doorway of light** ([logo-mark.svg](public/logo-mark.svg)): three stepped pointed arches in deep gold, lamp gold and warm cream, two doors fully open inward and light spilling out. The doors’ lower edges and the floor light follow one perspective. Keep clear space around it and pair it with the full name “Tampa Bay Masjids” where space allows.
- **Small sizes** ([favicon.svg](public/favicon.svg)): one gold arch, the cream opening and wider doors, with no steps or floor light.
- **App icons:** render [app-icon.svg](docs/app-icon.svg) to `apple-touch-icon.png` (180px), `icon-192.png` and `icon-512.png` in `public/`. It is full bleed and keeps the art inside the maskable safe circle.
- **Mark colors** belong to the artwork only: `#174c40` tile, `#b48f3e`, `#e8c766`, `#fff6d6`, `#0f342b` door and an `#e9d184` beam that fades out. They do not change in dark mode and are not interface tokens.
- **Lockups:** mark beside the name in the header; mark centered above the name on the share card. The name is Source Serif 4 semibold. Do not stack “Tampa Bay” over “Masjids”.
- Use “Iqama, Jumu‘ah, and directions” when a short description helps identify the directory, but not in the site header.
- **Star lattice** ([lattice.svg](public/lattice.svg)): a faint eight-point star pattern, strongest at the edges and gone behind the middle. Only on the share card, never behind prayer times. It relates this site to its sister site, which keeps its own colors and mark; no personal name or photo is part of this brand.
- The [share card source](docs/social-preview.svg) shows what the directory offers: the mark, a serif headline, masjid logos, the five prayer names, then Jumu‘ah and directions. Show no times, because link previews outlive them. Keep the top-right corner clear for Facebook's info button, and keep text large enough to read on a phone.
- The logos and both fonts are embedded in the SVG as base64. Update the card when a listed logo changes; logo copies come from [the masjid logos](public/masjid-logos/).
- Edit the SVG and screenshot it at 1200 × 630, 1× scale, in headless Edge or Chrome as [the share PNG](public/social-preview.png). The shared page head uses that PNG for Open Graph and X cards; raise its `?v=` number there whenever the PNG changes.

## Colors

Warm neutrals and one green accent, taken from the logo, in both themes.
[global.css](src/styles/global.css) writes each raw colour once as a named primitive (`--stone-*`
for light neutrals, `--charcoal-*` for dark, `--green-*` and so on) and points the semantic tokens
at them with `var()`. Primitives are not Tailwind utilities: components use the semantic tokens only.

### The four rules

| Colour | What it tells the visitor |
| --- | --- |
| Neutrals | Page, cards, text and lines: most of the screen |
| One accent (`primary`) | The next prayer, the selected item, links and the main action |
| Status | Success, information, warning or error only |
| Sun | Sun chart and pinned prayer highlights |

Colour that tells the visitor nothing is neutral. The site name, Arabic names and the quiet row
icons (Directions, Pin) are not green.

### Neutrals

- **Three surfaces:** page (`background`), card (`card`, `popover`) and inset (`muted`: time tiles
  and table heads). An opened row sits on `background` inside its card.
- **Three text strengths:** main (`foreground`), secondary (`muted-foreground`) and faded
  (`subtle-foreground`, for passed times). All three reach 4.5:1 on all three surfaces.
- **Lines:** `border` is the soft outline of surfaces, rows and outline buttons; `input` is the 3:1
  line around text fields and selects.

### Accent

- **Green** (`primary`): the next time, filled buttons, text links, selected tabs (Daily and
  Jumu‘ah alike), map markers and the next-prayer line.
- **Tint** (`accent`): the highlighted option and selected text.
- **Focus** (`ring`): 3px outline, 2px offset. On the brand and sun fills the outline uses their
  own text colours.

### Brand and sun

- **Brand fill** (`brand`, `brand-foreground`): the community footer box. Its Join button uses
  `brand-action`.
- **Facebook** (`facebook`, `facebook-foreground`): Facebook's logo only.
- **Logo tile** (`logo-tile`): a small tile behind each masjid logo. Transparent in light mode;
  white in dark mode so dark lettering stays readable. Dark mode also dims logos to 84% brightness.
- **Sky** (`sky`, `sky-foreground`, `sky-muted`, `sky-sun`) supports the pinned prayer card and the solar panel. The night, moon, dusk and ray tokens belong to the chart.
- **Map** follows the same saved or system preference. OpenFreeMap supplies Positron for light mode and Dark for dark mode. Markers use the primary and card tokens with a two-tone focus outline.

### Status

"Check with the masjid" and "Checked Nov 15" markers are warnings (`warning-foreground`). The
What's new labels use `success`, `info` and `warning`, and each has its word, so colour is never
the only cue.

**Status contract** (`success`, `info`, `warning`, `destructive`, the same convention as shadcn/ui and Cnippet UI):
- `x` is the solid status colour. Use it for a fill, a strip or an icon. It also appears faintly as a background, as `bg-x/8`, and as a border, as `border-x/32`.
- `x-foreground` is the text colour. Use it on the faint tint or directly on `background` or `card`. Never draw `x-foreground` on a solid `x` fill, because the two are the same colour.
- Use the `Badge` and `Alert` status variants rather than repeating tint classes. `src/lib/colors.test.ts` checks every foreground at 4%, 8% and 16% over `background` and `card`, in both themes, at 4.5:1.

### Dark theme

Set in the `@variant dark` block of [global.css](src/styles/global.css). Sun, night and sky text
tokens keep their light values.

| Token | Light | Dark |
| --- | --- | --- |
| `background` | `#fbfaf9` | `#111110` |
| `card` | `#ffffff` | `#191918` |
| `popover` | `#ffffff` | `#20201e` |
| `muted` / `secondary` | `#f3f1ee` / `#f3f1ee` | `#242422` / `#242422` |
| `border` | `#e8e5e0` | `#2c2c29` |
| `input` | `#8c867d` | `#6f6e68` |
| `foreground` | `#23211e` | `#eeeeec` |
| `muted-foreground` | `#55504a` | `#b4b3ad` |
| `subtle-foreground` | `#6b665f` | `#94938d` |
| `primary` | `#176248` | `#55c79d` |
| `primary-foreground` | `#ffffff` | `#06150f` |
| `accent` | `#e6f0eb` | `#17332b` |
| `ring` | `#176248` | `#55c79d` |
| `success` | `#176248` | `#8fd9b0` |
| `info` | `#1f4f8f` | `#9cc2ff` |
| `warning` | `#8f3a14` | `#ff9f80` |
| `destructive` | `#a52a1a` | `#ff9a8a` |
| `brand` / `brand-foreground` | `#143c33` / `#fbfaf9` | `#152621` / `#eeeeec` |
| `brand-action` / `brand-action-foreground` | `#ffffff` / `#143c33` | `#55c79d` / `#06150f` |
| `sky` | `#143c33` | `#152621` |

Rules for dark mode: feature code uses tokens only, never `dark:` classes or `.dark` selectors; add a dark value to every token that the dark block changes; keep every pair in `src/lib/colors.test.ts` passing in both themes.

### Named Rules

**The Next Time Rule.** Among times, only the next one gets a solid `primary` fill, flat, with no shadow. On a masjid page the fill covers the next time’s whole row. The other solid `primary` fills are raised buttons that name an action, such as the pinned card's Directions.

## Typography

**Headings** (`h1` to `h3`, including the site name and pinned masjid names): Source Serif 4, with Georgia as fallback. **Everything else:** Source Sans 3, with the system UI font as fallback. Arabic names use Noto Naskh Arabic, with a serif fallback. All fonts are self-hosted. `body` sets `font-size-adjust: 0.52` because both Source faces look small at their nominal size.

### Hierarchy

- **Title** (Source Serif 4 semibold, 1rem below 22.5rem, 1.125rem on phones and 1.5rem from 40rem): site name.
- **Masjid name** (700, 1.125rem): pinned card heading and Arabic name.
- **Body** (400, 0.875rem): general text; the search field is 1rem.
- **Label** (0.8125rem): table, tiles, sources. This is the smallest size on the site.

Times use tabular numerals. Passed times drop to regular weight.

## Layout

Header, directory and footer share a fluid 64rem shell. The schedule selector applies to pinned
masjids and the directory. Pinned masjids use two columns from 48rem. The directory switches to
a labeled list below 42rem of available width. Daily time tiles wrap with `auto-fit` from 3.15rem;
from 16rem of their own width (18rem when pinned), tiles stay in one line with Maghrib 1.7 times
(pinned: twice) as wide, so sunset wording does not wrap;
Jumu‘ah times use tiles at a fixed 4rem. Say once per masjid's set whether they are khutbah
starts, service starts or iqama: in the label beside a card's or opened row's tiles ("Jumu‘ah
khutbah"), or in one muted caption under the table's. Say nothing when the source does not. Never
label each tile. An opened row or card reads Jumu‘ah, name and address, the masjid's own links and Share,
then a source footnote with "Report a wrong time", which appears only beside shown times.
Mobile rows show the masjid and area beside the logo, with the time and service type aligned on the right. Directions stays visible. Expand the row for the countdown, Pin, notes, timetable and sources. Friday listings with no remaining service are grouped under Earlier today outside search. Time order is the default. Nearest uses the masjid location. Unconfirmed times have a separate disclosure. Pinned cards use the sky surface with an illustrated arch that rotates each Monday in Tampa (Skyway, courtyard, marina, lanterns). Ramadan, both Eids and the first nine days of Dhul Hijjah have seasonal scenes. Use the masjid’s dates first and the Umm al-Qura calendar for decorative fallback only. The sky reflects the upcoming prayer, with a midday sky for Jumu‘ah. Cards include the masjid logo, a labeled Directions link and an expandable full schedule.

The directory is three screens, one question each: **Now** (`/now/`: what is next and how long), **Pinned** (`/pinned/`: my masjids' day) and **Find** (`/`: every masjid, search and the map). A tab bar links them: fixed to the bottom of a phone, with the icon above the label, and a row under the header from 40rem. The current screen is marked by a `primary` line, heavier text and `aria-current`, never colour alone. The first page of a visit to `/` opens on Pinned once a masjid is pinned; "Open on" in the footer (Auto, Now, Pinned, Find) overrides that, and a link that names a search, a view or a masjid is never redirected. Where the browser supports it, moving between screens crossfades and the tab bar holds still; reduced motion gets a plain page load. Find lists every masjid, pinned or not, and has no sun panel, so the list starts higher. Unpinning on Pinned removes the card and offers Undo in its place.

The sun panel is the Now screen, opened, and sits closed above the cards on Pinned. Today's five calculated starts are always in view under its headline, the one that began last marked with a `sky-sun` line and heavier text; earlier ones are quieter. Its compact arc shows day or night progress above the Skyway or seasonal artwork. The line above the countdown names the place the starts are for: muted text with the town in `sky-foreground` semibold, never gold, so the countdown stays loudest. It wraps rather than cutting the name. It opens to show the solar chart, location control and calculated times. A pinned card shows the day's confirmed times as tiles under its header without opening. From Maghrib until Fajr the panel shows the night: the chart is the sun's depth below the horizon mirrored into an arc, with Isha, the last third, Fajr and sunrise marked, the night's length inside it, and a moon that marks the time, drawn at tonight's real phase (not the moon's position in the sky): the lit part over a faint dark side and an outline, so a new moon still shows. The same moon is the small icon beside the panel's label at night. The list then shows the night's times, including Islamic midnight. The day curve folds into the horizon and the night curve springs out of it as the sun dims into tonight's moon; the flip plays only when Maghrib arrives on an open page (or on returning to it), and Fajr reverses it. A fresh load opens straight in day or night, and the sun or moon eases along that arc from its start to now. Reduced motion places it without gliding and only crossfades the flip. Where the night cannot be calculated the day chart stays. From three days before a fast tied to the moon (the white days, Ashura, the Day of Arafah) until its last day is fasted, the closed panel adds one line (“White days start Thursday”, “Today is a white day”, “Ashura is expected Tuesday”) over the fast days set out like the five prayer starts: today underlined in the sun colour, days already fasted quiet. Only the nearest fast shows. The open panel ends with the Hijri date and the month as one moon per day, each fast's days drawn larger under its name and today underlined, then the dates in words and the calendar's name. The header is a slim one-row bar on the card fill with a single line below, not sticky: the doorway mark and the name in Source Serif 4 semibold on the left, linking home, and an outline button to the Facebook group on the right, led by Facebook's own logo (`facebook` blue with a `facebook-foreground` f, the same in both themes and on the footer button) ("Join" below 30rem, "Join our Facebook group" above, and the full phrase to screen readers at every width). It is 64px tall on phones and 72px from 40rem; with enlarged text the button wraps below the name. The footer opens with the community call to action in a lifted brand-fill box (navy with a paper button in light, ink blue with a gold button in dark). Below it a full-width band on the card fill, with a line above, holds the mark, name and description beside two headed link columns, Directory and Contact (stacked on phones), then the location and AI notes and, last on the page, the Open on and Theme switches.

A masjid's own page (`/masjids/<id>/`) is one answer, then the whole day. Its full-width sky holds the name, Pin and Share, and the next time at display size, above a masjid by the water; the sun or tonight's moon sits at its real place on the same curve the Now screen draws. `data-sky` picks the light from the calculated starts (night, dawn, day, gold from Asr, dusk from Maghrib): `green-970` text on every daylight sky, white at night, and the plain sky green until the browser knows the time. The scene is the same drawing for every masjid and is hidden in high contrast mode. Directions sits on the water. Below, the day board is a table like the clock in a masjid lobby: prayer, calculated start, confirmed iqama, with the next row filled in `primary`. Jumu‘ah is its own row, first on Fridays and last on other days. Where no iqama is confirmed the starts stay and each iqama cell reads “Check”, explained in the line below. From 48rem the address, links and sources sit beside the board.

What's new is a narrow single column: a timeline with no cards, one entry per day, newest first and marked with a solid `primary` dot, each change led by its label.

## Elevation & Depth

Three levels, set as tokens in [global.css](src/styles/global.css) with their own light and dark values. Components use the utilities, never raw shadows or `dark:` classes.

| Level | Utility | Used by |
| --- | --- | --- |
| Soft lift | `shadow-lift` | Pinned card, sun panel, masjid list and table, map popup, footer community box, no-JavaScript cards |
| Button lift | `shadow-button` (filled), `shadow-button-outline` (outline), `shadow-brand-action` (footer Join) | Pressable filled and outline buttons: pinned Directions, narrow-row Directions, WhatsApp, Map, Nearest, Share this page, header and footer Join |
| Flat | none | Time tiles, next-time pill, tabs, table row actions, quiet actions |

A raised button sinks 1px and takes `shadow-pressed` while pressed; a switched-on Nearest stays sunk. Keyboard focus keeps the lift and adds the outline. Surfaces keep a border, so they still separate in high contrast mode, where shadows disappear.

## Shapes

10px controls, 14px cards, 8px time tiles. The Daily / Jumu‘ah selector is underlined tabs, a line under the chosen one, with no box.

## Components

[Cnippet](https://ui.cnippet.dev/) components (shadcn registry, Base UI) live in
`src/components/ui/`; `map.tsx` is separate vendored map code. Add one with
`pnpm exec shadcn add @cnippet/<name>`. They are adjusted here to this document: project tokens and
shadows, the global focus outline, `touch` sizes and the browser's search clear button. Compare
with `--diff` before overwriting one, so those adjustments are not lost.

- **Button** `size="touch"`: at least 44px both ways, label may wrap. Links use `buttonVariants`
  on an `<a>`. Variants: `destructive` (a filled red action), `toggle` (an outline button that stays
  sunk while on, such as Nearest, with a heavier outline in forced colours). A loading spinner takes
  its variant's text colour.
- **Alert** (`success`, `info`, `warning`, `error`): a bordered message with a tint. The map's
  "Map unavailable" notice uses `warning`.
- **Text link**: underlined, `primary`, from `textLinkVariants` in `src/components/ui/text-link.ts`
  (`size="touch"` for a 44px line of its own).
- **ToggleGroup** `variant="underline"` `size="touch"`: tabs with a 2px line under the chosen one.
  When selected, both use `primary`. The footer Theme
  switch (Auto, Light, Dark) uses the same `primary` underline. Auto saves nothing.
- **InputGroup** `size="lg"`: search, with its icon inside the field, 52px tall with 16px text. The
  directory's search and the style guide's sample both use it. Close search stays a separate
  button, which wraps below with enlarged text.
- **Select**: the map's masjid picker, `size="touch"`, with 44px options.
- **Card**: pinned card, sun panel, narrow masjid list, map popup and footer community box.
- **Timeline**: the days on What's new. Its dots and line are decoration and hidden from screen readers.
- **Badge**: Jumu‘ah time tiles (`time`), the table's next-time pill (`pill`) and What's new labels
  (`pill`, variants `success`, `info`, `warning`, `secondary`). Flat. Status tints are 8% of the
  colour in light and 16% in dark.
- **Spinner**: inside Nearest and Use my location while they work.
- **Skeleton**: the box behind "Loading map…".
- **Collapsible**: pinned masjid and narrow-list row whose arrow and name open details in place,
  and the sun panel. The height eases open on one ease-out curve (`--ease-out-expo`) and fades;
  reduced motion keeps only the fade. Opening the sun panel replays the sun's glide to now, and its
  compact arc keeps its room while open so the heading never rewraps. Pinned cards hold their room
  before the first paint and glide when one is pinned or unpinned.
- **Table**: row header is a disclosure button; `containerProps` names the scrolling region.
- **Empty**: no search results and the missing page.

### Action hierarchy

- Use links for destinations, including email and in-page navigation, and buttons for commands
  that change state. Keep the same label for the same action across the directory.
- Match weight to value. The primary next step in a group is filled, a useful next step is
  outlined, and an occasional action is quiet (the ghost variant: icon and label or icon alone, no
  border or lift, `muted-foreground` at regular weight). A link may use any of these while
  retaining link semantics.
- Use underlined text links for supporting sources, jump links, and reporting a wrong time. Keep
  them recognizable before hover, keyboard accessible, and large enough to use on touch screens.
- Keep Directions prominent on pinned cards and quiet in the comparison list, where a filled
  control in every row would compete with the times. Table-row Directions and Pin are
  `muted-foreground` at regular weight, with icons and 44px targets. Upcoming Directions is a quiet 44px icon. Other narrow rows use a
  44px outline button with a `muted-foreground` icon; pinned Directions has a visible label on a light fill.
  Pin is labeled inside upcoming details. Other narrow rows’ Pin and the pinned card’s Unpin are quiet icons of the same size. All keep their names
  for screen readers.
- In an opened row or card, WhatsApp is outlined on its own line; Website, Full page and Share are
  quiet, in one row that wraps when it must.
- Outline buttons use the card fill, the soft `border` line and the outline lift. The no-JavaScript list uses text links for
  its destinations so the fallback remains simple and readable.

## Do's and Don'ts

- Do use the tokens; add a token before adding a colour.
- Do keep every control at 44px and every text at 0.8125rem or larger.
- Do show "Check with the masjid" wherever a confirmed, fresh time is missing.
- Do use `primary` only for the next time, the selected item, links and actions.
- Don't colour a name, heading or quiet icon green just for decoration.
- Don't add a shadow level, or lift anything in the flat row above, without a new design decision.

## Masjid logos

Use the marks published by the organizations below. Keep the visible masjid name beside each mark.
Use the event organizer’s mark for USF Jumu‘ah. A listing without a logo, such as Omar or Abu
Bakr, shows a green mosque icon in a muted tile of the same size. Marks are 32px in upcoming rows, 44px in regular listings, 48px on pinned cards and 64px on individual pages.

| Listing | Source |
| --- | --- |
| Al-Qassam | [Islamic Community of Tampa](https://ictampa.org/) |
| ISTABA | [Islamic Society of Tampa Bay Area](https://istaba.org/) |
| TMC and USF Jumu‘ah | [The Muslim Connection](https://tmcflorida.org/) · [USF schedule organizer](https://tmcflorida.org/jummah-time) |
| Daarusalam | [Islamic Society of New Tampa](https://www.newtampamasjid.org/) |
| IC of Wesley Chapel | [Islamic Community of Wesley Chapel](https://icwc.us/) |
| An-Noor | [Masjid An-Noor](https://www.wesleychapelmasjid.org/) |
| Al-Salaam | [www.dunedinmasjid.org](https://www.dunedinmasjid.org/) |
| Al-Sunnah | [isspmosque.com](https://isspmosque.com/) |
| Brandon Masjid | [www.brandonmasjid.org](https://www.brandonmasjid.org/) |
| ISPC | [www.ispcfl.org](https://www.ispcfl.org/) |
| ISRA | [www.isramasjid.org](https://www.isramasjid.org/) |
| ISSB | [issb.net](https://issb.net/) |
| JSMC | [www.jsmctampa.org](https://www.jsmctampa.org/) |
| Gunn Highway | [www.tampamasjid.org](https://www.tampamasjid.org/) |
