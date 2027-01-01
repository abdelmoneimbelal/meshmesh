# Content pipeline

Content is TypeScript data in `src/content/`, one file per level unit plus the
listening, reading, writing and scenario libraries. It ships inside the app; the
learner never downloads it.

## Build steps, in order

1. `scripts/audio-manifest.mjs` — writes the audio index from the WAV files.
2. `scripts/pron-manifest.mjs` — writes the pronunciation index for the 143 words.
3. `scripts/audio-assets.mjs` — generates `src/content/audio-assets.ts`.
4. `scripts/validate-content.mjs` — runs over the package that actually ships and
   fails the build on: a missing audio id, a lesson outside its unit, an
   exercise without an explanation, a duplicate id, Arabic-Indic digits, Persian
   letters, an empty string in either language, a question whose answer index is
   out of range, and more.
5. `esbuild` bundles `src/main.tsx` into `android/assets/www/app.js`.

## What the validator protects

The validator is the gate on content quality, and it runs on every build, so a
lesson cannot ship half-written. Its checks are enumerated in the script itself;
the counts it prints (levels, lessons, exercises, words, topics, clips, passages,
writing exercises, scenarios) are quoted in the release reports.

## Audio

WAV files in `android/assets/www/audio`, referenced by stable ids. 49 MB of the
51 MB apk is audio; see `06-performance.md` for what that costs and what was
deferred.
