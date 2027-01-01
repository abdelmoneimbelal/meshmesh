/* Test fixture only: measures scrolling, the chip system and the back chain, and
   writes the result into the page so the harness can assert on it. Every click
   is retried, because the app shows a splash before the shell is ready. */
(function () {
  var q = new URLSearchParams(location.search);
  var mode = q.get('probe');
  if (['scrollsheet', 'scroll', 'sheet', 'sheetchips'].indexOf(mode) < 0) return;

  var out = { page: {}, sheet: {}, back: [] };
  var doc = document.documentElement;

  function app() { return document.querySelector('.m-app'); }
  function route() { var a = app(); return a ? a.getAttribute('data-route') : null; }
  function sheet() { return document.querySelector('.m-dialog'); }
  function body() { return document.querySelector('.m-dialog-body'); }
  function clickText(text) {
    var bs = document.querySelectorAll('button');
    for (var i = 0; i < bs.length; i++) {
      if ((bs[i].textContent || '').indexOf(text) >= 0 && bs[i].offsetParent !== null) { bs[i].click(); return true; }
    }
    return false;
  }
  function inView(el) {
    var r = el.getBoundingClientRect();
    return r.top >= -1 && r.bottom <= window.innerHeight + 1;
  }
  function pageTail() {
    var screenEl = document.querySelector('.m-screen');
    var kids = screenEl ? screenEl.children : [];
    return kids.length ? kids[kids.length - 1] : null;
  }
  function aboveNav(el) {
    var nav = document.querySelector('.m-nav');
    var limit = nav ? nav.getBoundingClientRect().top : window.innerHeight;
    var r = el.getBoundingClientRect();
    return r.top >= -1 && r.bottom <= limit + 1;
  }
  function measurePage() {
    out.page.route = route();
    out.page.nav = !!document.querySelector('.m-nav');
    out.page.want = (location.hash || '').replace('#', '') || 'home';
    out.page.sh = doc.scrollHeight;
    out.page.ch = doc.clientHeight;
    window.scrollTo(0, doc.scrollHeight);
    out.page.scrolled = Math.round(window.scrollY || doc.scrollTop || 0);
    var tail = pageTail();
    out.page.lastLabel = tail ? (tail.textContent || '').trim().slice(0, 24) : null;
    out.page.lastVisible = tail ? aboveNav(tail) : false;
    window.scrollTo(0, 0);
  }
  function measureSheet() {
    var s = sheet();
    var b = body();
    out.sheet.open = !!s;
    if (s) {
      var r = s.getBoundingClientRect();
      out.sheet.top = Math.round(r.top);
      out.sheet.bottom = Math.round(r.bottom);
      out.sheet.viewport = window.innerHeight;
      var close = s.querySelector('.m-dialog-close');
      out.sheet.closeInView = close ? inView(close) : false;
      out.sheet.closeLabel = close ? close.getAttribute('aria-label') : null;
    }
    if (b) {
      out.sheet.bodySh = b.scrollHeight;
      out.sheet.bodyCh = b.clientHeight;
      b.scrollTop = b.scrollHeight;
      out.sheet.bodyScrolled = Math.round(b.scrollTop);
      var bs = b.querySelectorAll('button');
      var last = bs.length ? bs[bs.length - 1] : null;
      out.sheet.lastLabel = last ? (last.textContent || '').trim().slice(0, 20) : null;
      out.sheet.lastVisible = last ? inView(last) : false;
    }
    var row = document.querySelector('.m-chips');
    var chip = row ? row.querySelector('button') : null;
    if (row && chip) {
      var cs = getComputedStyle(chip);
      out.sheet.chip = {
        border: cs.borderTopWidth,
        radius: cs.borderTopLeftRadius,
        height: Math.round(chip.getBoundingClientRect().height),
        gap: getComputedStyle(row).gap,
        count: row.querySelectorAll('button').length
      };
    }
  }
  function finish() {
    var d = document.createElement('div');
    d.id = 'probe-out';
    d.textContent = JSON.stringify(out);
    document.body.appendChild(d);
  }
  function backStep(name) {
    var res = window.__meshBack ? window.__meshBack() : 'missing';
    setTimeout(function () {
      out.back.push({ step: name, result: res, route: route(), sheet: !!sheet() });
    }, 300);
  }

  if (mode === 'scroll') {
    var ticks0 = 0;
    var wait = setInterval(function () {
      ticks0++;
      if (ticks0 > 60) { clearInterval(wait); finish(); return; }
      if (!document.querySelector('.m-nav')) return;
      clearInterval(wait);
      setTimeout(function () { measurePage(); finish(); }, 250);
    }, 120);
    return;
  }

  if (mode === 'sheet' || mode === 'sheetchips') {
    var s1 = 0;
    var t1 = setInterval(function () {
      s1++;
      if (s1 > 60) { clearInterval(t1); return; }
      if (!document.querySelector('.m-nav')) return;
      clearInterval(t1);
      clickText('التعلّم');
      var s2 = 0;
      var t2 = setInterval(function () {
        s2++;
        if (s2 > 60) { clearInterval(t2); return; }
        if (route() !== 'learn') { if (s2 % 10 === 0) clickText('التعلّم'); return; }
        clearInterval(t2);
        clickText('الوصف والجو');
        var s3 = 0;
        var t3 = setInterval(function () {
          s3++;
          if (s3 > 60) { clearInterval(t3); return; }
          if (!sheet()) { if (s3 % 10 === 0) clickText('الوصف والجو'); return; }
          clearInterval(t3);
          setTimeout(function () {
            var b = body();
            if (b) {
              if (mode === 'sheet') b.scrollTop = b.scrollHeight;
              else {
                var row = document.querySelector('.m-chips');
                if (row) row.scrollIntoView({ block: 'center' });
                else b.scrollTop = b.scrollHeight;
              }
            }
          }, 300);
        }, 120);
      }, 120);
    }, 120);
    return;
  }

  // scrollsheet: measure the page, open the sheet, measure it, then walk back
  var stage = 0;
  var ticks = 0;
  var tick = setInterval(function () {
    ticks++;
    if (ticks > 200) { clearInterval(tick); finish(); return; }
    if (stage === 0) {
      if (!document.querySelector('.m-nav')) return;
      if (route() !== 'learn') { clickText('التعلّم'); return; }
      measurePage();
      stage = 1;
      return;
    }
    if (stage === 1) {
      clickText('الوصف والجو');
      if (sheet()) stage = 2;
      return;
    }
    if (stage === 2) {
      measureSheet();
      stage = 3;
      return;
    }
    if (stage === 3) {
      backStep('first');
      stage = 4;
      return;
    }
    if (stage === 4) {
      if (!out.back.length) return;
      backStep('second');
      stage = 5;
      return;
    }
    if (stage === 5) {
      if (out.back.length < 2) return;
      backStep('third');
      stage = 6;
      return;
    }
    if (stage === 6 && out.back.length >= 3) {
      clearInterval(tick);
      finish();
    }
  }, 120);
})();
