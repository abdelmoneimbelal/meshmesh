#!/bin/bash
# Shoot the review frames from one apk, and record which apk and which commit
# they came from. Nothing may be published without a manifest that matches.
set -e
APK=${1:?usage: frames.sh <apk>}
cd "$(dirname "$0")/.."
COMMIT=$(git rev-parse HEAD)
SHA=$(sha256sum "$APK" | cut -d' ' -f1)
AAPT=${ANDROID_SDK_ROOT:-/workspace/toolchain/android-sdk}/build-tools/34.0.0/aapt2
DIR=/tmp/meshmesh-frames
OUT=frames
rm -rf "$OUT" && mkdir -p "$OUT"

# Same extraction and fixture as the browser tests, so a frame is the app the
# tests passed, not a second build.
bash test/render.sh "$APK" > /tmp/frames-render.log 2>&1
rm -rf "$DIR" && mkdir -p "$DIR" && cp -r /tmp/meshmesh-render/www/. "$DIR/"
rm -f "$DIR/probe2.js" "$DIR/probe3.js" 2>/dev/null || true

shoot() {
    google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
        --window-size=390,844 --user-data-dir="$(mktemp -d)" --virtual-time-budget=13000 \
        --screenshot="$OUT/$1" "file://$DIR/index.html?$2" >/dev/null 2>&1
    identify "$OUT/$1" | grep -q ' 390x844 ' || { echo "wrong size: $1"; exit 1; }
}

shoot home_ar_light.png   "theme=light&lang=ar&profile=1"
shoot home_ar_dark.png    "theme=dark&lang=ar&profile=1"
shoot home_en_name.png    "theme=light&lang=en&profile=1&name=%D9%85%D8%B9%D9%86%D9%85"
shoot intro_dark.png      "theme=dark&lang=ar&profile=1&click=%D8%A7%D8%A8%D8%AF%D8%A3%20%D8%A7%D9%84%D8%A7%D8%AE%D8%AA%D8%A8%D8%A7%D8%B1"
shoot question_light.png  "theme=light&lang=ar&profile=1&click=%D8%A7%D8%A8%D8%AF%D8%A3%20%D8%A7%D9%84%D8%A7%D8%AE%D8%AA%D8%A8%D8%A7%D8%B1*2"
shoot reading_passage_light.png "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D8%A1%D8%A9%7C%D8%B5%D8%A8%D8%A7%D8%AD%D9%8A"
shoot writing_dark.png "theme=dark&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%A7%D9%84%D9%83%D8%AA%D8%A7%D8%A8%D8%A9"
shoot rewards_light.png "theme=light&lang=ar&profile=1&rewards=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D9%85%D9%83%D8%A7%D9%81%D8%A2%D8%AA%D9%8A"
shoot rewards_dark.png "theme=dark&lang=ar&profile=1&rewards=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D9%85%D9%83%D8%A7%D9%81%D8%A2%D8%AA%D9%8A"
shoot backup_light.png "theme=light&lang=ar&profile=1&rewards=1&click=%D8%AD%D8%B3%D8%A7%D8%A8%D9%8A%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D8%A7%D9%84%D8%A5%D8%B9%D8%AF%D8%A7%D8%AF%D8%A7%D8%AA%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D8%A7%D9%84%D9%86%D8%B3%D8%AE%20%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%8A%D8%A7%D8%B7%D9%8A%7C%D8%A7%D8%B9%D9%85%D9%84%20%D9%86%D8%B3%D8%AE%D8%A9"
shoot backup_dark.png "theme=dark&lang=ar&profile=1&rewards=1&click=%D8%AD%D8%B3%D8%A7%D8%A8%D9%8A%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D8%A7%D9%84%D8%A5%D8%B9%D8%AF%D8%A7%D8%AF%D8%A7%D8%AA%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D8%A7%D9%84%D9%86%D8%B3%D8%AE%20%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%8A%D8%A7%D8%B7%D9%8A"
shoot dashboard_light.png "theme=light&lang=ar&profile=1&rewards=1&click=%D8%AA%D9%82%D8%AF%D9%91%D9%85%D9%8A"
shoot dashboard_dark.png "theme=dark&lang=ar&profile=1&rewards=1&click=%D8%AA%D9%82%D8%AF%D9%91%D9%85%D9%8A"
shoot analytics_light.png "theme=light&lang=ar&profile=1&rewards=1&click=%D8%AA%D9%82%D8%AF%D9%91%D9%85%D9%8A%7C%D8%A7%D9%84%D8%AA%D9%81%D8%A7%D8%B5%D9%8A%D9%84%20%D9%88%D8%A7%D9%84%D8%B3%D8%AC%D9%84"
shoot lesson_finished_dark.png "theme=dark&lang=ar&profile=1&click=%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%91%D9%85%7C%D8%A7%D9%84%D8%A3%D8%B1%D9%82%D8%A7%D9%85%20%D9%88%D8%A7%D9%84%D8%B3%D9%86%7C%D8%AE%D9%84%D8%B5%D8%AA%20%D8%A7%D9%84%D8%AF%D8%B1%D8%B3%20%D8%AF%D9%87"
shoot tutor_list_dark.png "theme=dark&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%AF%D8%AB%D8%A9"
shoot tutor_chat_light.png "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%AF%D8%AB%D8%A9%7C%D8%AA%D8%B9%D8%B1%D9%81%20%D8%B9%D9%84%D9%89%20%D8%AD%D8%AF%20%D8%AC%D8%AF%D9%8A%D8%AF"
shoot listening_library_light.png "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%85%D8%A7%D8%B9"
shoot speaking_dark.png "theme=dark&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%20%D8%A7%D9%84%D9%83%D9%84%D8%A7%D9%85"
shoot vocab_light.png "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%A7%D9%84%D9%83%D9%84%D9%85%D8%A7%D8%AA"
shoot grammar_dark.png "theme=dark&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%A7%D9%84%D9%82%D9%88%D8%A7%D8%B9%D8%AF"
shoot review_overview_light.png "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%A7%D8%A8%D8%AF%D8%A3%20%D8%A7%D9%84%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9"
shoot review_session_dark.png "theme=dark&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%A7%D8%A8%D8%AF%D8%A3%20%D8%A7%D9%84%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%7C%D8%A7%D8%A8%D8%AF%D8%A3%20%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%20%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D8%AD%D9%82"
shoot review_light.png "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%A7%D8%A8%D8%AF%D8%A3%20%D8%A7%D9%84%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9"
shoot review_dark.png "theme=dark&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%A7%D8%A8%D8%AF%D8%A3%20%D8%A7%D9%84%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9"
shoot c2_listening_light.png "theme=light&lang=ar&profile=1&click=%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%91%D9%85%7CC2%7C%D8%A7%D8%B3%D8%AA%D9%85%D8%A7%D8%B9%3A%20%D9%85%D8%AA%D8%B1%D8%AC%D9%85%20%D8%A8%D9%8A%D8%B4%D8%B1%D8%AD%20%D8%A7%D8%AE%D8%AA%D9%8A%D8%A7%D8%B1%D9%87"
shoot b1_listening_dark.png "theme=dark&lang=ar&profile=1&click=%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%91%D9%85%7CB1%7C%D8%A7%D8%B3%D8%AA%D9%85%D8%A7%D8%B9%3A%20%D9%85%D9%8A%D8%B9%D8%A7%D8%AF%20%D8%A7%D9%84%D9%85%D9%82%D8%A7%D8%A8%D9%84%D8%A9%20%D8%A7%D8%AA%D8%BA%D9%8A%D8%B1"
shoot listening_dark.png  "theme=dark&lang=ar&profile=1&resume=1&click=%D8%A7%D8%A8%D8%AF%D8%A3%20%D8%A7%D9%84%D8%A7%D8%AE%D8%AA%D8%A8%D8%A7%D8%B1%7C%D9%83%D9%85%D9%91%D9%84%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%88%D9%84%D8%A9"
shoot result_dark.png     "theme=dark&lang=ar&profile=1&resume=1&click=%D8%A7%D8%A8%D8%AF%D8%A3%20%D8%A7%D9%84%D8%A7%D8%AE%D8%AA%D8%A8%D8%A7%D8%B1%7C%D9%83%D9%85%D9%91%D9%84%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%88%D9%84%D8%A9&pick=0"
shoot edit_dark.png       "theme=dark&lang=ar&profile=1&click=%D8%AD%D8%B3%D8%A7%D8%A8%D9%8A%7C%D8%AA%D8%B9%D8%AF%D9%8A%D9%84"
shoot profile_light.png   "theme=light&lang=ar&profile=1&attempt=1&click=%D8%AD%D8%B3%D8%A7%D8%A8%D9%8A"
shoot settings_dark.png   "theme=dark&lang=ar&profile=1&click=%D8%AD%D8%B3%D8%A7%D8%A8%D9%8A%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D8%A7%D9%84%D8%A5%D8%B9%D8%AF%D8%A7%D8%AF%D8%A7%D8%AA"
shoot learn_light.png     "theme=light&lang=ar&profile=1&click=%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%91%D9%85"
shoot lesson_dark.png     "theme=dark&lang=ar&profile=1&click=%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%91%D9%85%7C%D8%A7%D9%84%D8%A3%D8%B1%D9%82%D8%A7%D9%85%20%D9%88%D8%A7%D9%84%D8%B3%D9%86"
shoot lesson_sheet_top.png    "theme=light&lang=ar&profile=1&click=%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%91%D9%85%7C%D8%A7%D9%84%D9%88%D8%B5%D9%81%20%D9%88%D8%A7%D9%84%D8%AC%D9%88"
shoot lesson_sheet_end.png    "theme=dark&lang=ar&profile=1&probe=sheet"
shoot lesson_sheet_chips.png  "theme=light&lang=ar&profile=1&probe=sheetchips"
shoot step1_dark.png      "theme=dark&lang=ar&step=0"
shoot step4_light.png     "theme=light&lang=ar&step=3"

cat > "$OUT/manifest.json" <<JSON
{
    "apk": "$(basename "$APK")",
    "apkSha256": "$SHA",
    "commit": "$COMMIT",
    "versionName": "$("$AAPT" dump badging "$APK" 2>/dev/null | head -1 | sed -n "s/.*versionName='\([^']*\)'.*/\1/p")",
    "versionCode": "$("$AAPT" dump badging "$APK" 2>/dev/null | head -1 | sed -n "s/.*versionCode='\([^']*\)'.*/\1/p")",
    "shotAt": "$(date -Iseconds)",
    "frames": $(ls "$OUT"/*.png | xargs -n1 basename | jq -R . | jq -s .)
}
JSON
cat "$OUT/manifest.json"
