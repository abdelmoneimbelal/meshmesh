#!/bin/bash
# Meshmesh Android build.  usage: ./build.sh <versionCode> <versionName>
set -e
VC=${1:-1}
VN=${2:-1.0}
export JAVA_HOME=${JAVA_HOME:-/workspace/toolchain/jdk-17.0.21.1+2}
export PATH=$JAVA_HOME/bin:$PATH
SDK=${ANDROID_SDK_ROOT:-/workspace/toolchain/android-sdk}
BT=$SDK/build-tools/34.0.0
AJ=$SDK/platforms/android-34/android.jar
ROOT=$(cd "$(dirname "$0")" && pwd)
ES=/usr/lib/node_modules/tsx/node_modules/esbuild/bin/esbuild
KS=$ROOT/keys/meshmesh-release.jks
KP=$ROOT/keys/meshmesh-release.pass
OUT=${MESH_OUT:-/downloads/Meshmesh_${VN}.apk}
WORK=$ROOT/android/build

echo "== content"
cd "$ROOT" && node scripts/validate-content.mjs
echo "== audio"
cd "$ROOT" && node scripts/audio-manifest.mjs
node scripts/audio-assets.mjs
node scripts/pron-manifest.mjs
echo "== web bundle"
cd "$ROOT"
$ES src/main.tsx --bundle --outfile="$ROOT/android/assets/www/app.js" --minify --format=iife \
  --jsx=automatic --target=es2018 --define:process.env.NODE_ENV='"production"' --define:__APP_VERSION__="\"$VN\"" \
  --loader:.woff2=dataurl

cd "$ROOT/android"
rm -rf "$WORK" && mkdir -p "$WORK/classes" "$WORK/dex"
echo "== resources"
$BT/aapt2 compile --dir res -o "$WORK/res.zip"
$BT/aapt2 link -o "$WORK/base.apk" -I "$AJ" --manifest AndroidManifest.xml -R "$WORK/res.zip" -A assets \
  --auto-add-overlay --min-sdk-version 23 --target-sdk-version 34 --version-code "$VC" --version-name "$VN"
echo "== java"
if ! javac -encoding UTF-8 -source 8 -target 8 -classpath "$AJ" -d "$WORK/classes" java/com/instinct/meshmesh/*.java 2> "$WORK/javac.log"; then
    cat "$WORK/javac.log"
    echo "== java failed"
    exit 1
fi
grep -v "bootstrap\|warning" "$WORK/javac.log" || true
$BT/d8 --lib "$AJ" --min-api 23 --output "$WORK/dex" "$WORK/classes/com/instinct/meshmesh/"*.class
echo "== package"
(cd "$WORK/dex" && zip -q ../base.apk classes.dex)
$BT/zipalign -p -f 4 "$WORK/base.apk" "$WORK/aligned.apk"
export MESH_KS_PASS=$(cat "$KP")
$BT/apksigner sign --ks "$KS" --ks-pass env:MESH_KS_PASS --key-pass env:MESH_KS_PASS --out "$OUT" "$WORK/aligned.apk"
echo "== verify"
$BT/apksigner verify --print-certs "$OUT" | head -2
$BT/aapt2 dump badging "$OUT" | head -2
sha256sum "$OUT"; ls -l "$OUT"
