# Phase 04 — curriculum and content architecture (Meshmesh 4.0)

## What ships

A content package, a validator that runs over the package that actually ships, and the first real block of the A1 curriculum with a screen that reads it offline. No lesson engine yet: interactive exercises are Phase 05.

## Package format

`src/content/types.ts` defines the whole shape:

- **ContentPackage** — `formatVersion`, `generatedAt`, and the levels.
- **LevelPackage** — `version`, level, title, units, lessons, vocabulary, grammar.
- **Unit** — ordered, with its lesson ids.
- **Lesson** — stable id, level, unit, order, bilingual title, skill, estimated minutes, difficulty 1–5, objectives, explanation paragraphs in both languages, examples, exercises, feedback.
- **Exercise** — eleven kinds are declared (`choice`, `selectWord`, `fill`, `match`, `order`, `correction`, `trueFalse`, `missingWords`, `translate`, `reading`, `listen`). The engine only ships the ones it can check, and the validator rejects an unknown kind.
- **VocabularyEntry** — word, Arabic meaning, IPA, example, category, level.
- **GrammarTopic** — bilingual explanation, examples, common mistakes with the reason, and practice ids that must exist.

Content never references progress. Progress will live in its own store keyed by content id, so a package update can never corrupt a learner's history.

## Validation

`scripts/validate-content.mjs` bundles the package that ships and checks it. It runs inside `build.sh` and inside `test/run.sh`, so a build cannot ship content that fails. It rejects:

- an unknown level, an unknown skill, an unknown activity kind;
- a unit with no lessons, or a lesson pointing at a missing unit;
- duplicate ids anywhere in the package, including exercises;
- a lesson that is only a title: fewer than two objectives, no explanation, fewer than two examples, fewer than six exercises, no feedback, no minutes, difficulty out of range;
- an answer key out of range, repeated options, a fill or translation with no accepted answer, an order item whose answer does not use the given words;
- a reading item with no passage, a listening item with a missing or tiny audio file;
- a grammar topic whose practice ids are not in the package;
- a vocabulary entry whose example does not contain its own word, or malformed IPA;
- missing Arabic, or any Persian letter in Arabic text;
- the same exercise appearing twice.

Current result: `CONTENT VALID: 1 level(s), 9 lessons, 54 exercises, 24 words, 5 grammar topics`.

## Counts, by level and skill

| Level | Units | Lessons | Exercises | Words | Grammar topics | Skills covered |
| --- | --- | --- | --- | --- | --- | --- |
| A1 | 2 | 9 | 54 | 24 | 5 | vocabulary, grammar, reading |
| A2–C2 | — | — | — | — | — | not written yet |

By skill inside A1: vocabulary 3 lessons, grammar 4 lessons, reading 1 lesson, and one review. Listening, speaking and writing have no lessons yet.

## Sample lesson

`a1-u1-l2` — «الأرقام والسن» (Numbers and age), 12 minutes, difficulty 1, vocabulary:

- Objectives: say the numbers one to ten; ask and answer about age; hear a number and write it.
- Explanation, three paragraphs in each language, including the fixed question "How old are you?" and the answer shape.
- Three examples with a note each.
- Six exercises: a matching exercise on numbers, two multiple-choice, two fill-in, one ordering.
- Feedback: one line, specific to this lesson rather than generic praise.

## What the app does with it

The Learn screen reads the package directly: level chips with A1 live and the rest marked as coming, units with their summaries, and every lesson with its length and exercise count. Opening a lesson shows its objectives, explanation and examples from the package, offline. The exercises themselves are not played yet, and the screen says so rather than showing dead buttons.

## Content gaps, stated plainly

- A1 is two units out of four planned; units three and four are not written.
- Listening lessons need A1 audio recorded at two or three sentences, which I cannot generate: the speech tool is main-agent only. The placement test's listening is unaffected.
- Speaking and writing lessons need a design decision about how they are checked offline, and are not started.
- A2 through C2 are not started. The hierarchy shows them as coming, and nothing is invented for them.

## Tests

`test/content.test.mjs` — package loads, hierarchy closes both ways, ids unique, no title-only lessons, every answer key checkable, every kind declared by the engine, vocabulary complete and self-consistent, grammar practice ids real, and the known skill gap asserted so the report cannot drift.

`test/render.sh` — the Learn screen in both languages, the unit and lesson lists, the counts, and a lesson opening with its objectives and explanation.

## Instalment two — v4.8 (versionCode 13, commit 15daa1c)

Released: https://github.com/abdelmoneimbelal/meshmesh/releases/download/v4.8/meshmesh-4.8.apk

- B1 complete: b1-u1 opinions, b1-u2 work and interviews, b1-u3 health and habits, b1-u4 travel problems (12 lessons).
- B2 complete: b2-u1 work and communication, b2-u2 city and environment, b2-u3 news and media, b2-u4 society and relationships (12 lessons).
- Package: 4 levels, 55 lessons, 289 exercises, 111 words, 21 grammar topics.
- Speaking and writing lessons carry a `selfAssessment` block (task, model answer, checklist) and no exercises; the screen states plainly that the app does not mark them. `scripts/validate-content.mjs` and `test/content.test.mjs` both accept that shape, and the level word/grammar floors distinguish a finished level from one still being written.
- Open: B1 and B2 have no listening lessons until clips exist (scripts sent to main). C1 and C2 are instalment three.

## Instalment two, listening — v4.9 (versionCode 14, commit edb04cbf)

Released: https://github.com/abdelmoneimbelal/meshmesh/releases/download/v4.9/meshmesh-4.9.apk

- Eight clips bundled (b1-lx-01..04, b2-lx-01..04), one listening lesson per unit in B1 and B2, three stated-fact questions plus three language exercises each.
- Questions follow the spoken forms in the audio (half past eleven, eight fifteen, forty minutes, thirty per cent, four hundred). No transcript is displayed.
- Package: 4 levels, 63 lessons, 337 exercises, 111 words, 21 grammar topics. Apk 12.8 MB.
- `scripts/frames.sh` now also shoots `b1_listening_dark.png`; `test/render.sh` checks the B1 listening lesson is listed and that its player and clip label render.

## Instalment three — v5.0 (versionCode 15, commit 3ef23e80)

Released: https://github.com/abdelmoneimbelal/meshmesh/releases/download/v5.0/meshmesh-5.0.apk

- C1 complete (12 lessons): argument and academic writing, negotiation and work, language and culture, policy and environment.
- C2 complete (12 lessons): style and tone, persuasion and speech, precision and nuance, translation and meaning.
- Curriculum reaches C2: 6 levels, 87 lessons, 441 exercises, 143 words, 29 grammar topics.
- Learn no longer marks any level as coming; `test/render.sh` now asserts all six levels appear and that nothing says قريب.
- Open: C1 and C2 listening lessons await the eight clips (scripts sent to main). Outside content: no spaced repetition, no per-word audio, progress is device-local with no backup, no reminders, placement test is text-only, no search or dictionary, nothing social.

## After the curriculum — v5.2 and the pronunciation plumbing

- v5.2 (versionCode 17, commit b8673169): the vocabulary review queue. `src/store/review.ts` holds the schedule (boxes with intervals 0/1/3/7/16/35 days, a wrong answer back to box 1), `src/screens/Review.tsx` runs a ten-word session, and Practice shows the due count. Device-local, like progress.
- Pronunciation plumbing, not yet released: `scripts/pron-manifest.mjs` writes `src/content/pron-manifest.ts` from the clips actually bundled, and `src/ds/pron.tsx` renders a play button only for a word that has one. With no clips yet the list is empty and no button appears. `test/content.test.mjs` checks the manifest only names real words.
- Open: the 143 pronunciation clips (word list sent to main), then a build that ships them as its own release.
