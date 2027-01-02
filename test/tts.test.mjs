// Reading aloud: the text is split by script so each run gets its own language.
import test from 'node:test';
import assert from 'node:assert/strict';

const tts = () => import('/tmp/meshmesh-tts.mjs');
const caps = () => import('/tmp/meshmesh-caps.mjs');

test('an Arabic sentence with an English word becomes two runs', async () => {
    const { splitRuns } = await tts();
    const runs = splitRuns('أنا بتكلم عربي وI learn English كل يوم.');
    assert.equal(runs.length, 3);
    assert.equal(runs[0].lang, 'ar');
    assert.equal(runs[1].lang, 'en');
    assert.equal(runs[2].lang, 'ar');
    assert.ok(runs[1].text.includes('learn English'));
});

test('an English sentence stays one run', async () => {
    const { splitRuns } = await tts();
    const runs = splitRuns('The book is on the table.');
    assert.equal(runs.length, 1);
    assert.equal(runs[0].lang, 'en');
});

test('numbers and punctuation stay with the run they follow', async () => {
    const { splitRuns } = await tts();
    const runs = splitRuns('عندي 25 سنة، وI have two brothers.');
    assert.equal(runs[0].lang, 'ar');
    assert.ok(runs[0].text.includes('25'));
    assert.equal(runs[1].lang, 'en');
});

test('empty and whitespace text queues nothing', async () => {
    const { splitRuns } = await tts();
    assert.deepEqual(splitRuns('   '), []);
    assert.deepEqual(splitRuns(''), []);
});

test('without the shell, nothing claims to be available', async () => {
    const { ttsStatus, canSpeak } = await tts();
    assert.equal(ttsStatus(), null);
    assert.equal(canSpeak(null).ok, false);
    assert.equal(canSpeak(null).reason, 'no-engine');
});

test('the capability row follows the engine, not the browser', async () => {
    const { probe } = await caps();
    const noEngine = probe({ audio: {}, nativeTts: { engine: false, ready: false, arabic: false, english: false } });
    const noArabic = probe({ audio: {}, nativeTts: { engine: true, ready: true, arabic: false, english: true } });
    const ready = probe({ audio: {}, nativeTts: { engine: true, ready: true, arabic: true, english: true } });
    const pick = (list) => list.find((c) => c.key === 'tts');
    assert.equal(pick(noEngine).state, 'unsupported');
    assert.equal(pick(noArabic).state, 'blocked');
    assert.equal(pick(ready).state, 'available');
    // a browser with speechSynthesis but no shell must not claim the feature
    assert.equal(pick(probe({ audio: {}, speechSynthesis: {}, nativeTts: null })).state, 'unsupported');
});
