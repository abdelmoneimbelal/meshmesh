# Security and privacy

## What the app holds

A local profile (name, avatar, level, goals), learning progress, and nothing
else. No email, no phone number, no account, no password, no location, no
contacts.

## What leaves the device

Nothing. There is no network code in the bundle, no analytics SDK, no crash
reporter and no third-party script. The only way data leaves is the learner
copying an exported backup.

## Permissions

The manifest declares only what the app uses: internet permission is not needed
for learning content, and microphone permission is requested only when the
learner presses record on the speaking screen. A recording stays in memory, is
never written to storage, and is discarded when the screen closes.

## Logs

No debug logging of learner data ships. The WebView console is not used to print
state.

## Backup handling

A backup is plain JSON and holds the learner's own progress. The screen warns
that it should be kept somewhere safe, and the file is only produced on request.
Restoring validates every part before writing anything.

## Build secrets

The signing keystore and its passwords are not in the repository. The build
script expects them from the environment; see `09-build-and-release.md` for what
must be configured by hand. Nothing else is secret: the app has no API keys,
because it has no services.
