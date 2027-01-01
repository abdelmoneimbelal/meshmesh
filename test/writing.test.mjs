// The writing evaluator: only what the exercise declares, and nothing invented.
import test from 'node:test';
import assert from 'node:assert/strict';

function makeStorage() {
    const map = new Map();
    return {
        getItem: (k) => (map.has(k) ? map.get(k) : null),
        setItem: (k, v) => map.set(k, String(v)),
        removeItem: (k) => map.delete(k),
        key: (i) => Array.from(map.keys())[i] ?? null,
        get length() {
            return map.size;
        },
    };
}

globalThis.window = { localStorage: makeStorage() };

const { WRITINGS } = await import('/tmp/meshmesh-writings.mjs');
const { PASSAGES } = await import('/tmp/meshmesh-readings.mjs');
const ev = await import('/tmp/meshmesh-writing-eval.mjs');
const evaluators = await import('/tmp/meshmesh-writing-evaluators.mjs');
const store = await import('/tmp/meshmesh-practice-store.mjs');
const { splitBidi } = await import('/tmp/meshmesh-bidi.mjs');

const byId = (id) => WRITINGS.find((w) => w.id === id);

test('an accepted wording passes, whatever the punctuation or case', () => {
    const ex = byId('wr-a1-build');
    const r = ev.evaluateWriting(ex, '  i DRINK tea in the morning!  ');
    assert.equal(r.checks[0].ok, true);
    assert.equal(r.score, 1);
});

test('a wrong order fails the accepted check', () => {
    const r = ev.evaluateWriting(byId('wr-a1-build'), 'tea I drink in the morning');
    assert.equal(r.checks[0].ok, false);
    assert.ok(r.checks[0].detail.en.includes('accepted'));
});

test('keywords report exactly which word is missing', () => {
    const r = ev.evaluateWriting(byId('wr-b1-rewrite'), 'I have worked here for 2020.');
    const kw = r.checks.find((c) => c.label.en === 'the word since');
    assert.equal(kw.ok, false);
    assert.ok(kw.detail.en.includes('since'));
});

test('a declared pattern is tested, and an undeclared dimension is not mentioned', () => {
    const r = ev.evaluateWriting(byId('wr-b1-correct'), "She doesn't like coffee.");
    assert.ok(r.checks.every((c) => c.ok));
    const labels = r.checks.map((c) => c.label.en);
    assert.ok(!labels.includes('meaning'));
    assert.ok(!labels.some((l) => l.includes('style')));
});

test('length checks count words and sentences for real', () => {
    const r = ev.evaluateWriting(byId('wr-a2-short'), 'I woke up.');
    const words = r.checks.find((c) => c.label.en === 'length');
    assert.equal(words.ok, false);
    assert.equal(r.wordCount, 3);
    assert.equal(r.sentenceCount, 1);
});

test('an Arabic answer is refused rather than scored as bad English', () => {
    const r = ev.evaluateWriting(byId('wr-a1-build'), 'أنا بشرب شاي الصبح');
    assert.equal(r.refused, true);
    assert.equal(r.score, 0);
    assert.ok(r.notes[0].en.includes('Arabic'));
});

test('an empty answer checks nothing and says so', () => {
    const r = ev.evaluateWriting(byId('wr-b1-email'), '   ');
    assert.equal(r.score, 0);
    assert.ok(r.notes[0].en.includes('no text'));
});

test('the score is passed checks over declared checks', () => {
    const ex = byId('wr-b1-email');
    const text = 'Dear Sir, I am writing to report a problem. Yours sincerely, Omar';
    const r = ev.evaluateWriting(ex, text);
    const passed = r.checks.filter((c) => c.ok).length;
    assert.equal(r.score, passed / ex.checks.length);
});

test('every model answer passes its own exercise', () => {
    for (const ex of WRITINGS) {
        const r = ev.evaluateWriting(ex, ex.model);
        assert.equal(r.score, 1, `${ex.id}: its own model scores ${r.score} (${r.checks.filter((c) => !c.ok).map((c) => c.label.en).join(', ')})`);
    }
});

test('one evaluator is available and it is the rule-based one', () => {
    const available = evaluators.EVALUATORS.filter((e) => e.available);
    assert.equal(available.length, 1);
    assert.equal(available[0].kind, 'rule-based');
    assert.equal(evaluators.ACTIVE_EVALUATOR.kind, 'rule-based');
    for (const e of evaluators.EVALUATORS) assert.ok(e.reason.ar && e.reason.en);
});

test('the evaluator abstraction is what the screen would call', () => {
    const r = evaluators.ACTIVE_EVALUATOR.evaluate(byId('wr-a1-build'), 'I drink tea in the morning.');
    assert.equal(r.score, 1);
});

test('reading passages are English only, so no paragraph mixes directions', () => {
    for (const p of PASSAGES) {
        for (const para of p.paragraphs) {
            assert.ok(!/[\u0600-\u06FF]/.test(para), `${p.id} has Arabic inside a passage paragraph`);
            const runs = splitBidi(para);
            assert.equal(runs.length, 1, `${p.id} splits into ${runs.length} runs`);
            assert.equal(runs[0].latin, true);
            assert.equal(runs[0].text, para.trim());
        }
    }
});

test('a passage keeps its trailing punctuation inside the English run', () => {
    const p = PASSAGES[0];
    const runs = splitBidi(p.paragraphs[0]);
    assert.ok(runs[0].text.endsWith('.'), 'the full stop belongs to the English run');
});

test('Arabic blocks in the reading content carry Arabic and no stray Latin-only text', () => {
    for (const p of PASSAGES) {
        assert.ok(/[\u0600-\u06FF]/.test(p.title.ar));
        assert.ok(/[\u0600-\u06FF]/.test(p.topic.ar));
        for (const o of p.objectives) assert.ok(/[\u0600-\u06FF]/.test(o.ar));
        for (const v of p.vocabulary) {
            assert.match(v.word, /^[A-Za-z][A-Za-z '-]*$/);
            assert.ok(/[\u0600-\u06FF]/.test(v.meaning.ar));
            assert.ok(p.paragraphs.join(' ').toLowerCase().includes(v.word.toLowerCase().split(' ')[0]), `${p.id}: gloss ${v.word} is not in the passage`);
        }
    }
});

test('every passage has questions with a valid answer key and an explanation', () => {
    for (const p of PASSAGES) {
        assert.ok(p.questions.length >= 3, `${p.id} has too few questions`);
        assert.ok(p.minutes > 0);
        assert.ok(p.objectives.length >= 1);
        for (const q of p.questions) {
            assert.ok(q.options.length >= 3);
            assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${q.id} answer out of range`);
            assert.ok(q.explanation.ar && q.explanation.en);
        }
    }
});

test('every writing exercise declares checks, a model and an objective', () => {
    for (const ex of WRITINGS) {
        assert.ok(ex.checks.length >= 1, `${ex.id} declares no checks`);
        assert.ok(ex.model.trim(), `${ex.id} has no model`);
        assert.ok(ex.objective.ar && ex.objective.en);
        assert.ok(ex.instructions.ar && ex.instructions.en);
        if (ex.kind === 'missing') assert.ok(ex.bank && ex.bank.length >= 2, `${ex.id} needs a word bank`);
    }
});

test('reading and writing progress persists, drafts included, and can be cleared', () => {
    let state = store.emptyPractice();
    state = store.recordReading(state, 'rd-a1-morning', [0, 0, 0], 3, 3, '2027-01-01T08:00:00.000Z');
    state = store.recordWriting(state, 'wr-a1-build', 'I drink tea in the morning.', 1, 1, 1, '2027-01-01T08:10:00.000Z');
    state = store.setDraft(state, 'wr-b1-email', 'Dear Sir,');
    assert.equal(store.savePractice(state), true);
    const loaded = store.loadPractice();
    assert.equal(loaded.reading.length, 1);
    assert.equal(loaded.writing.length, 1);
    assert.equal(loaded.drafts['wr-b1-email'], 'Dear Sir,');
    assert.deepEqual(store.readingDone(loaded), ['rd-a1-morning']);
    assert.deepEqual(store.writingDone(loaded), ['wr-a1-build']);
    const cleared = store.clearDraft(loaded, 'wr-b1-email');
    assert.equal(cleared.drafts['wr-b1-email'], undefined);
    assert.equal(store.clearPractice().reading.length, 0);
    assert.equal(store.loadPractice().writing.length, 0);
});

test('corrupt practice data is set aside rather than crashing', () => {
    window.localStorage.setItem(store.PRACTICE_KEY, '{"schema":1,"reading":[{"id":""}],"writing":[],"drafts":{}}');
    assert.equal(store.loadPractice().reading.length, 0);
});
