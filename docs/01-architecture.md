# Architecture

Meshmesh is one Android app: a WebView that loads a bundled single-page React
app from `android/assets/www`. There is no server, no account and no network
call anywhere in the shipped code.

## Layers

- `src/content/` — the curriculum as plain data: six levels, 95 lessons, 489
  exercises, 143 words, 29 grammar topics, 16 listening clips, 8 reading
  passages, 8 writing exercises, 8 conversation scenarios, plus the placement
  questions. Validated by `scripts/validate-content.mjs` before every build.
- `src/store/` — every piece of learner state, one module per kind, each with a
  schema version, a validator, and a load/save pair that quarantines corrupt
  values instead of crashing. All of it is `localStorage` under the
  `meshmesh:` prefix.
- `src/ds/` — the design system: tokens for both themes, cards, buttons, chips,
  dialogs, the exercise runner and its checking rules, the audio player, the
  bidi text component.
- `src/screens/` — one screen per surface, each reading stores on mount and
  writing through store functions only.
- `src/analytics/` — pure functions that turn stored data into metrics,
  histories and recommendations, plus the learning clock.
- `src/rewards/` — achievements, challenges and the single award path.
- `src/i18n/` — every string in both languages through `t(ar, en)`, the theme,
  and the number and date formatting.

## Rules the code holds to

- A screen never writes `localStorage` directly; it calls a store function.
- A number on screen comes from a store, never from a calculation the store
  cannot back up.
- Nothing claims more than the code checked: no pronunciation score, no writing
  verdict, no AI claim.
- Content never reads progress and progress never lives in content.
