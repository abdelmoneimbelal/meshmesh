# Limitations and what comes next

## Known limitations, shipped as they are

- Audio is WAV and takes 49 MB of a 51 MB apk. The first thing worth doing next
  is re-encoding to a compressed format with a listening pass.
- Learning time starts at version 11.0; earlier days hold no number, by design.
- Listening questions are not stored as scores, so listening has no assessment
  block; speaking is never scored; writing has no placement section.
- The activity chart shows counts per day only. There is no per-skill chart and
  no trend line, deliberately, because a trend needs a claim the data cannot
  support.
- A lesson marked finished stays finished; there is no un-mark.
- Backup is a text the learner keeps, not a file the OS manages. There is no
  share target and no automatic backup.
- Everything ran in headless Chrome and against the packaged apk, not on a
  physical device; keyboard insets and WebView version differences were not
  automated.
- The placement test's per-skill estimates are only as good as the number of
  items in a section; thin sections are shown as thin and never become estimates.

## Deferred improvements

1. Compress the audio, with a listening check.
2. Store listening scores so listening can have an assessment.
3. A per-skill history chart once there is enough data to make one honest.
4. Un-mark a lesson, with the XP rule that goes with it.
5. Device testing on a real phone: keyboard, dark theme, long names.

## What the app will not do

No accounts, no server, no analytics provider, no AI claims, no pronunciation
scoring, no streaks that punish, no invented numbers.
