#!/bin/bash
set -e
cd "$(dirname "$0")/.."
node --test test/i18n.test.mjs test/tokens.test.mjs
bash test/render.sh "${1:-/downloads/Meshmesh_1.0.apk}"
