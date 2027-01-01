# Phase 08 — conversation practice (v8.0, versionCode 22)

Released: https://github.com/abdelmoneimbelal/meshmesh/releases/download/v8.0/meshmesh-8.0.apk

## Architecture

- `src/tutor/types.ts` — scenario, step, expected expression, turn, feedback.
- `src/tutor/engine.ts` — pure evaluation and progression; no I/O.
- `src/tutor/providers.ts` — `TutorProvider` interface, `OfflineScenarioProvider` (the only available provider) and a registry that lists the four kinds with `available` and a reason.
- `src/store/tutor.ts` — local session history: turns, answered steps, completion, restart, delete one, delete all.
- `src/screens/Tutor.tsx` — the screen; it depends on the interface only.
- `src/content/scenarios.ts` — eight scenarios (A1 introductions, A2 cafe, A2 shopping, A2 directions, B1 interview, B1 hotel, B1 daily chat, C1 client call).

## What is checked

Only what a step declares: expected expressions (with alternatives), required words, and a declared grammar pattern via a real regular expression. Score is hits over declared checks. An Arabic answer is refused as uncheckable; an empty answer checks nothing; undeclared dimensions get no comment.

## Honesty

The screen states that this is structured conversation practice, not AI. Three provider kinds are declared and marked not built. No network, no key, no model.

## Tests

129 node tests (16 new): matching, punctuation and case, missing moves, required words, patterns both ways, Arabic input, empty input, no comment on undeclared dimensions, scenario completeness, every suggestion passing its step, exactly one provider available, progression, restart, persistence, deletion, corrupt history. Browser checks cover the tutor list, the provider panel, an open scenario and the not-AI note.

## Limitations

Linear four-step conversations; expression matching rather than full grammatical checking; no free-form replies; no per-answer level adaptation; device-local history; no pronunciation evaluation.
