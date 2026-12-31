// The capability probe says what the device can do, and never claims more.
import test from 'node:test';
import assert from 'node:assert/strict';

const c = await import('/tmp/meshmesh-caps.mjs');

const base = { audio: function Audio() {}, speechSynthesis: {}, secureContext: false };

test('playback is available when the webview can play audio', () => {
    const caps = c.probe(base);
    assert.equal(c.stateOf(caps, 'playback').state, 'available');
});

test('recording is unsupported when the microphone is not exposed', () => {
    const caps = c.probe(base);
    assert.equal(c.stateOf(caps, 'recording').state, 'unsupported');
});

test('recording is blocked, not available, on a non-secure origin', () => {
    const caps = c.probe({ ...base, mediaDevices: { getUserMedia: () => {} }, mediaRecorder: function MediaRecorder() {} });
    assert.equal(c.stateOf(caps, 'recording').state, 'blocked');
});

test('recording is available only with a microphone, a recorder and a secure context', () => {
    const caps = c.probe({ ...base, secureContext: true, mediaDevices: { getUserMedia: () => {} }, mediaRecorder: function MediaRecorder() {} });
    assert.equal(c.stateOf(caps, 'recording').state, 'available');
});

test('speech recognition is reported unsupported when the API is absent', () => {
    const caps = c.probe(base);
    assert.equal(c.stateOf(caps, 'recognition').state, 'unsupported');
    assert.ok(c.stateOf(caps, 'recognition').detail.ar.length > 10);
});

test('every capability carries a plain reason', () => {
    for (const cap of c.probe(base)) assert.ok(cap.detail && cap.detail.ar.length > 5 && cap.detail.en.length > 5, `${cap.key} has no reason in one language`);
});
