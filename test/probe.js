/* Test fixture only: measures scrolling and drives the back button, then writes
   the result into the page so the harness can assert on it. */
(function () {
  var q = new URLSearchParams(location.search);
  var mode = q.get('probe');
  if (mode !== 'scrollsheet' && mode !== 'scroll' && mode !== 'sheet' && mode !== 'sheetchips') return;
  var out = { page: {}, sheet: {}, back: [] };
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
  /** The last block of page content, reachable means: above the floating nav. */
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
  function back(step) {
    var result = window.__meshBack ? window.__meshBack() : 'missing';
    out.back.push({ step: step, result: result, route: route(), sheet: !!sheet() });
  }
  function finish() {
    var d = document.createElement('div');
    d.id = 'probe-out';
    d.textContent = JSON.stringify(out);
    document.body.appendChild(d);
  }
  var doc = document.documentElement;
  if (mode === 'sheet' || mode === 'sheetchips') {
    // open the lesson sheet, then park it where the frame should look
    setTimeout(function () { clickText('التعلّم'); }, 600);
    setTimeout(function () { clickText('الوصف والجو'); }, 1500);
    setTimeout(function () {
      var b = body();
      if (!b) return;
      if (mode === 'sheet') { b.scrollTop = b.scrollHeight; return; }
      var row = document.querySelector('.m-chips');
      if (row) row.scrollIntoView({ block: 'center' });
      else b.scrollTop = b.scrollHeight;
    }, 2300);
    return;
  }
  if (mode === 'scroll') {
    // one screen: does the page itself scroll, and is its last control reachable
    setTimeout(function () {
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
      finish();
    }, 900);
    return;
  }
  function backStep(name) {
    var res = window.__meshBack ? window.__meshBack() : 'missing';
    setTimeout(function () {
      out.back.push({ step: name, result: res, route: route(), sheet: !!sheet() });
    }, 250);
  }
  var steps = [
    [600, function () { clickText('التعلّم'); }],
    [1300, function () {
      // a long page scrolls the document itself
      out.page.route = route();
      out.page.sh = doc.scrollHeight;
      out.page.ch = doc.clientHeight;
      window.scrollTo(0, doc.scrollHeight);
      out.page.scrolled = Math.round(window.scrollY || doc.scrollTop || 0);
      var tail = pageTail();
      out.page.lastLabel = tail ? (tail.textContent || '').trim().slice(0, 24) : null;
      out.page.lastVisible = tail ? aboveNav(tail) : false;
      window.scrollTo(0, 0);
    }],
    [1900, function () { clickText('الوصف والجو'); }],
    [2700, function () {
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
      // the chip system: one edge at most, a real tap target, even spacing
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
    }],
    [3300, function () { backStep('first'); }],
    [3800, function () { backStep('second'); }],
    [4300, function () { backStep('third'); }],
    [4800, function () { finish(); }]
  ];
  steps.forEach(function (s) { setTimeout(s[1], s[0]); });
})();
