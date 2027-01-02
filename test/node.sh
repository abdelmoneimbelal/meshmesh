#!/bin/bash
# The node side of the suite: bundles, unit tests, content validation.
set -e
cd "$(dirname "$0")/.."
cd "$(dirname "$0")/.."
ES=/usr/lib/node_modules/tsx/node_modules/esbuild/bin/esbuild
$ES src/store/profile.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-store.mjs >/dev/null
$ES src/test/questions.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-questions.mjs >/dev/null
$ES src/ds/bidi.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-bidi.mjs >/dev/null
$ES src/content/index.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-content.mjs >/dev/null
$ES src/content/pron-manifest.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-pron.mjs >/dev/null
$ES src/test/listening.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-listening.mjs >/dev/null
$ES src/test/engine.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-engine.mjs >/dev/null
$ES src/store/attempts.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-attempts.mjs >/dev/null
$ES src/store/review.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-review.mjs >/dev/null
$ES src/store/srs.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-srs.mjs >/dev/null
$ES src/store/vocab.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-vocab.mjs >/dev/null
$ES src/sys/capabilities.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-caps.mjs >/dev/null
$ES src/tutor/engine.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-tutor-engine.mjs >/dev/null
$ES src/store/tutor.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-tutor-store.mjs >/dev/null
$ES src/content/scenarios.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-scenarios.mjs >/dev/null
$ES src/content/readings.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-readings.mjs >/dev/null
$ES src/content/writings.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-writings.mjs >/dev/null
$ES src/writing/evaluator.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-writing-eval.mjs >/dev/null
$ES src/writing/evaluators.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-writing-evaluators.mjs >/dev/null
$ES src/store/practice.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-practice-store.mjs >/dev/null
$ES src/store/rewards.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-rewards.mjs >/dev/null
$ES src/store/time.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-time.mjs >/dev/null
$ES src/store/speaking.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-speaking.mjs >/dev/null
$ES src/store/reminder.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-reminder.mjs >/dev/null
$ES src/nav/stack.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-nav.mjs >/dev/null
$ES src/sys/tts.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-tts.mjs >/dev/null
$ES src/store/backup.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-backup.mjs >/dev/null
$ES src/store/reset.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-reset.mjs >/dev/null
$ES src/analytics/metrics.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-metrics.mjs >/dev/null
$ES src/i18n/index.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-i18n.mjs >/dev/null
$ES src/store/lessons.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-lessons.mjs >/dev/null
$ES src/rewards/earn.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-earn.mjs >/dev/null
$ES src/rewards/achievements.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-achievements.mjs >/dev/null
$ES src/rewards/challenges.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-challenges.mjs >/dev/null
$ES src/tutor/providers.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-tutor-providers.mjs >/dev/null
$ES src/content/audio-assets.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-audio-assets.mjs >/dev/null
$ES src/content/transcripts.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-transcripts.mjs >/dev/null
$ES src/store/reminder-native.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-reminder-native.mjs >/dev/null
node --test test/i18n.test.mjs test/tokens.test.mjs test/store.test.mjs test/questions.test.mjs test/engine.test.mjs test/attempts.test.mjs test/review.test.mjs test/srs.test.mjs test/vocab.test.mjs test/capabilities.test.mjs test/tutor.test.mjs test/writing.test.mjs test/rewards.test.mjs test/audio-assets.test.mjs test/audio.test.mjs test/content.test.mjs test/bidi.test.mjs test/analytics.test.mjs test/backup.test.mjs test/reminder.test.mjs test/nav.test.mjs test/tts.test.mjs test/reminder-permission.test.mjs test/reset.test.mjs
node scripts/validate-content.mjs
