# Data model

Everything is stored under the `meshmesh:` prefix in the WebView's
`localStorage`. Each key has a schema number and a validator; a value that fails
its validator is copied to `<key>.broken.<timestamp>` and the app carries on with
an empty state rather than crashing.

| Key | Holds | Written when |
| --- | --- | --- |
| `meshmesh:profile.v1` | the profile: name, avatar, language, purposes, skills, level, goals, accessibility flags | onboarding, profile edits, adopting a placement level |
| `meshmesh:onboarding.draft.v1` | an unfinished onboarding | as the learner types |
| `meshmesh:lang.v1`, `meshmesh:theme.v1` | interface language and theme | settings |
| `meshmesh:srs.v1` | one row per reviewed word: ease, interval, reps, lapses, last review, next review, correct and wrong counts | every review rating |
| `meshmesh:review.v1` | the older review cards, migrated into the SRS on load | legacy only |
| `meshmesh:grammar.v1` | per topic: correct, total, attempts, last date | grammar practice finished |
| `meshmesh:practice.v1` | reading attempts with answers and score, writing attempts with text and passed checks, drafts | checking a passage or an exercise |
| `meshmesh:attempts.v1` | placement attempts with answers, per-skill results and dates | finishing the placement test |
| `meshmesh:attempts.progress.v1` | a placement test in progress | each answered question |
| `meshmesh:tutor.v1` | conversation sessions and their turns | each turn |
| `meshmesh:rewards.v1` | XP, the awarded keys, per-day counters, streak, achievements, today's challenges | every award |
| `meshmesh:lessons.v1` | lesson id to the local date it was finished | the last exercise of a lesson is answered |
| `meshmesh:time.v1` | seconds per local day | the learning clock |
| `meshmesh:speaking.v1` | speaking practice attempts, with no score | marking a practice |

## Rules

- Dates are local calendar keys (`YYYY-MM-DD`) from `dateKey`, never instants, so
  a timezone or DST change cannot invent or destroy a day.
- Lists are capped where they could grow without bound (practice 200 rows,
  speaking 500 rows, conversation history per scenario).
- Duplicate awards are impossible: an activity key is written when it first pays
  and refused afterwards.
- Nothing here is shared, uploaded or backed up unless the learner exports it.

## Audio assets

Audio is AAC in `.m4a`, mono, 24 kHz, 40 kbps, in `android/assets/www/audio`.
The WAV sources live in `audio-src/audio` and are not packaged; the build reads
only the packaged `.m4a` files, so an id whose file is missing fails the build.
