#!/bin/bash
# Renders every destination in both themes and both languages and asserts what must be true.
set -e
APK=${1:-/downloads/Meshmesh_1.0.apk}
DIR=/tmp/meshmesh-render
rm -rf "$DIR" && mkdir -p "$DIR/www"
python3 - "$APK" "$DIR" <<'PY'
import sys, zipfile
apk, out = sys.argv[1], sys.argv[2]
z = zipfile.ZipFile(apk)
for e in z.infolist():
    if e.filename.startswith('assets/www/'):
        open(out + '/www/' + e.filename[len('assets/www/'):], 'wb').write(z.read(e.filename))
PY
# test fixture only: the shipped index.html has no such script, the app reads stored prefs
cat > "$DIR/www/seed.js" <<'SEEDJS'
(function () {
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('theme')) localStorage.setItem('meshmesh:theme.v1', q.get('theme'));
    if (q.get('lang')) localStorage.setItem('meshmesh:lang.v1', q.get('lang'));
  } catch (e) {}
})();
SEEDJS
python3 - "$DIR" <<'PATCHHTML'
import sys
p = sys.argv[1] + '/www/index.html'
s = open(p).read()
s = s.replace('<link rel="stylesheet" href="app.css">', '<link rel="stylesheet" href="app.css">' + chr(10) + '    <script src="seed.js"></script>')
open(p, 'w').write(s)
PATCHHTML

fail=0
dom() { google-chrome --headless=new --no-sandbox --disable-gpu --user-data-dir="$(mktemp -d)" --virtual-time-budget=6000 --dump-dom "file://$DIR/www/index.html?$1" 2>/dev/null; }
check() { if printf '%s' "$2" | grep -q "$3"; then echo "  ok   $1"; else echo "  FAIL $1 (missing $3)"; fail=1; fi; }

for theme in light dark; do
  for lang in ar en; do
    d=$(dom "theme=$theme&lang=$lang")
    if [ "$lang" = "ar" ]; then want='dir="rtl"'; else want='dir="ltr"'; fi
    check "html $lang" "$d" "$want"
    if [ "$theme" = "dark" ]; then check "dark theme" "$d" 'data-theme="dark"'; fi
    check "nav present" "$d" 'm-nav'
    check "home renders" "$d" 'm-card-hero'
  done
done
d=$(dom "theme=light&lang=ar")
check "brand name" "$d" 'Meshmesh'
check "tagline" "$d" 'اتعلم إنجليزي مع مشمش'
[ "$fail" = 0 ] && echo "RENDER GREEN" || { echo "RENDER RED"; exit 1; }
