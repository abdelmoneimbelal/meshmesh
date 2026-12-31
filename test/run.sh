#!/bin/bash
set -e
cd "$(dirname "$0")/.."
ES=/usr/lib/node_modules/tsx/node_modules/esbuild/bin/esbuild
$ES src/store/profile.ts --bundle --platform=node --format=esm --outfile=/tmp/meshmesh-store.mjs >/dev/null
node --test test/i18n.test.mjs test/tokens.test.mjs test/store.test.mjs
bash test/render.sh "${1:-/downloads/Meshmesh_2.0.apk}"
