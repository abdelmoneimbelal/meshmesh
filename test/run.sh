#!/bin/bash
# The whole suite: node side, then the shipped apk in a real browser.
set -e
cd "$(dirname "$0")/.."
bash test/node.sh
bash test/render.sh "${1:-/downloads/Meshmesh_2.0.apk}"
