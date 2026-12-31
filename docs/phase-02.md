# Meshmesh — Phase 02: Onboarding, Local Profile & Preferences

**Build:** versionCode 3 · versionName 2.0
**Scope:** onboarding, local profile, preferences, local persistence. No account, no email, no server, no learning content.

## What was built

**Onboarding, seven steps**, saved after every answer: welcome (mascot + brand), name and avatar, purpose, skills, current level (or «مش عارف»), daily goal, preferences. Progress bar and step counter on every step, a back button on every step after the first, and a draft in storage so an interrupted onboarding resumes at the step it stopped on.

**Profile** (`meshmesh:profile.v1`): display name, avatar (one of six drawn coats of the mascot), interface language, purposes, skills, optional CEFR starting point, daily goal, sound, reminders, reduce motion, larger text, onboarding flag, created/updated timestamps. Editable later from the Profile screen.

**Preferences** (same record): interface language (Arabic/English), theme (system/light/dark), daily goal, sound effects, reminders (marked unavailable in this build), reduce motion, larger text. Reduce motion and larger text are applied to the document, so every screen obeys them.

**Persistence** (`src/store/storage.ts`): one module owns the keys and every failure mode. A missing value is a first run, not an error. A corrupt or unknown-schema value is moved to a `*.broken.<timestamp>` key and the app starts clean instead of crashing or silently destroying it. An existing valid profile is never overwritten: onboarding only runs when no valid profile exists, and finishing writes one record whose `id` and `createdAt` then stay fixed across later edits.

## Tests

`bash test/run.sh` — 12 node tests plus render checks, all green:
- first run is detected as first run (no profile, no draft)
- a saved profile comes back intact
- saving again updates the same profile (same `id`, same `createdAt`)
- corrupted JSON is quarantined, never used, never lost
- an unknown schema is treated as unreadable
- an interrupted onboarding resumes at its step, and finishing clears the draft
- name validation (empty, whitespace, 31 chars, valid)
- render: first run shows onboarding and no tab bar; a stored profile opens the app; Arabic RTL and English LTR both render; light and dark both render

## Known issues

1. Reminders are shown as unavailable: the WebView shell has no notification permission flow yet.
2. Larger text scales the root font to 112%; a full accessibility pass (200% reflow) is not done.
3. Frames and render checks are at 390×844 only.
4. There is no import/export of the local profile; a reinstall starts clean.
