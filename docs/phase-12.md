# Phase 12: audit, integrity and production readiness

## The audit

Reviewed every phase against the code that ships. What was found and what was
done about it:

| Finding | Where | Action |
| --- | --- | --- |
| The Practice screen still carried a "Kinds of practice — not built yet" card listing words, situations and listening, all of which have shipped | `src/screens/Simple.tsx` | Replaced with an accurate line: everything listed on that screen works and is stored on the device |
| The manifest declared `android.permission.INTERNET` while the bundle makes no network call | `android/AndroidManifest.xml` | Removed. The app can no longer reach the network at OS level |
| Three design-system components were dead code after the dashboard rewrite | `src/ds/ui.tsx` | Removed `Ring`, `Skeleton`, `ErrorNote` |
| Four modules define a `normalise` helper with four different rules | exercise checking, tutor engine, placement questions, vocabulary | Kept deliberately: each normalises for its own comparison (Arabic letter folding, punctuation stripping, apostrophe handling). Documented here rather than merged into one rule that would change checking behaviour |
| A lesson could be "finished" by a tap while its exercises were never run | Learn screen | Fixed in 11.0: the runner covers all eleven exercise kinds and completion fires on the last answer |
| A fraction read "24 / 0" in Arabic because RTL reordered it | dashboard | Fixed: fraction values are one left-to-right run |

## Offline

No network code in the bundle (verified by grep of the shipped `app.js`), no
internet permission, audio bundled, and the whole suite plus every frame produced
from a local file URL. Details in `04-offline-and-failures.md`.

## Data integrity

Every store validates on load and quarantines a corrupt value instead of
crashing. Migrations exist for the legacy review cards. Backup and restore are
proven by tests and by the browser suite, including the four refusal cases.

## Performance

Measured before touching anything: see `06-performance.md`. Startup is 112–131 ms
to DOMContentLoaded and 782–799 ms to an interactive app behind a deliberate
700 ms splash. Nothing in the startup path was changed because nothing there
measured slow. The one real cost is 49 MB of WAV audio, recorded as the first
deferred improvement rather than rewritten at the end of a phase.

## Testing

196 node tests, 190 browser checks, 34 gate-checked frames. All ran on this
build. Details in `08-testing.md`.

## Production configuration

`09-build-and-release.md` lists the three environment items a release machine
must provide (keystore path, keystore credentials, SDK root). Nothing secret is
in the repository.

## Status

All ten documents are in `docs/`. Nothing in the audit is left open that blocks
release; the deferred list in `10-limitations-and-roadmap.md` is deliberate.

## 12.4 — the daily reminder

The reminder is a real local notification, not a settings placeholder.

- `src/store/reminder.ts` holds the state (default 19:30) and the next
  occurrence, computed from calendar components so it lands on the same
  wall-clock time across a DST change and a timezone move.
- `src/store/reminder-native.ts` is the thin bridge to the Android side:
  enable, disable, status, open system notification settings.
- `android/.../Reminder.java` arms an inexact alarm (`setWindow`, 15-minute
  window) so no exact-alarm permission is needed; `ReminderReceiver.java`
  posts the notification and re-arms; `BootReceiver.java` re-arms after a
  reboot, an app update, a clock change and a timezone change.
- `MainActivity` asks for `POST_NOTIFICATIONS` when the toggle is switched on
  and hands the answer back to the screen, and the notification's tap opens
  the app on the practice route.
- The notification text is built from real state only: due words, then the
  streak, then a line with no numbers at all. Nothing is invented.
- The browser cannot post notifications, so the row says so instead of
  pretending: the toggle is inert there and the subtitle explains why.

## 12.5 — the lesson sheet, the chips, and the back button

Four faults, one release. The first three shared a root cause.

- **Nothing scrolled.** `.m-dialog` had no height bound. It was laid out at the
  bottom of a fixed scrim, so a sheet taller than the screen simply grew past
  the top edge: the content above was clipped, the page behind could not be
  reached, and no element in the tree was a scroll container. The sheet is now
  `max-height: 100%` of a scrim that keeps clear of the status bar, its head
  (title and close) is fixed, and `.m-dialog-body` is the one scroller with
  `-webkit-overflow-scrolling: touch` and `overscroll-behavior: contain`.
- **It could not be closed.** There was no close control at all: the only way
  out was a quiet button at the very end of the content, below the fold. The
  sheet now carries a 44px ✕ in its head, a grabber that dismisses on a
  downward drag, tap-outside, and the back button.
- **The tags looked double-bordered.** The chips are `<button class="m-chip">`,
  and `.m-chip` set a background and a radius but never reset the browser's
  default button border. So each chip drew a UA `outset` border over its own
  fill: two edges, one of them dark on the bottom right. `.m-chip` now resets
  `border`, `box-shadow` and `font`, has one filled shape, a 40px tap target
  when it is a button, a brand-soft selected state, and a `.m-chips` row with a
  10px gap. The exercise kind tag also stopped printing the raw English key
  ("match") in an Arabic screen; it says «توصيل».
- **Back exited the app.** The shell's `onBackPressed` only asked the WebView
  whether it could go back, which for a single-page app is almost never. The
  page now owns its history (`src/nav/stack.ts`, `src/sys/back.ts`), the shell
  asks it through `window.__meshBack()`, and the answer decides: a sheet closes
  first, then one screen at a time, and only from home does the shell offer to
  exit, on a second press within two seconds. A screen opened from a
  notification starts as home-then-that-screen, so back lands on home.

Proven on the shipped package, not asserted: the render suite measures the
document and the sheet in a real browser (taller than the screen, scrolls, last
control reachable), checks the chip's computed border and tap target, and drives
`__meshBack()` through sheet, screen, home, exit. `test/sweep.sh` does the same
page measurement on all sixteen screens.
