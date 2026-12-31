# Phase 07 — listening and device-based speaking (v7.0, versionCode 21)

Released: https://github.com/abdelmoneimbelal/meshmesh/releases/download/v7.0/meshmesh-7.0.apk

## Listening

- `src/screens/Listening.tsx` — 26 clips by level, duration and question count from the built index, a player with play/pause, replay, tap-to-seek, progress, speed 0.75/1/1.25 and a transcript toggle, and each clip's own comprehension questions.
- `src/ds/player.tsx` — replay, seek, speed, transcript; still one player for every screen.

## Audio assets

- `scripts/audio-assets.mjs` writes `src/content/audio-assets.ts` from the bundled files: id, level, lessons, questions, durationMs, bytes, language, transcript.
- Fails the build on a missing file, a file under 8 KB, an empty transcript, an id used by two levels, a duplicate id, or a remote URL in an audioId.
- `src/content/transcripts.ts` holds what each clip says; every asset must have one.

## Speaking

- `src/sys/capabilities.ts` probes playback, recording, TTS and speech recognition at runtime and returns a state plus a reason in both interface languages.
- `src/screens/Speaking.tsx` — capability report, listen-and-repeat, read-aloud, and recording only where the probe says it is available. Recording stays in memory, is never uploaded, and has a delete control.
- `android/AndroidManifest.xml` and `MainActivity.java` — `RECORD_AUDIO` plus a `WebChromeClient.onPermissionRequest` that grants audio capture only, on demand.
- No pronunciation scoring. The screen states this in plain Arabic.

## Tests

113 node tests (6 capability, 5 audio index, the rest from earlier phases). Browser checks for the listening library, the clip controls and the speaking capability report.

## Limitations

Recording and recognition were verified in the Chromium harness, not on the learner's phone; the screen reports per device. No pronunciation scoring by design. TTS reported but unused. Transcripts are not word-synced. Three speed settings. Audio is bundled, not streamed.
