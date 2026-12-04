# Decide which leftover masjid-directory branches to bring over

Status: needs-triage
Type: task

When the masjid directory moved into `apps/masjids` (2026-12-02), the old repo
(github.com/Today20092/tampa-bay-masjids, now archived and read-only) still had branches that never
merged. They are kept there. Most were agent experiments from 2026-11-29 that nobody followed up.
Nothing on this list is needed for the live site.

To bring one over: look at it with `git diff main...<branch>` in a clone of the old repo, then
redo the change in `apps/masjids` on a new branch. Old paths drop the `apps/masjids/` prefix.

## Worth a look

| Branch                           | What it does                                                                                                                       |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `feat/eid-ramadan-prayer-times`  | Lists Eid prayers and Ramadan nights that hide themselves once past. Ramadan 2027 starts around 8 February, so this matters first. |
| `feat/masjid-pages-and-sitemap`  | A static page per masjid, plus a sitemap. Helps search engines.                                                                    |
| `feat/prayer-time-change-notice` | Shows a dated prayer-time change a week before it happens.                                                                         |
| `feat/prayer-time-drift-check`   | A script that compares each record with the masjid's timetable feed.                                                               |
| `feat/print-times-table`         | A print layout for the times table.                                                                                                |
| `t3/c0ce7848`                    | An optional short note per masjid.                                                                                                 |

## Probably drop

| Branch                                                                                                                                                  | Why                                                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `feat/save-to-phone`                                                                                                                                    | Replaced by the share button already on `main`.                                                                                                                                                                                         |
| `refactor/shared-masjid-header`, `refactor/directory-focus-announcements`, `pr/step-2`, `pr/step-3`, `docs/research-daimun-prayer-times`, `t3/dfc62c13` | Code tidy-ups, partly merged already (PR #66). The rest touches the look; fold into `.scratch/masjids-look/` instead. `docs/research-daimun-prayer-times` also has "warm neutrals and one green accent", a colour idea for that ticket. |

## Already done (no action)

- Data branches (`data/verify-november-jumuah`, `codex/verify-friday-times`, `al-qassam-dec-07`,
  `al-qassam-dec-14`): the same times are on `main`.
- `feat/ourjamaah-subdomain`: merged as PR #77.
- `docs/community-plan`: brought over into `apps/masjids/docs/` (plan, ADRs, research) and the CC0
  data licence. Its app-store licence exception was left out because it names a person; decide
  whether Our Jamaah wants that exception before publishing an app.
- `docs/preview-tailscale-url` (old PR #76): covered by the owner's global agent instructions.
