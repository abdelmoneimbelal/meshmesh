// Bidi: a Latin run inside Arabic prose must carry its own punctuation.
import test from 'node:test';
import assert from 'node:assert/strict';

const { splitBidi } = await import('/tmp/meshmesh-bidi.mjs');

const latin = (t) => splitBidi(t).filter((r) => r.latin).map((r) => r.text);

test('a full stop stays with the English run', () => {
    const runs = latin('الأرقام من واحد لعشرة: one, two, three, four, five, six, seven, eight, nine, ten.');
    assert.equal(runs.length, 1);
    assert.ok(runs[0].endsWith('ten.'), `run ended with "${runs[0].slice(-6)}"`);
});

test('a question mark stays with the English run', () => {
    const runs = latin('سؤال السن ثابت: How old are you? والجواب: I am ten.');
    assert.equal(runs[0], 'How old are you?');
    assert.ok(runs[1].endsWith('ten.'));
});

test('Arabic around the run is kept, in order', () => {
    const runs = splitBidi('بنقول I am twenty-five، والرقم بييجي بعد الفعل.');
    assert.equal(runs[0].latin, false);
    assert.equal(runs[1].latin, true);
    assert.equal(runs[1].text, 'I am twenty-five');
    assert.equal(runs[2].latin, false);
    assert.ok(runs[2].text.startsWith('،'));
});

test('a pure Arabic paragraph has no Latin run', () => {
    assert.equal(latin('الدرس ده للقراءة بس دلوقتي.').length, 0);
});

test('a pure English line is one run', () => {
    const runs = latin('I am from Cairo.');
    assert.deepEqual(runs, ['I am from Cairo.']);
});

test('punctuation-only text is not mistaken for a run', () => {
    assert.equal(latin('...').length, 0);
});
