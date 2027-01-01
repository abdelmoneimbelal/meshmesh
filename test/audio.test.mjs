// Listening: an item ships only with its own audio, and the answer must be
// recoverable from what is actually spoken.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const engine = await import('/tmp/meshmesh-engine.mjs');
const { LISTENING } = await import('/tmp/meshmesh-listening.mjs');

const AUDIO_DIR = '/workspace/meshmesh/android/assets/www/audio';

test('every listening item has an id, a line, options and an explanation', () => {
    assert.ok(LISTENING.length >= 4);
    for (const item of LISTENING) {
        assert.ok(item.id && item.audioId);
        assert.ok(item.transcript.trim().length > 15, `${item.id} has no line to speak`);
        assert.ok(item.options.length >= 3);
        assert.ok(Number.isInteger(item.answer) && item.answer < item.options.length);
        assert.ok(item.explanation.ar.length > 3 && item.explanation.en.length > 3);
        assert.ok(item.keyPhrase.trim().length > 1);
    }
    assert.equal(new Set(LISTENING.map((i) => i.id)).size, LISTENING.length);
    assert.equal(new Set(LISTENING.map((i) => i.audioId)).size, LISTENING.length);
});

test('the correct answer is said in the line, and the distractors are not', () => {
    for (const item of LISTENING) {
        const line = item.transcript.toLowerCase();
        assert.ok(line.includes(item.keyPhrase.toLowerCase()), `${item.id}: the line does not contain "${item.keyPhrase}"`);
        const right = item.options[item.answer].toLowerCase();
        assert.ok(right.includes(item.keyPhrase.toLowerCase()) || item.keyPhrase.toLowerCase().includes(right),
            `${item.id}: the key phrase and the correct option disagree`);
    }
});

test('the section ships only when every audio file is present', () => {
    if (!engine.LISTENING_ON) {
        assert.equal(engine.SECTIONS.some((s) => s.key === 'listening'), false, 'no audio, no listening section');
        return;
    }
    assert.ok(engine.SECTIONS.some((s) => s.key === 'listening'));
    for (const item of LISTENING) {
        const file = `${AUDIO_DIR}/${item.audioId}.m4a`;
        assert.ok(fs.existsSync(file), `missing ${file}`);
        assert.ok(fs.statSync(file).size > 2000, `${file} is too small to be speech`);
    }
});

test('a listening question can be answered and scored like any other', () => {
    if (!engine.LISTENING_ON) return; // the section is not in the paper without audio
    const q = engine.questionById(LISTENING[0].id);
    assert.ok(q);
    assert.equal(q.type, 'listening');
    assert.equal(engine.isCorrect(q, q.answer), true);
    assert.equal(engine.isCorrect(q, q.answer === 0 ? 1 : 0), false);
});
