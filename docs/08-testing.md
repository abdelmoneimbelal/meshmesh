# Testing

Everything below ran in this phase, on this build. Nothing in this document is
a plan.

## Node tests — 196, all passing

`bash test/run.sh` bundles each module and runs `node --test` over seventeen
files: content integrity, the placement engine and its scoring, the SRS
algorithm, vocabulary, capabilities, the conversation engine, the writing
evaluator, rewards and streaks (including the two Cairo DST tests), lessons,
analytics metrics, backup and restore, audio asset integrity, bidi invariants,
i18n completeness, design tokens, storage, and numerals.

## Browser tests — 190 checks against the shipped apk

`test/render.sh` unpacks the apk, injects a test-only fixture script, and drives
the real app in headless Chrome. It checks both languages, both themes, the
splash, onboarding, the placement test end to end, every library, a lesson run
to its last exercise (which finishes the lesson and unlocks an achievement), the
review session, the rewards screen, the dashboard, the history screen and the
backup screen. A failing check fails the run.

## Frame gate — 34 frames

`scripts/frames.sh` shoots every screen from the tagged commit, and
`scripts/release-gate.mjs` refuses the release unless the manifest's apk hash,
commit and tag match the apk being shipped and every frame is 390×844.

## Static checks

`scripts/validate-content.mjs` runs over the shipping package on every build. A
design-token test fails the build on a literal colour in a component.

## What is not covered

- No device farm: everything ran in headless Chrome and on the packaged apk, not
  on a physical phone.
- No unit test renders React components; component behaviour is covered through
  the browser suite instead.
- Android-level behaviour (WebView version differences, keyboard insets) was not
  automated; see `10-limitations-and-roadmap.md`.
