# ግቢ ጉባኤ ሳምንታዊ ሪፖርት · Design

Clickable UI design for the **Gibi Gubae weekly report** mobile app (Android, Amharic-first).
These are HTML prototypes: they show how every screen looks and behaves before the real app is built.

## How to view

- **Online:** open the Netlify link. The first page is an overview of all screens.
- **On a phone:** open `onboarding.html` and tap through it like a real app:
  onboarding → login → home → weekly report → sections → review → sent.
- **On your computer:** run `python3 -m http.server 8080` in this folder, then open <http://localhost:8080>.

An internet connection is needed (fonts and styles load online).

## Screens

| # | Screen | File |
|---|---|---|
| 0a–0c | Onboarding (welcome, language, notifications) | `onboarding.html?step=0..2` |
| 0d–0g | Login, forgot password, first time: email + 6-digit code, then own password | `login.html`, `?state=forgot`, `?state=activate`, `?state=new` |
| 1 | Home | `home.html` |
| 2 | Reports (history, filters) | `reports.html`, `?state=new` |
| 3 | This week's report (sections list) | `weekly-report.html`, `?state=complete`, `?state=returned` |
| 4–12 | Report sections | `section-*.html` |
| 13 | Review and send | `review.html`, `?offline=1` |
| 14 | Sent | `submitted.html`, `?state=resent` |
| 15 | Notifications | `notifications.html` |
| 16 | Profile (read-only, set by admin) | `profile.html` |
| 17 | Report detail (approved, under review, returned) | `report-detail.html?state=…` |
| 18 | Quarterly report (summary so far, auto-made, sent, under review, returned, approved) | `period-report.html?state=live\|ready\|sent\|review\|returned\|approved` |
| 19 | Yearly report | `period-report.html?type=year&state=…` |

The report sections follow the official weekly report form (Excel):
program and attendance, continuous courses, courses in other languages, weekly training,
Abinet and Ge'ez, hymn study, meeting agenda and decisions, problems and solutions, plus optional extra activities.

## Administration website (unit leader)

Responsive website for the head of a ማስተባበሪያ (desktop, tablet and phone), in `admin/`.
Same colours and components as the mobile app. Open `admin/index.html`.

| # | Page | File |
|---|---|---|
| A0 | Login, forgot password, first-time activation with email + 6-digit code | `admin/login.html` |
| A1 | Dashboard: this week, reports waiting for a decision, missing reports, trend | `admin/index.html` |
| A2 | Review a weekly report: approve, return with comments per section, undo approval (reason required) | `admin/review.html?r=<gibi-gubae>.<week>` |
| A3 | All reports: list (waiting first) with filters, matrix (Gibi Gubae × week), quarterly, yearly | `admin/reports.html`, `?tab=quarter`, `?tab=year` |
| A4 | Review a quarterly or yearly report: original vs sent, reason for each change; approve, return, undo approval | `admin/review-quarter.html`, `?type=year` |
| A5 | Summaries: month / quarter / year, approved reports only, per Gibi Gubae | `admin/summaries.html` |
| A6 | One Gibi Gubae: Astebabari, on-time rate, all reports, attendance | `admin/gibi-gubae.html?g=…` |
| A7 | Gibi Gubaes and Astebabari: add a Gibi Gubae, add / replace / edit an Astebabari (6-digit code), reset, deactivate | `admin/people.html` |
| A8 | Messages to Astebabari | `admin/messages.html` |
| A9 | Notifications | `admin/notifications.html` |
| A10 | My activity (audit trail) | `admin/activity.html` |
| A11 | Profile and settings | `admin/settings.html` |

All admin pages read the same demo data (`admin/data.js`), so numbers and statuses agree everywhere.

Totals for a ማስተባበሪያ are the sum of its Gibi Gubaes' reports (e.g. last week ወ 351 + ሴ 366 = 717). Official totals count approved reports only (394 of the 717).

## Tsefet Bet website (ጽሕፈት ቤት)

For the office team (about 3 people), in `office/`. Same look and shared code as the leader website (`admin/admin.css`, `admin/shell.js`).
Open `office/index.html`.

| # | Page | File |
|---|---|---|
| T0 | Login, first-time activation with email + 6-digit code | `office/login.html` |
| T1 | Dashboard: all 6 units together, needs attention (slow leaders, missing reports), merged chart | `office/index.html` |
| T2 | Compare units for a week / month / quarter / year | `office/units.html` |
| T3 | One unit: merged numbers, leader (remind / call), its Gibi Gubaes | `office/unit.html?u=…` |
| T4 | One Gibi Gubae and its reports | `office/gibi-gubae.html?g=…` |
| T5 | A weekly report, read only | `office/report.html?r=…` |
| T6 | All reports, filters by unit, status, period | `office/reports.html` |
| T7 | Summaries (month / quarter / year), export PDF / Excel | `office/summaries.html`, `office/export.html` |
| T8 | Structure: units and leaders; Gibi Gubaes (add, edit, move, close) and Astebabari | `office/structure.html` |
| T9 | Messages to leaders | `office/messages.html` |
| T10 | Decisions log | `office/activity.html` |
| T11 | Notifications | `office/notifications.html` |
| T12 | Team and settings | `office/settings.html` |

Rules for Tsefet Bet:
- **Read only for reports.** Tsefet Bet never approves or returns; it sees unapproved reports marked "not final". Official totals = approved only.
- **Everything is automatic.** Leaders send nothing to Tsefet Bet; unit and office summaries (weekly, monthly, quarterly, yearly) are calculated from the approved reports of each unit's Gibi Gubaes.
- **Merged first.** The dashboard shows all units together; details open only when chosen (unit → Gibi Gubae → report).
- **Reminders and messages go to leaders only.** Every send asks for confirmation.
- **Team of 3, two-person rule.** Adding or removing a Tsefet Bet member needs one member to ask and a second member to approve.
  The removed person is signed out everywhere and gets an email. Anyone can sign out their own devices. The system administrator helps if only one member is left.

## Main rules

- **Leader accounts:** Tsefet Bet adds the leader (name, email, phone, ማስተባበሪያ). The system emails a 6-digit activation
  code (valid 7 days, one use). On the web login the leader chooses "የመጀመሪያ ጊዜዎ ነው?", enters email + code, sets their own password,
  and then signs in once with email + the new password (no automatic sign-in).
- **Astebabari accounts:** the unit leader (or ጽ/ቤት) adds the Astebabari. The system emails the same kind of 6-digit
  activation code as for leaders (valid 7 days, one use). In the app: "የመጀመሪያ ጊዜዎ ነው?" → email + code → own password → sign in again with it.
- **Offline:** the report can be filled in without internet (saved on the phone). Sending needs internet.
- **Workflow:** Draft → Sent → Under review → Approved, or Returned → Resent. The report can be sent any time
  during the week (not blocked before Friday); the only limit is the deadline: Monday night after the week.
- **Editing rule (weekly and quarterly):** until a report is **approved**, the Astebabari can edit it and send it again.
  Once **approved** it is final. To correct it, they ask their leader in person to undo the approval, then edit and resend.
- **Quarterly and yearly reports:** on the first day after each quarter (ታኅሣሥ 1, መጋቢት 1, ሰኔ 1, መስከረም 1)
  the app adds up that quarter's weekly reports into a summary. The **original (auto) version is locked and always kept**.
  The Astebabari edits a copy ("my version"): fix numbers (the original value stays visible), add notes,
  achievements and next quarter's plan, then sends it. The yearly report is made the same way from the 4 approved quarterly reports.
- **Empty sections:** if an activity did not happen that week, the user switches on "በዚህ ሳምንት አልነበረም".

## Design system

| Token | Value | Use |
|---|---|---|
| Primary | `#1D3A6B` | buttons, titles, active states |
| Primary tint | `#E8EEF8` | soft backgrounds, icons |
| Gold | `#C9962B` | small accents only (dots, badges) |
| Background | `#F6F8FB` | page |
| Border | `#E3E8EF` | cards, inputs |
| Green | — | only for "ጸድቋል" (approved) |
| Amber | — | returned, teacher absent |

- Font: Noto Sans Ethiopic. Icons: Material Symbols.
- Glassy cards, one main button per screen, bottom navigation with a wave notch.
- Text size (small / medium / large) can be changed in Profile.

## Files

- `assets/app.css`: colours, spacing and all shared components
- `assets/form.js`: shared form parts (date and time pickers, attendance, batch, teacher, repeatable cards)
- `assets/section.js`: saved / offline state and the "nothing this week" switch
- `assets/nav.js`: bottom navigation
- `assets/prefs.js`: text size setting

## Related repositories (planned)

`mobile-app` (Flutter) · `admin-web` · `backend`
