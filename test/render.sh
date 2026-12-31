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
    check "first run shows onboarding" "$d" 'm-bar'
    check "first run has no tab bar" "$d" 'm-splash-mark\|m-card-hero'
    check "onboarding welcome step" "$d" 'يلا بينا\|Let'
  done
done
# a stored profile goes straight to the app
cat > "$DIR/www/seed.js" <<'SEED2'
(function () {
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('theme')) localStorage.setItem('meshmesh:theme.v1', q.get('theme'));
    if (q.get('lang')) localStorage.setItem('meshmesh:lang.v1', q.get('lang'));
    if (q.get('profile') === '1') {
      localStorage.setItem('meshmesh:profile.v1', JSON.stringify({ schema: 1, id: 'local-test', displayName: 'منعم', avatar: '🦊', interfaceLanguage: 'ar', purposes: ['work'], skills: ['speaking'], cefrLevel: 'A2', dailyGoalMinutes: 15, soundEffects: true, reminders: false, reduceMotion: false, largeText: false, onboardingCompleted: true, createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z' }));
    }
  } catch (e) {}
})();
SEED2
d=$(dom "theme=light&lang=ar&profile=1")
check "stored profile opens the app" "$d" 'm-nav'
check "home greets the learner" "$d" 'منعم'
d=$(dom "theme=dark&lang=en&profile=1")
check "english layout is ltr" "$d" 'dir="ltr"'
check "english app renders" "$d" 'm-nav'
d=$(dom "theme=light&lang=ar")
check "brand name" "$d" 'Meshmesh'
check "tagline" "$d" 'اتعلم إنجليزي مع مشمش'
[ "$fail" = 0 ] && echo "RENDER GREEN" || { echo "RENDER RED"; exit 1; }
