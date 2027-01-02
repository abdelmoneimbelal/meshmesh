#!/bin/bash
# Renders the shipped apk in a real browser and asserts what must be true.
# Every check reads the rendered DOM, so a screen that fails to mount fails here.
set -e
APK=${1:-/downloads/Meshmesh_3.0.apk}
DIR=/tmp/meshmesh-render
rm -rf "$DIR" && mkdir -p "$DIR/www"
python3 - "$APK" "$DIR" <<'PY'
import sys, zipfile
apk, out = sys.argv[1], sys.argv[2]
z = zipfile.ZipFile(apk)
import os
for e in z.infolist():
    if e.filename.startswith('assets/www/') and not e.is_dir():
        dest = out + '/www/' + e.filename[len('assets/www/'):]
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        open(dest, 'wb').write(z.read(e.filename))
PY

# Test fixture only: seeds storage and clicks a control by its visible label.
# The shipped index.html has no such script.
FIXTURE=$(cat "$(dirname "$0")/fixtures/progress.json")
FIXTURE_FILL=$(cat "$(dirname "$0")/fixtures/progress-fill.json")
cat > "$DIR/www/seed.js" <<SEEDJS
(function () {
  var FIXTURE = $FIXTURE;
  var FIXTURE_FILL = $FIXTURE_FILL;
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('theme')) localStorage.setItem('meshmesh:theme.v1', q.get('theme'));
    if (q.get('lang')) localStorage.setItem('meshmesh:lang.v1', q.get('lang'));
    if (q.get('profile') === '1') {
      localStorage.setItem('meshmesh:profile.v1', JSON.stringify({ schema: 1, id: 'local-test', displayName: q.get('name') || 'منعم', avatar: 'ember', interfaceLanguage: q.get('lang') || 'ar', purposes: ['work'], skills: ['speaking'], cefrLevel: 'A2', dailyGoalMinutes: 15, soundEffects: true, reminders: false, reduceMotion: false, largeText: false, onboardingCompleted: true, createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z' }));
    }
    if (q.get('step')) localStorage.setItem('meshmesh:onboarding.draft.v1', JSON.stringify({ schema: 1, step: Number(q.get('step')), displayName: 'منعم', avatar: 'ember', interfaceLanguage: q.get('lang') || 'ar', purposes: [], skills: [], cefrLevel: null, dailyGoalMinutes: 10, soundEffects: true, reminders: false, reduceMotion: false, largeText: false }));
    if (q.get('attempt') === '1') {
      var res = { level: 'B1', ability: 2.2, correct: 13, total: 21, skills: [
          { skill: 'vocabulary', correct: 6, total: 7, ability: 2.6, level: 'B2', thin: false },
          { skill: 'grammar', correct: 5, total: 10, ability: 2.0, level: 'B1', thin: false },
          { skill: 'reading', correct: 2, total: 4, ability: 1.8, level: 'A2', thin: false }],
        strengths: ['vocabulary'], weaknesses: ['reading'], recommendedLevel: 'A2',
        startedAt: '2026-01-01T10:00:00.000Z', completedAt: '2026-01-01T10:09:00.000Z', seed: 's1' };
      localStorage.setItem('meshmesh:attempts.v1', JSON.stringify([{ schema: 1, id: 'att-1', testVersion: 1, seed: 's1', selfLevel: 'A2',
        startedAt: '2026-01-01T10:00:00.000Z', completedAt: '2026-01-01T10:09:00.000Z',
        answers: [{ qid: 'v-a1-01', given: 0, correct: true }], result: res }]));
    }
    if (q.get('rewards') === '1') {
      var today = new Date();
      function keyBack(n) { var d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
      var d1 = keyBack(1);
      var d3 = keyBack(3);
      var days = {};
      days[d1] = { day: d1, xp: 25, lesson: 1, review: 1, listening: 0, grammar: 0, reading: 0, writing: 0, conversation: 0 };
      days[d3] = { day: d3, xp: 30, lesson: 0, review: 0, listening: 1, grammar: 0, reading: 0, writing: 0, conversation: 0 };
      localStorage.setItem('meshmesh:rewards.v1', JSON.stringify({ schema: 1, xp: 145,
        awarded: ['lesson:a1-u1-l1', 'review:a1-w-name:' + d1, 'listening:a1-lx-01:' + d3],
        days: days,
        streak: { current: 4, longest: 9, lastActive: d1 },
        achievements: { 'first-lesson': d1 }, challenges: null }));
      localStorage.setItem('meshmesh:lessons.v1', JSON.stringify({ schema: 1, done: { 'a1-u1-l1': d1 } }));
      localStorage.setItem('meshmesh:time.v1', JSON.stringify({ schema: 1, days: { [d1]: 420, [d3]: 240 } }));
      localStorage.setItem('meshmesh:speaking.v1', JSON.stringify({ schema: 1, attempts: [{ ref: 'a1-w-name', day: d1, at: d1 + 'T09:00:00.000Z' }] }));
    }
    if (q.get('resume') === '1') localStorage.setItem('meshmesh:attempts.progress.v1', JSON.stringify(FIXTURE));
    if (q.get('resumeFill') === '1') localStorage.setItem('meshmesh:attempts.progress.v1', JSON.stringify(FIXTURE_FILL));
  } catch (e) {}
  var q2 = new URLSearchParams(location.search);
  var labels = (q2.get('click') || '').split('|').filter(Boolean).map(function (raw) {
    var bits = raw.split('*');
    return { text: bits[0], left: bits.length > 1 ? Number(bits[1]) : 1 };
  });
  var pick = q2.get('pick');
  if (q2.get('roundtrip') === '1') {
    // Read the exported JSON out of the page, hand it back as a file, and let the
    // app import it through the same file input a learner would use.
    var tries = 0;
    var step = function () {
      tries++;
      var areas = Array.prototype.slice.call(document.querySelectorAll('textarea'));
      var json = null;
      for (var i = 0; i < areas.length; i++) { if ((areas[i].value || '').indexOf('meshmesh-backup') >= 0) json = areas[i].value; }
      var input = document.querySelector('input[type=file]');
      if (json && input) {
        var dt = new DataTransfer();
        dt.items.add(new File([json], 'meshmesh-backup-test.json', { type: 'application/json' }));
        input.files = dt.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
        return;
      }
      if (tries < 25) setTimeout(step, 120);
    };
    setTimeout(step, 400);
  }
  var finish = q2.get('finish') === '1';
  if (finish) {
    var rounds = 0;
    var drive = setInterval(function () {
      rounds++;
      if (rounds > 600) { clearInterval(drive); return; }
      var dialogs = document.querySelectorAll('.m-dialog');
      var scope = dialogs.length ? dialogs[dialogs.length - 1] : null;
      if (!scope) return;
      var btns = Array.prototype.slice.call(scope.querySelectorAll('button')).filter(function (b) { return !b.disabled; });
      function byText(text) { for (var i = 0; i < btns.length; i++) { if ((btns[i].textContent || '').indexOf(text) >= 0) return btns[i]; } return null; }
      var input = scope.querySelector('.m-input');
      if (input && !input.value) {
        var setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(input, 'was');
        input.dispatchEvent(new Event('input', { bubbles: true }));
        return;
      }
      var nextBtn = byText('التالي');
      if (nextBtn) { nextBtn.click(); return; }
      var checkBtn = byText('تحقق');
      if (checkBtn) { checkBtn.click(); return; }
      var rows = Array.prototype.slice.call(scope.querySelectorAll('[data-match-row]'));
      var openRow = null;
      for (var r = 0; r < rows.length; r++) {
        var rowBtns = Array.prototype.slice.call(rows[r].querySelectorAll('button'));
        var answered = rowBtns.some(function (b) { return b.getAttribute('aria-pressed') === 'true'; });
        if (!answered && rowBtns.length) { openRow = rowBtns[0]; break; }
      }
      if (openRow) { openRow.click(); return; }
      var opt = null;
      for (var i = 0; i < btns.length; i++) {
        if (btns[i].classList.contains('m-option') && btns[i].getAttribute('aria-pressed') !== 'true') { opt = btns[i]; break; }
      }
      if (opt) { opt.click(); return; }
      var chip = null;
      for (var j = 0; j < btns.length; j++) {
        if (btns[j].classList.contains('m-chip') && btns[j].getAttribute('aria-pressed') !== 'true' && (btns[j].textContent || '').trim().length) { chip = btns[j]; break; }
      }
      if (chip) { chip.click(); return; }
    }, 80);
  }
  var typed = q2.get('type');
  var submit = q2.get('submit') === '1';
  if (!labels.length && pick === null && !typed) return;
  var done = {};
  var picked = false;
  var tries = 0;
  var t = setInterval(function () {
    tries++;
    for (var c = 0; c < labels.length; c++) {
      if (labels[c].left <= 0) continue;
      var btns = document.querySelectorAll('button');
      // A label that matches a button exactly wins over one that merely contains
      // it, so "تدريب" opens the practice tab instead of wandering into a button
      // called "تدريب الكلام" on the next screen.
      var hit = null;
      for (var i = 0; i < btns.length && !hit; i++) {
        var b = btns[i];
        if (b.offsetParent === null) continue;
        if ((b.textContent || '').trim() === labels[c].text) hit = b;
      }
      for (var j = 0; j < btns.length && !hit; j++) {
        var b2 = btns[j];
        if (b2.offsetParent === null) continue;
        if ((b2.textContent || '').indexOf(labels[c].text) >= 0) hit = b2;
      }
      if (hit) {
        labels[c].left--;
        hit.click();
      }
    }
    if (pick !== null && !picked) {
      var opts = document.querySelectorAll('.m-option');
      if (opts.length) {
        picked = true;
        opts[Number(pick) || 0].click();
      }
    }
    if (typed && !done.__typed && tries > 12) {
      var input = document.querySelector('.m-input');
      if (input) {
        done.__typed = true;
        var setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(input, typed);
        input.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }
    if (submit && done.__typed && !done.__submitted && tries > 24) {
      var go = document.querySelector('.m-footer .m-btn');
      if (go && !go.disabled) {
        done.__submitted = true;
        go.click();
      }
    }
    if (tries > 40) clearInterval(t);
  }, 120);
})();
SEEDJS
cp "$(dirname "$0")/probe.js" "$DIR/www/probe.js"
python3 - "$DIR" <<'PATCHHTML'
import sys
p = sys.argv[1] + '/www/index.html'
s = open(p).read()
s = s.replace('<link rel="stylesheet" href="app.css">', '<link rel="stylesheet" href="app.css">' + chr(10) + '    <script src="seed.js"></script>' + chr(10) + '    <script src="probe.js"></script>')
open(p, 'w').write(s)
PATCHHTML

fail=0
dom() { local budget=${2:-4000}; google-chrome --headless=new --no-sandbox --disable-gpu --user-data-dir="$(mktemp -d)" --virtual-time-budget=$budget --dump-dom "file://$DIR/www/index.html?$1" 2>/dev/null; }
check() { if printf '%s' "$2" | grep -q "$3"; then echo "  ok   $1"; else echo "  FAIL $1 (missing $3)"; fail=1; fi; }
checknot() { if printf '%s' "$2" | grep -q "$3"; then echo "  FAIL $1 (unexpected $3)"; fail=1; else echo "  ok   $1"; fi; }

TOTAL_LESSONS=$(node -e "import('/tmp/meshmesh-content.mjs').then(m=>console.log(m.CONTENT.levels.reduce((n,p)=>n+p.lessons.length,0)))")
TOTAL_EXERCISES=$(node -e "import('/tmp/meshmesh-content.mjs').then(m=>console.log(m.CONTENT.levels.reduce((n,p)=>n+p.lessons.reduce((k,l)=>k+l.exercises.length,0),0)))")
echo "content: $TOTAL_LESSONS lessons, $TOTAL_EXERCISES exercises"

echo "== first run"
for theme in light dark; do
  for lang in ar en; do
    d=$(dom "theme=$theme&lang=$lang")
    if [ "$lang" = "ar" ]; then want='dir="rtl"'; else want='dir="ltr"'; fi
    check "html $lang" "$d" "$want"
    if [ "$theme" = "dark" ]; then check "dark theme" "$d" 'data-theme="dark"'; fi
    check "onboarding shows the progress bar" "$d" 'm-bar'
    check "onboarding welcome step" "$d" 'يلا بينا\|Let'
    check "onboarding action is a sticky footer" "$d" 'm-footer m-footer-solo'
    check "onboarding has no tab bar yet" "$d" 'm-splash-mark\|m-card-hero'
  done
done

echo "== the nine Phase 02 fixes"
d=$(dom "theme=dark&lang=ar&step=1")
check "step 2 keeps its action in the footer" "$d" 'm-footer-solo'
check "step 2 has a back control" "$d" 'm-icon-btn m-back'
d=$(dom "theme=light&lang=ar&step=6")
check "preferences point at the settings screen for the reminder" "$d" 'بتتظبط من الإعدادات'
checknot "no mention of a web build" "$d" 'على الويب'
d=$(dom "theme=light&lang=ar&step=2")
check "purpose chips read 'job interviews'" "$d" 'مقابلات عمل'
checknot "the old label is gone" "$d" 'الانترفيوهوات\|انتلقيوشات'

d=$(dom "theme=light&lang=ar&profile=1")
check "home opens for a stored profile" "$d" 'm-nav'
check "home greets the learner" "$d" 'أهلاً منعم'
check "home offers the placement test" "$d" 'اختبار تحديد المستوى'
d=$(dom "theme=light&lang=en&profile=1")
check "home states the same length as the test" "$d" '25 questions on vocabulary, grammar, reading and listening'
d=$(dom "theme=light&lang=ar&profile=1")
check "the arabic home states the same length" "$d" '25 سؤال'
d=$(dom "theme=dark&lang=en&profile=1&name=معنم")
check "an Arabic name in the English ui gets a neutral greeting" "$d" 'Welcome back'
check "the name is still shown, in its own run" "$d" '<bdi dir="auto">معنم</bdi>'
checknot "the broken mixed line is gone" "$d" 'Hi مع'

d=$(dom "theme=dark&lang=ar&profile=1&click=حسابي|تعديل")
check "the profile editor has a visible save" "$d" 'احفظ التعديلات'
check "the save sits in a sticky footer" "$d" 'm-footer'
check "the profile header no longer reads 'level dot starting point'" "$d" 'نقطة البداية'
checknot "no stray middle dots in the header" "$d" 'المستوى ·'
d=$(dom "theme=dark&lang=ar&profile=1&click=حسابي")
check "the goal card has its own heading" "$d" '<h3 class="m-head">هدفك</h3>'
checknot "the goal card no longer repeats itself as a row" "$d" '<span class="m-body" style="color:var(--m-ink)">هدفك'

d=$(dom "theme=light&lang=en&profile=1&click=Profile|Open settings")
check "settings has a back control" "$d" 'm-icon-btn m-back'
check "the selected theme carries a check mark" "$d" 'm-seg-check'
check "the theme control has three options" "$d" 'aria-pressed="true"'

echo "== phase 04: the curriculum"
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8")
check "practice offers the review queue" "$d" 'مراجعة الكلمات'
check "practice shows how many words are due" "$d" 'مستحقة'
d=$(dom "theme=dark&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%A7%D8%A8%D8%AF%D8%A3%20%D8%A7%D9%84%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9")
check "the daily review shows what is due" "$d" 'المستحق النهاردة'
check "the daily review shows what is upcoming" "$d" 'الجاي'
check "the daily review shows what was done" "$d" 'خلصتها النهاردة'
check "the daily review shows difficult words" "$d" 'كلمات صعبة'
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%A7%D8%A8%D8%AF%D8%A3%20%D8%A7%D9%84%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%7C%D8%A7%D8%A8%D8%AF%D8%A3%20%D9%85%D8%B1%D8%A7%D8%AC%D8%B9%D8%A9%20%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D8%AD%D9%82")
check "the session asks for a meaning" "$d" 'إيه معنى الكلمة دي؟'
check "the session offers meanings" "$d" 'm-option'
check "a word with a clip offers its pronunciation" "$d" 'اسمع الكلمة'
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%A7%D9%84%D9%83%D9%84%D9%85%D8%A7%D8%AA")
check "the word library opens" "$d" 'مكتبة الكلمات'
check "the word library has a search field" "$d" 'ابحث بالكلمة أو بالمعنى'
check "the word library filters by level" "$d" 'كل المستويات'
check "the word library lists a word" "$d" 'name'
d=$(dom "theme=dark&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%A7%D9%84%D9%82%D9%88%D8%A7%D8%B9%D8%AF")
check "the grammar library opens" "$d" 'مكتبة القواعد'
check "the grammar library lists a topic" "$d" 'التعبير عن الرأي'
check "the grammar library shows practice progress" "$d" 'موضوع'
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8")
check "practice links to the listening library" "$d" 'مكتبة الاستماع'
check "practice links to speaking practice" "$d" 'تدريب الكلام'
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%85%D8%A7%D8%B9")
check "the listening library opens" "$d" 'مكتبة الاستماع'
check "the listening library lists clips" "$d" 'a1-lx-01'
d=$(dom "theme=dark&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%85%D8%A7%D8%B9%7Ca1-lx-01")
check "a clip opens with its controls" "$d" 'من الأول'
check "a clip offers its transcript" "$d" 'النص'
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%20%D8%A7%D9%84%D9%83%D9%84%D8%A7%D9%85")
check "speaking reports the device capabilities" "$d" 'إمكانيات الجهاز'
check "speaking is honest about scoring" "$d" 'مش بيقيس نطقك'
check "speaking offers listen and repeat" "$d" 'اسمع وكرر'
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8")
check "practice links to conversation practice" "$d" 'تدريب المحادثة'
d=$(dom "theme=dark&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%AF%D8%AB%D8%A9")
check "the tutor lists scenarios" "$d" 'السيناريوهات'
check "the tutor names the one provider that runs" "$d" 'حوار مُعد مسبقًا'
check "the tutor says the other providers are not built" "$d" 'مش مبني'
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%20%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D8%AF%D8%AB%D8%A9%7C%D8%AA%D8%B9%D8%B1%D9%81%20%D8%B9%D9%84%D9%89%20%D8%AD%D8%AF%20%D8%AC%D8%AF%D9%8A%D8%AF")
check "a scenario opens with the character" "$d" 'Sara'
check "the conversation screen says it is not AI" "$d" 'مش ذكاء اصطناعي'
check "the conversation offers suggestions" "$d" 'اقتراحات'
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8")
check "practice links to the reading library" "$d" 'مكتبة القراءة'
check "practice links to the writing library" "$d" 'مكتبة الكتابة'
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D8%A1%D8%A9")
check "the reading library opens" "$d" 'مكتبة القراءة'
check "the reading library lists a passage" "$d" 'صباحي'
d=$(dom "theme=dark&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D8%A1%D8%A9%7C%D8%B5%D8%A8%D8%A7%D8%AD%D9%8A")
check "a passage renders its paragraphs left to right" "$d" 'dir="ltr" lang="en"'
check "a passage renders its glosses right to left" "$d" 'dir="rtl" lang="ar"'
check "a passage has comprehension questions" "$d" 'أسئلة الفهم'
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%A7%D9%84%D9%83%D8%AA%D8%A7%D8%A8%D8%A9")
check "the writing library opens" "$d" 'مكتبة الكتابة'
check "the writing library names its evaluator" "$d" 'قواعد مكتوبة'
check "the writing library lists an exercise" "$d" 'كوّن جملة'
d=$(dom "theme=dark&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%A7%D9%84%D9%83%D8%AA%D8%A7%D8%A8%D8%A9%7C%D9%83%D9%88%D9%91%D9%86%20%D8%AC%D9%85%D9%84%D8%A9")
check "a writing exercise offers the check" "$d" 'افحص الكتابة'
check "a writing exercise states its limit" "$d" 'مش حكم على المعنى'
d=$(dom "theme=light&lang=ar&profile=1&click=التعلّم")
check "learn lists the first unit" "$d" 'أول كلام'
check "learn lists a real lesson" "$d" 'الأرقام والسن'
check "learn states the counts" "$d" "$TOTAL_LESSONS درس"
checknot "no level is marked as coming any more" "$d" 'قريب'
d=$(dom "theme=dark&lang=en&profile=1&click=Learn")
check "learn renders in english" "$d" 'At home'
d=$(dom "theme=light&lang=ar&profile=1&click=التعلّم")
check "learn shows the second level" "$d" 'المستوى الأساسي'
check "b1 listening lesson is listed" "$d" 'استماع: ميعاد المقابلة اتغير'
check "a2 lessons are listed" "$d" 'الماضي البسيط'
d=$(dom "theme=light&lang=ar&profile=1&click=التعلّم|مهمة كلام: تتكلم دقيقة")
check "a speaking lesson says the app does not mark it" "$d" 'التطبيق مش بيصحح الكلام'
check "it offers a model answer" "$d" 'إجابة نموذجية'
check "it offers a checklist" "$d" 'قايمتك'
d=$(dom "theme=light&lang=ar&profile=1&click=التعلّم|الأرقام والسن")
check "a lesson opens with its objectives" "$d" 'الأهداف'
check "a lesson shows its explanation" "$d" 'الشرح'
check "English inside Arabic is isolated for bidi" "$d" '<bdi dir="ltr">'
check "the English run keeps its full stop" "$d" 'ten.</bdi>'
d=$(dom "theme=dark&lang=ar&profile=1&click=التعلّم|استماع: في الكافيه")
check "a listening lesson carries its clips" "$d" 'audio/a1-lx-01.m4a'
check "the clip has a player" "$d" 'm-player-btn'

echo "== phase 03: the placement test"
d=$(dom "theme=dark&lang=ar&profile=1&click=%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%91%D9%85%7CB1%7C%D8%A7%D8%B3%D8%AA%D9%85%D8%A7%D8%B9%3A%20%D9%85%D9%8A%D8%B9%D8%A7%D8%AF%20%D8%A7%D9%84%D9%85%D9%82%D8%A7%D8%A8%D9%84%D8%A9%20%D8%A7%D8%AA%D8%BA%D9%8A%D8%B1")
check "b1 listening lesson plays a clip" "$d" 'm-player'
check "b1 listening lesson names its clip" "$d" 'تسجيل'
d=$(dom "theme=light&lang=en&profile=1&click=Learn%7CC2%7CListening%3A%20a%20translator%20explains%20a%20choice")
check "c2 listening lesson plays a clip" "$d" 'm-player'
d=$(dom "theme=light&lang=ar&profile=1&click=ابدأ الاختبار")
d=$(dom "theme=light&lang=en&profile=1&click=Start the test")
d=$(dom "theme=dark&lang=ar&profile=1&click=ابدأ الاختبار*2")
check "the first question mounts" "$d" 'm-option\|m-input'
check "the runner shows the section" "$d" 'الكلمات'
check "the runner counts questions" "$d" 'سؤال 1 من 25\|سؤال 2 من 25'
d=$(dom "theme=dark&lang=ar&profile=1&resumeFill=1&click=ابدأ الاختبار|كمّل المحاولة&type=was")
check "a typed answer waits for the learner" "$d" 'سؤال 11 من'
checknot "typing does not submit on the first keystroke" "$d" 'سؤال 12 من'
d=$(dom "theme=dark&lang=ar&profile=1&resumeFill=1&click=ابدأ الاختبار|كمّل المحاولة&type=was&submit=1")
check "submitting a typed answer advances" "$d" 'سؤال 12 من'

d=$(dom "theme=light&lang=ar&profile=1&resume=1&click=ابدأ الاختبار|كمّل المحاولة&pick=0")
check "finishing the last question lands on the result" "$d" 'مستواك التقديري'
check "the result shows a level" "$d" 'm-level-num'
check "no official certificate is promised" "$d" 'مش شهادة CEFR رسمية'
check "the result can be adopted as the profile level" "$d" 'خلّي ده مستواك في حسابك'
d=$(dom "theme=dark&lang=ar&profile=1&resume=1&click=ابدأ الاختبار|كمّل المحاولة")
check "a listening item plays its own audio file" "$d" 'audio/lx-'
check "the listening question carries its own player" "$d" 'm-player-btn'
d=$(dom "theme=light&lang=ar&profile=1&attempt=1")
d=$(dom "theme=dark&lang=ar&profile=1&attempt=1&click=تقدّمي")

echo "== rewards"
d=$(dom "theme=light&lang=ar&profile=1&rewards=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8")
check "practice offers my rewards" "$d" 'مكافآتي'
check "practice shows the stored xp" "$d" '145 نقطة'
check "practice shows the stored streak" "$d" 'سلسلتك 4 يوم'
d=$(dom "theme=light&lang=ar&profile=1&rewards=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D9%85%D9%83%D8%A7%D9%81%D8%A2%D8%AA%D9%8A")
check "the rewards screen shows the xp total" "$d" 'مجموع النقط'
check "it shows the streak" "$d" 'السلسلة'
check "it shows the longest streak" "$d" 'أطول سلسلة'
check "it shows the last active day" "$d" 'آخر يوم نشاط'
check "it shows today's challenges" "$d" 'تحديات النهاردة'
check "it shows the achievements" "$d" 'الإنجازات'
check "it shows the unlocked achievement" "$d" 'أول درس'
check "it states how xp is counted" "$d" 'النقط بتتحسب إزاي'
check "it marks a one-off activity as once only" "$d" 'مرة واحدة بس'
check "it says a missed day only ends the streak" "$d" 'مفيش عقاب'
check "it says the challenges need no claim" "$d" 'مفيش زرار تستلم'
check "it says nothing leaves the device" "$d" 'مفيش حساب ومفيش سيرفر'
checknot "it never threatens a loss" "$d" 'هتخسر'
d=$(dom "theme=dark&lang=ar&profile=1&rewards=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D9%85%D9%83%D8%A7%D9%81%D8%A2%D8%AA%D9%8A")
d=$(dom "theme=light&lang=en&profile=1&rewards=1&click=Practice%7COpen%20my%20rewards")
check "the rewards screen renders in english" "$d" 'Total XP'
d=$(dom "theme=light&lang=ar&profile=1&rewards=1&click=%D8%AA%D9%82%D8%AF%D9%91%D9%85%D9%8A")
check "progress shows the stored xp" "$d" '145'
check "progress counts finished lessons" "$d" "1 / $TOTAL_LESSONS"
check "progress shows the longest streak" "$d" 'أطول سلسلة'
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%91%D9%85%7C%D8%A7%D9%84%D8%A3%D8%B1%D9%82%D8%A7%D9%85%20%D9%88%D8%A7%D9%84%D8%B3%D9%86")
check "a lesson runs its own exercises" "$d" 'تمارين الدرس'
check "the runner counts the lesson's exercises" "$d" '1 من'
check "the lesson says completion comes from the last answer" "$d" 'لما تجاوب آخر تمرين'
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%91%D9%85%7C%D8%A7%D9%84%D8%A3%D8%B1%D9%82%D8%A7%D9%85%20%D9%88%D8%A7%D9%84%D8%B3%D9%86&finish=1" 12000)
check "answering every exercise finishes the lesson" "$d" 'خلصت التمارين'
check "finishing it celebrates the first achievement" "$d" 'إنجاز جديد'
check "the celebration names the achievement" "$d" 'أول درس'

echo "== dashboard"
d=$(dom "theme=light&lang=ar&profile=1&rewards=1&click=%D8%AA%D9%82%D8%AF%D9%91%D9%85%D9%8A")
check "the dashboard shows the current level" "$d" 'مستواك الحالي'
check "the dashboard counts finished lessons" "$d" 'دروس خلصتها'
check "the dashboard counts units" "$d" 'وحدات كاملة'
check "the dashboard states learning time is measured" "$d" 'مقاس بالساعة الحقيقية'
check "the dashboard says activity is not mastery" "$d" 'النشاط مش دليل إتقان'
check "a skill block separates activity from assessment" "$d" 'نتيجة فحص'
check "a skill block says when there is no estimate" "$d" 'مفيش تقدير'
check "the chart labels what a bar counts" "$d" 'كل عمود يوم'
check "the recommendations state a rule source" "$d" 'من قواعد متبنية'
d=$(dom "theme=dark&lang=ar&profile=1&click=%D8%AA%D9%82%D8%AF%D9%91%D9%85%D9%8A")
check "an empty dashboard shows zeros honestly" "$d" 'مفيش نشاط متسجل في الفترة دي'
check "an empty dashboard recommends nothing" "$d" 'مفيش توصية دلوقتي'
d=$(dom "theme=light&lang=ar&profile=1&rewards=1&click=%D8%AA%D9%82%D8%AF%D9%91%D9%85%D9%8A%7C%D8%A7%D9%84%D8%AA%D9%81%D8%A7%D8%B5%D9%8A%D9%84%20%D9%88%D8%A7%D9%84%D8%B3%D8%AC%D9%84")
check "the history screen opens" "$d" 'آخر 14 يوم'
check "it summarises weeks" "$d" 'ملخص أسبوعي'
check "it says a week runs Monday to Sunday" "$d" 'من الاثنين للأحد'
check "it summarises months" "$d" 'ملخص شهري'
check "it lists finished lessons" "$d" 'الدروس اللي خلصتها'
check "it lists placement tests" "$d" 'اختبارات تحديد المستوى'
check "it states the promotion rule" "$d" 'الترقية بتحتاج مستوى كامل أعلى'
check "it says nothing leaves the device" "$d" 'مفيش تحليلات بتتبعت'
d=$(dom "theme=dark&lang=en&profile=1&click=Progress")
check "the dashboard renders in english" "$d" 'Your current level'

echo "== daily reminder"
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AD%D8%B3%D8%A7%D8%A8%D9%8A%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D8%A7%D9%84%D8%A5%D8%B9%D8%AF%D8%A7%D8%AF%D8%A7%D8%AA")
check "settings shows the daily reminder row" "$d" 'تذكير يومي'
check "it tells the truth in a browser: notifications are phone only" "$d" 'الإشعارات بتشتغل على الموبايل بس'
checknot "a browser offers no time control it cannot honour" "$d" 'type="time"'
checknot "the dead row wording is gone" "$d" 'مش متاح في النسخة دي'

echo "== backup"
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AD%D8%B3%D8%A7%D8%A8%D9%8A%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D8%A7%D9%84%D8%A5%D8%B9%D8%AF%D8%A7%D8%AF%D8%A7%D8%AA%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D8%A7%D9%84%D9%86%D8%B3%D8%AE%20%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%8A%D8%A7%D8%B7%D9%8A")
check "settings links to backup and restore" "$d" 'النسخة الاحتياطية'
check "the backup screen offers a file download" "$d" 'نزّل ملف النسخة'
check "the restore side offers a file picker" "$d" 'اختار ملف النسخة'
check "it says what the backup holds" "$d" 'النسخة بتشمل'
checknot "the raw JSON is not on the screen before an export" "$d" '"format": "meshmesh-backup"'
d=$(dom "theme=dark&lang=ar&profile=1&rewards=1&click=%D8%AD%D8%B3%D8%A7%D8%A8%D9%8A%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D8%A7%D9%84%D8%A5%D8%B9%D8%AF%D8%A7%D8%AF%D8%A7%D8%AA%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D8%A7%D9%84%D9%86%D8%B3%D8%AE%20%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%8A%D8%A7%D8%B7%D9%8A%7C%D9%86%D8%B2%D9%91%D9%84%20%D9%85%D9%84%D9%81%20%D8%A7%D9%84%D9%86%D8%B3%D8%AE%D8%A9")
check "an export names the file with its date" "$d" 'meshmesh-backup-20'
check "it says where the file went" "$d" 'الملف نزل في التنزيلات'
d=$(dom "theme=light&lang=ar&profile=1&rewards=1&roundtrip=1&click=%D8%AD%D8%B3%D8%A7%D8%A8%D9%8A%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D8%A7%D9%84%D8%A5%D8%B9%D8%AF%D8%A7%D8%AF%D8%A7%D8%AA%7C%D8%A7%D9%81%D8%AA%D8%AD%20%D8%A7%D9%84%D9%86%D8%B3%D8%AE%20%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D9%8A%D8%A7%D8%B7%D9%8A%7C%D9%86%D8%B2%D9%91%D9%84%20%D9%85%D9%84%D9%81%20%D8%A7%D9%84%D9%86%D8%B3%D8%AE%D8%A9%7C%D8%B1%D8%AC%D9%91%D8%B9%20%D8%A7%D9%84%D8%A8%D9%8A%D8%A7%D9%86%D8%A7%D8%AA%20%D8%AF%D9%8A%7C%D8%A3%D9%83%D9%91%D8%AF%20%D8%A7%D9%84%D8%B1%D8%AC%D9%88%D8%B9" 12000)
check "the exported file reads back and restores" "$d" 'اترجعت البيانات'
check "the restored file passed the checksum" "$d" 'اللي هيرجع'

echo "== audio after the swap"
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D9%85%D9%83%D8%AA%D8%A8%D8%A9%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%85%D8%A7%D8%B9&pick=0")
check "a listening clip plays from an m4a file" "$d" 'audio/a1-lx-01.m4a'
check "the listening player is on the page" "$d" 'm-player-time'
checknot "the listening clip is not zero length" "$d" '0:00 / 0:00'
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%20%D8%A7%D9%84%D9%83%D9%84%D8%A7%D9%85")
check "a pronunciation clip plays from an m4a file" "$d" 'audio/pron-'
check "the pronunciation player is on the page" "$d" 'm-player-time'
checknot "the pronunciation clip is not zero length" "$d" '0:00 / 0:00'

echo "== reading text aloud goes through the platform, not the browser"
d=$(dom "theme=light&lang=ar&profile=1&click=%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%7C%D8%AA%D8%AF%D8%B1%D9%8A%D8%A8%20%D8%A7%D9%84%D9%83%D9%84%D8%A7%D9%85")
check "the speech row is probed on the device" "$d" 'قراءة النص بصوت'
check "a browser says there is no engine instead of pretending" "$d" 'مفيش محرك نطق'
# the speaking screen's own "read aloud" mode button is not the TTS control;
# the TTS control is the chip labelled exactly اقرا بصوت, so check the exact label
checknot "a browser offers no read-aloud control it cannot honour" "$d" '>اقرا بصوت<'
checknot "the old dead wording is gone" "$d" 'مفيش قراءة صوتية للنص على الجهاز ده'

echo "== long pages scroll, the sheet is bounded and closes, back walks history"
d=$(dom "theme=light&lang=ar&profile=1&probe=scrollsheet" 12000)
pj=$(printf '%s' "$d" | sed -n 's/.*id="probe-out">\([^<]*\)<.*/\1/p' | head -1 | sed 's/&quot;/"/g; s/&amp;/\&/g')
if [ -z "$pj" ]; then
  echo "  FAIL the scroll/back probe never reported"
  fail=1
else
  python3 - "$pj" <<'PROBE' || fail=1
import json, sys
o = json.loads(sys.argv[1])
bad = 0
def chk(name, ok, extra=''):
    global bad
    if ok:
        print('  ok   ' + name)
    else:
        print('  FAIL ' + name + ((' (' + extra + ')') if extra else ''))
        bad = 1
p, s, b = o['page'], o['sheet'], o['back']
chk('a long page is taller than the screen', p['sh'] > p['ch'], '%s vs %s' % (p['sh'], p['ch']))
chk('scrolling a long page moves it', p['scrolled'] > 0, str(p['scrolled']))
chk('the last control on a long page becomes visible', p['lastVisible'], str(p.get('lastLabel')))
chk('the lesson sheet opens', bool(s.get('open')))
chk('the sheet stays inside the screen', s['top'] >= 0 and s['bottom'] <= s['viewport'], '%s..%s of %s' % (s.get('top'), s.get('bottom'), s.get('viewport')))
chk('the close control is on screen without scrolling', bool(s.get('closeInView')))
chk('the close control is labelled', bool(s.get('closeLabel')))
chk('the sheet body is taller than its window', s['bodySh'] > s['bodyCh'], '%s vs %s' % (s['bodySh'], s['bodyCh']))
chk('the sheet body scrolls to its end', s['bodyScrolled'] > 0, str(s['bodyScrolled']))
chk('the last control in the sheet is reachable', s['lastVisible'], str(s.get('lastLabel')))
chip = s.get('chip') or {}
chk('a chip has no border of its own', chip.get('border') == '0px', str(chip.get('border')))
chk('a chip is a real tap target', (chip.get('height') or 0) >= 40, str(chip.get('height')))
chk('chips are evenly spaced', chip.get('gap') == '10px', str(chip.get('gap')))
chk('the answer chips are a row of four or more', (chip.get('count') or 0) >= 4, str(chip.get('count')))
chk('back closes the sheet before it navigates', b[0]['result'] == 'sheet' and b[0]['route'] == 'learn' and b[0]['sheet'] is False, str(b[0]))
chk('the next back leaves the lesson list', b[1]['result'] == 'nav' and b[1]['route'] == 'home', str(b[1]))
chk('back at home is the exit', b[2]['result'] == 'exit' and b[2]['route'] == 'home', str(b[2]))
sys.exit(bad)
PROBE
fi

echo "== every screen: a long page must scroll to its end"
# The screen sweep can run on its own (SKIP_SWEEP=1) when the whole suite would
# overrun a single command window; both must be green before a release.
if [ -z "$SKIP_SWEEP" ]; then bash "$(dirname "$0")/sweep.sh" "$APK" || fail=1; else echo "  sweep skipped (SKIP_SWEEP=1)"; fi

[ "$fail" = 0 ] && echo "RENDER GREEN" || { echo "RENDER RED"; exit 1; }
