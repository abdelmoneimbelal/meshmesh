# Phase 03 — offline placement test (Meshmesh 3.0)

## What this build adds

1. The nine Phase 02 defects from `docs/phase-03-fixes.md`, fixed first.
2. An offline English placement test: vocabulary, grammar, sentence correction, reading and listening, adaptive selection, documented scoring, results, and local history.

Nothing here needs a network. There is no account, no server and no analytics.

## The nine fixes

| # | Defect | What changed |
| --- | --- | --- |
| 1 | No visible save in the profile editor | The editor's actions moved into a sticky footer (`Footer`): «إلغاء» and «احفظ التعديلات», always on screen. The footer reserves its own height, so no field can hide behind it. |
| 2 | Back control on different sides | One `BackButton` and one `AppBar` used by onboarding, settings and the test. The control sits at the inline start (right in Arabic, left in English) and the chevron is mirrored in RTL. |
| 3 | Progress bar against the top edge | Every screen now starts below `env(safe-area-inset-top)`. |
| 4 | Primary button floating mid-screen | Steps 1, 2, 4, 6 and 7 put their action in a sticky footer, as do the placement intro and the typed-answer step. |
| 5 | «Hi معـنم» in the English UI | `greetingWithName()` keeps a name in the interface's own script inside the sentence; a name from another script gets a neutral greeting and is rendered in its own `<bdi dir="auto">` run. |
| 6 | «مش متاح على الويب» | Now «مش متاح في النسخة دي», the same wording Settings uses. |
| 7 | «انتلقيوشات» | Now «مقابلات عمل» / "Job interviews". |
| 8 | Stray dots and a repeated label | The header is a level chip plus a caption («نقطة البداية» or «مقاس بالاختبار»). The card is titled «هدفك» and its rows are labelled «المجالات» / «المهارات» / «الوقت اليومي» / «آخر اختبار». |
| 9 | Selected theme not obvious | The selected segment is brand-filled, carries a check mark and keeps `aria-pressed`. Visible in both themes. |

## Test structure

25 items, fixed section order, adaptive inside each section:

| Section | Items | Types |
| --- | --- | --- |
| Vocabulary | 7 | multiple choice |
| Grammar | 7 | multiple choice and fill in the blank |
| Sentence correction | 3 | choose the corrected sentence |
| Reading | 4 | two passages, two questions each |
| Listening | 4 | bundled audio, one question each |

Speaking is not assessed: there is no verified speech evaluation in this build, so no speaking score is invented.

## Question design

Every item carries a stable id, a CEFR level, a skill, a difficulty from 1 to 5 inside its level, the correct answer, an explanation in Arabic and English, and the metadata the selector uses. 53 items in the bank; the paper draws 25.

- Reading: five original passages (A2 to C2), two questions each, every answer stated in the passage.
- Listening: six original lines recorded with speech synthesis, bundled as WAV in `assets/www/audio/`. Each question asks for one fact said outright in the line.
- Nothing is a placeholder, and `test/questions.test.mjs` fails the build if one appears.

## Adaptive selection (documented strategy)

Difficulty is one continuous scale: `d = levelIndex + (difficulty - 1) / 5`, from 0.0 (A1, easiest) to 5.8 (C2, hardest).

1. The attempt starts at the learner's self-declared level, or A2 if they skipped it.
2. After every answer the ability estimate is recomputed (below).
3. The next item is the unseen item of the current section whose difficulty is closest to that estimate.
4. Ties break on a hash of the attempt seed and the item id, so a paper is reproducible from its seed and no item repeats.
5. Reading draws the two passages closest to the estimate at the start of that section; listening draws four items the same way.

No question is ever repeated inside one attempt.

## Scoring methodology

A one-parameter logistic (Rasch-style) model, fitted on a fixed grid:

- For an item of difficulty `d`, the chance of a correct answer at ability θ is `p = 1 / (1 + e^-(θ - d))`.
- The log-likelihood of the answers is maximised over θ from 0 to 6 in steps of 0.05, with a weak normal prior (σ = 1.2) centred on where the attempt started. The prior keeps a short test from swinging to an extreme on three lucky answers.
- Ties go to the lower estimate, so the function is single-valued and deterministic.
- The CEFR band is the half-point around each level index: below 0.5 → A1, below 1.5 → A2, below 2.5 → B1, below 3.5 → B2, below 4.5 → C1, otherwise C2.
- Each skill is estimated the same way with the overall estimate as its prior (σ = 0.9); a skill with fewer than three items reports the overall estimate and is marked thin.
- Strengths are the highest skill estimates, weaknesses the lowest, but only when the spread is at least 0.4; otherwise the result is reported as balanced.
- The recommended starting point is the estimated band, one band lower when the weakest skill is under 50%.

Same answers and same seed always produce the same score. An unfinished attempt is never scored and never saved as a result.

## Results and persistence

The result screen shows the estimated level, a per-skill breakdown with levels and bars, the strongest and weakest skill, the recommended starting point, feedback in the interface language, and a review of every question with the correct answer and its explanation. It states plainly that this is an estimate, not an official CEFR certificate.

Attempts are appended to `meshmesh:attempts.v1` (newest first, never rewritten), so a retake adds a row and keeps every earlier result. An attempt in progress lives in `meshmesh:attempts.progress.v1` and can be resumed or restarted. A corrupt history is set aside under a `.broken.<timestamp>` key rather than wiped.

The result can be adopted as the profile level with one tap; nothing changes the profile silently.

## Tests

- `test/questions.test.mjs` — metadata, unique ids, option integrity, reading/passage agreement, level coverage, no placeholders, Egyptian-only Arabic letters.
- `test/engine.test.mjs` — paper shape, no repeats, skill coverage, top and bottom learners, a mixed learner, adaptation up and down, determinism, unfinished attempts, band boundaries, skill breakdown, typed answers.
- `test/attempts.test.mjs` — history appends, retakes preserved, best result, in-progress save/clear, corruption quarantine, storage-full behaviour.
- `test/audio.test.mjs` — every listening item has its audio, the answer is said in the line, and the section ships only when every file is present.
- `test/render.sh` — 62 checks in a real browser against the built apk: both themes, both languages, the nine fixes, the test flow, and the listening player.

## Limitations

- Listening uses synthesised speech, not human recordings, and I have not heard the files: they were generated by speech synthesis and their transcripts were checked by machine. A voice that mispronounces a word would be a defect I could not hear.
- The estimate is a short-test estimate. It is not a certification and the app says so.
- Reading and listening draw from a finite bank; a very persistent retaker will eventually see items again across attempts, never within one.
- The app has no cloud sync: attempts live on this phone only.
