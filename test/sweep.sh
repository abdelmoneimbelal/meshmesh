#!/bin/bash
# Every screen, on the shipped package: a page taller than the screen must
# scroll to its end and show its last control. A screen that is shorter than the
# screen has nothing to prove, and says so.
set -e
APK=${1:?usage: sweep.sh <apk>}
DIR=/tmp/meshmesh-sweep
rm -rf "$DIR" && mkdir -p "$DIR/www"
python3 - "$APK" "$DIR" <<'PY'
import sys, zipfile, os
apk, out = sys.argv[1], sys.argv[2]
z = zipfile.ZipFile(apk)
for e in z.infolist():
    if e.filename.startswith('assets/www/') and not e.is_dir():
        dest = out + '/www/' + e.filename[len('assets/www/'):]
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        open(dest, 'wb').write(z.read(e.filename))
PY
cat > "$DIR/www/sweep-seed.js" <<'SEED'
/* Test fixture only: a finished profile, so each route renders its own screen. */
(function () {
  try {
    var q = new URLSearchParams(location.search);
    localStorage.setItem('meshmesh:theme.v1', q.get('theme') || 'light');
    localStorage.setItem('meshmesh:lang.v1', q.get('lang') || 'ar');
    localStorage.setItem('meshmesh:profile.v1', JSON.stringify({ schema: 1, id: 'local-test', displayName: 'منعم', avatar: 'ember', interfaceLanguage: 'ar', purposes: ['work'], skills: ['speaking'], cefrLevel: 'A2', dailyGoalMinutes: 15, soundEffects: true, reminders: false, reduceMotion: false, largeText: false, onboardingCompleted: true, createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z' }));
    var today = new Date();
    function keyBack(n) { var d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
    var d1 = keyBack(1);
    var days = {};
    days[d1] = { day: d1, xp: 25, lesson: 1, review: 1, listening: 0, grammar: 0, reading: 0, writing: 0, conversation: 0 };
    localStorage.setItem('meshmesh:rewards.v1', JSON.stringify({ schema: 1, xp: 145, awarded: ['lesson:a1-u1-l1', 'review:a1-w-name:' + d1], days: days, streak: { current: 4, longest: 9, lastActive: d1 }, achievements: { 'first-lesson': d1 }, challenges: null }));
    localStorage.setItem('meshmesh:lessons.v1', JSON.stringify({ schema: 1, done: { 'a1-u1-l1': d1 } }));
  } catch (e) {}
})();
SEED
cp "$(dirname "$0")/probe.js" "$DIR/www/probe.js"
python3 - "$DIR" <<'PY'
import sys
p = sys.argv[1] + '/www/index.html'
s = open(p).read()
s = s.replace('<link rel="stylesheet" href="app.css">', '<link rel="stylesheet" href="app.css">' + chr(10) + '    <script src="sweep-seed.js"></script>' + chr(10) + '    <script src="probe.js"></script>')
open(p, 'w').write(s)
PY
fail=0
ROUTES="learn practice progress profile settings grammar vocabulary listening speaking tutor reading writing rewards analytics backup review"
OUT="$DIR/dom"
mkdir -p "$OUT"
printf '%s\n' $ROUTES | xargs -P 6 -I{} bash -c 'google-chrome --headless=new --no-sandbox --disable-gpu --user-data-dir="$(mktemp -d)" --virtual-time-budget=6000 --dump-dom "file://'"$DIR"'/www/index.html?theme=light&lang=ar&profile=1&rewards=1&probe=scroll#{}" > "'"$OUT"'/{}.dom" 2>/dev/null'
for route in $ROUTES; do
  pj=$(sed -n 's/.*id="probe-out">\([^<]*\)<.*/\1/p' "$OUT/$route.dom" | head -1 | sed 's/&quot;/"/g; s/&amp;/\&/g')
  if [ -z "$pj" ]; then echo "  FAIL $route never reported"; fail=1; continue; fi
  line=$(python3 - "$pj" "$route" <<'JUDGE'
import json, sys
o = json.loads(sys.argv[1])['page']
want = sys.argv[2]
bad = 0
if o.get('route') != want:
    print('FAIL %s did not open (route=%s)' % (want, o.get('route'))); bad = 1
elif not o.get('nav'):
    print('FAIL %s rendered onboarding instead of its screen' % want); bad = 1
elif o['sh'] <= o['ch']:
    print('ok   %s fits the screen (%s <= %s)' % (want, o['sh'], o['ch']))
elif o['scrolled'] <= 0:
    print('FAIL %s is taller than the screen but does not scroll (%s > %s)' % (want, o['sh'], o['ch'])); bad = 1
elif not o['lastVisible']:
    print('FAIL %s scrolls but its last block stays out of reach (%s)' % (want, o.get('lastLabel'))); bad = 1
else:
    print('ok   %s scrolls to its end (%s > %s, moved %s, last: %s)' % (want, o['sh'], o['ch'], o['scrolled'], o.get('lastLabel')))
sys.exit(bad)
JUDGE
) || fail=1
  echo "$line"
done
echo "  screens measured: 16"
[ "$fail" = 0 ] && echo "SWEEP GREEN" || { echo "SWEEP RED"; exit 1; }
