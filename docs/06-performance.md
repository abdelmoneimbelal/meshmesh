# Performance

Measured, not assumed. Numbers from this build (12.0, versionCode 26):

| Metric | Value | How it was measured |
| --- | --- | --- |
| APK size | 51.7 MB | `ls -l` on the signed apk |
| Audio inside the apk | 49 MB | `du -sh android/assets/www/audio` |
| `app.js` | 1.10 MB | `ls -l android/assets/www/app.js` |
| `app.css` | 189 KB | `ls -l android/assets/www/app.css` |
| DOMContentLoaded | 112–131 ms | headless Chrome, `performance` navigation entry, three runs |
| Splash gone, app interactive | 782–799 ms | MutationObserver on the splash element, three runs |

## What the numbers say

Startup is dominated by the deliberate 700 ms splash, not by work: the app is
mounted and interactive well before the splash clears. Nothing in the startup
path was changed, because nothing there measured slow.

The real weight is audio: 49 MB of WAV. That is the one honest bottleneck. It is
not fixed in this phase because re-encoding 159 clips changes every asset and
needs a listening pass over the result, and the phase's rule is to fix measured
bottlenecks without rewriting what is not one. It is recorded in
`10-limitations-and-roadmap.md` as the first thing to do next.

## Lists and screens

Every list is rendered from an array the store already holds, capped where it
could grow (practice 200, speaking 500). No screen paginates or queries, so
there is no query cost to optimise. The 14-day chart and the history tables are
computed from the same stored keys in one pass.
