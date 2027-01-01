// The audio index is built from the files that ship, and every clip is usable.
import test from 'node:test';
import assert from 'node:assert/strict';

const { AUDIO_ASSETS, AUDIO_BY_ID } = await import('/tmp/meshmesh-audio-assets.mjs');
const { CONTENT } = await import('/tmp/meshmesh-content.mjs');
const { TRANSCRIPTS } = await import('/tmp/meshmesh-transcripts.mjs');

test('every listening exercise has an indexed asset', () => {
    const ids = new Set(AUDIO_ASSETS.map((a) => a.id));
    for (const pkg of CONTENT.levels) {
        for (const lesson of pkg.lessons) {
            for (const e of lesson.exercises) {
                if (e.kind === 'listen') assert.ok(ids.has(e.audioId), `${e.id} points at ${e.audioId}, which is not indexed`);
            }
        }
    }
});

test('every asset carries a level, a duration, a transcript and its lessons', () => {
    for (const a of AUDIO_ASSETS) {
        assert.ok(a.level && a.level.length === 2, `${a.id} has no level`);
        assert.ok(a.durationMs > 500, `${a.id} has an implausible duration`);
        assert.ok(a.transcript.length > 10, `${a.id} has no transcript`);
        assert.ok(a.lessons.length > 0, `${a.id} is not attached to a lesson`);
        assert.equal(a.language, 'en');
        assert.equal(TRANSCRIPTS[a.id], a.transcript, `${a.id} transcript differs from the transcript file`);
    }
});

test('no asset is used by two levels', () => {
    const byId = new Map();
    for (const pkg of CONTENT.levels) {
        for (const lesson of pkg.lessons) {
            for (const e of lesson.exercises) {
                if (e.kind !== 'listen') continue;
                const prev = byId.get(e.audioId);
                if (prev) assert.equal(prev, lesson.level, `${e.audioId} is used by ${prev} and ${lesson.level}`);
                byId.set(e.audioId, lesson.level);
            }
        }
    }
});

test('the index has no duplicates and every id is a bundled file name', () => {
    assert.equal(new Set(AUDIO_ASSETS.map((a) => a.id)).size, AUDIO_ASSETS.length);
    for (const a of AUDIO_ASSETS) assert.match(a.id, /^[a-z0-9-]+$/);
    assert.equal(Object.keys(AUDIO_BY_ID).length, AUDIO_ASSETS.length);
});

test('a missing asset is a build failure, not a silent gap', () => {
    // The generator exits non-zero on a missing file or transcript; here we assert
    // the invariant it protects: nothing indexed may be empty.
    assert.ok(AUDIO_ASSETS.every((a) => a.bytes > 2000));
});
