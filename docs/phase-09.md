# Phase 09 — reading and writing (v9.0, versionCode 23)

Released: https://github.com/abdelmoneimbelal/meshmesh/releases/download/v9.0/meshmesh-9.0.apk

## Reading

- `src/content/readings.ts` — eight original passages (A1 daily life, A2 education, A2 travel, B1 technology, B1 business, B2 culture, B2 science, C1 professional communication), each with level, topic, minutes, objectives, English-only paragraphs, three glosses and three questions with keys and explanations.
- `src/screens/Reading.tsx` — passage in its own LTR block (16px, 1.75 line height), glossed words highlighted, gloss list with Arabic in RTL blocks, questions with checking and a recorded result.

## Bidi invariants (tested, not screenshotted)

- Every passage paragraph has no Arabic, splits into exactly one LTR run, and that run equals the paragraph including its trailing punctuation.
- Every Arabic title, topic, objective and gloss contains Arabic; every gloss word is Latin and appears in its passage.
- Browser checks assert `dir="ltr" lang="en"` on paragraphs and `dir="rtl" lang="ar"` on glosses.

## Writing

- `src/content/writings.ts` — eight exercises across the spec's types: sentence construction, missing word, rewriting, correction, guided short writing, paragraph, email, essay.
- `src/writing/evaluator.ts` — declared checks only: accepted wording, expression, keywords, pattern, length. Score is passed over declared. Arabic answers are refused as uncheckable; empty answers check nothing.
- `src/writing/evaluators.ts` — the `WritingEvaluator` interface, one available rule-based evaluator, and two declared but unavailable model kinds with no network code.
- `src/store/practice.ts` — reading attempts, writing attempts and drafts, stored locally.

## Tests

147 node tests (18 new), including "every model answer passes its own exercise", which caught two models that were too short. Browser checks cover both libraries, the passage direction attributes, the comprehension section and an exercise screen.

## Limitations

Checks presence rather than whole-sentence correctness; no semantic, style or register judgement; no automatic correction; Arabic drafts are not checked; no readability or adaptive difficulty.
