# Performance

Measured, not assumed. Numbers from this build (12.1, versionCode 27):

| Metric | Value | How it was measured |
| --- | --- | --- |
| APK size | 6.01 MB (was 51.69 MB in 12.0) | `ls -l` on the signed apk |
| Audio inside the apk | 5,565,588 bytes of AAC (was 51,237,680 bytes of WAV) | `du -cb` on the packaged files |
| Largest single clip | 136,577 bytes (c2-lx-02, 26.1 s) | `ls -l` |
| `app.js` | 1.10 MB | `ls -l android/assets/www/app.js` |
| `app.css` | 189 KB | `ls -l android/assets/www/app.css` |
| DOMContentLoaded | 112–131 ms | headless Chrome, `performance` navigation entry, three runs |
| Splash gone, app interactive | 782–799 ms | MutationObserver on the splash element, three runs |

## What the numbers say

Startup is dominated by the deliberate 700 ms splash, not by work: the app is
mounted and interactive well before the splash clears. Nothing in the startup
path was changed, because nothing there measured slow.

The real weight was audio: 51.2 MB of WAV. In 12.1 all 175 bundled clips were
re-encoded to AAC in `.m4a`, mono, 24 kHz, 40 kbps: 5,565,588 bytes in total, so
the apk fell from 51.69 MB to 6.01 MB. Every clip was verified after encoding:
decodes cleanly, non-empty, duration within 0.2 s of the WAV it replaced, 175
files with no duplicate contents, and the browser suite plays a listening clip
and a pronunciation clip and reads their real lengths from the app.

## Lists and screens

Every list is rendered from an array the store already holds, capped where it
could grow (practice 200, speaking 500). No screen paginates or queries, so
there is no query cost to optimise. The 14-day chart and the history tables are
computed from the same stored keys in one pass.
