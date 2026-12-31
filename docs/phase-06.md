# Phase 06 — vocabulary, grammar and spaced repetition (v6.0, versionCode 20)

Released: https://github.com/abdelmoneimbelal/meshmesh/releases/download/v6.0/meshmesh-6.0.apk

## Scheduler: SM-2

`src/store/srs.ts`. Ratings map to SM-2 quality (again 0, hard 3, good 4, easy 5).

- Successful review: interval 1 day, then 6, then previous interval x ease.
- Ease: `EF' = EF + 0.1 - (5-q)(0.08 + (5-q)0.02)`, floored at 1.3. Good leaves it unchanged.
- Again: repetitions 0, word returns tomorrow, ease unchanged, lapses + 1.
- Missed days: next date always counted from the review day; a word more than twice its interval overdue has its interval halved before the step and is recorded as `recovered`.
- Per item: ease, interval, reps, lapses, lastReview, nextReview, status, saved, known, difficult, correct, wrong, lastRating. Dates are local `YYYY-MM-DD` keys.
- The 5.2 box queue is migrated (box -> interval and reps) so existing schedules survive.

## Screens

- `src/screens/Vocabulary.tsx` — library with search (word, meaning, example, category, level), CEFR and category filters, word detail, pronunciation, saved/known/difficult.
- `src/screens/Grammar.tsx` — 29 topics by level with practised counts, explanation, examples, common mistakes, and the topic's own exercises via `src/ds/exercise.tsx` (choice, fill, order, reading, correction).
- `src/screens/Review.tsx` — daily review: due today, upcoming, completed today, difficult; a new learner's first session seeds from their level.
- `src/store/vocab.ts` — pure search and filter helpers with Arabic normalisation.
- `src/store/grammar.ts` — per-topic practice progress.

## Tests

102 node tests (13 SRS, 10 vocabulary, the rest from earlier phases). Browser suite covers the review sections, the word library search and filters, and the grammar library list.

## Limitations

Device-local only (no account, sync or backup); whole-day intervals with no sub-day learning steps; known marks jump 60 days; grammar progress is per finished run, not per exercise; the runner covers five exercise kinds; substring search with no fuzzy or transliteration matching; no notifications; ease not user-tunable.
