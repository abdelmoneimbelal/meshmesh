# Offline behaviour and failure modes

The app has no network code. Not "works offline": it never asks for a network at
all, so there is no state in which it waits, retries or shows a spinner for a
remote service.

## Verified in this phase

- The shipped `app.js` and `app.css` are read from the apk; a grep of the bundle
  finds no `fetch`, `XMLHttpRequest`, `WebSocket` or `http` URL.
- The whole test suite and every frame were produced from a local file URL with
  no network available to the browser.
- Audio is bundled and played from the app's own assets.

## What legitimately needs the device, not the network

- Microphone access for the record mode on the speaking screen; the recording
  stays in memory and is never stored or uploaded.
- Clipboard access for copying a backup text.
- Storage for the state above.

## Failure modes handled

- A corrupt store: quarantined, the screen starts empty, nothing crashes.
- A refused backup: nothing is written and the screen says why.
- A missing audio capability: the speaking screen reports what the device can do
  instead of pretending.
- An unfinished onboarding or placement test: kept and offered to resume.
