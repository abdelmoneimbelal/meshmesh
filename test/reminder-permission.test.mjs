// The notification row must report the system's current answer, not the one it
// heard at startup: a granted permission showed up as blocked on a real phone.
import test from 'node:test';
import assert from 'node:assert/strict';

let answer = { enabled: false, hour: 9, minute: 0, permission: 'denied' };
const bridge = {
    status: () => JSON.stringify(answer),
    enable: () => JSON.stringify(answer),
    disable: () => JSON.stringify(answer),
    openSettings: () => {},
};
globalThis.window = { MeshmeshReminder: bridge };

const m = await import('/tmp/meshmesh-reminder-native.mjs');

test('the row asks the shell again instead of reusing the first answer', () => {
    answer = { enabled: false, hour: 9, minute: 0, permission: 'denied' };
    assert.equal(m.nativeStatus({ hour: 9, minute: 0 }).permission, 'denied');
    answer = { enabled: false, hour: 9, minute: 0, permission: 'granted' };
    assert.equal(m.nativeStatus({ hour: 9, minute: 0 }).permission, 'granted');
});

test('with the system allowing it, the toggle reports the reminder on', () => {
    answer = { enabled: true, hour: 20, minute: 15, permission: 'granted' };
    const s = m.enableReminder(20, 15, 'title', 'body', { hour: 9, minute: 0 });
    assert.equal(s.permission, 'granted');
    assert.equal(s.enabled, true);
    assert.equal(s.hour, 20);
    assert.equal(s.minute, 15);
});

test('a screen with no bridge never claims the permission is granted', () => {
    const saved = globalThis.window;
    globalThis.window = {};
    const s = m.nativeStatus({ hour: 9, minute: 0 });
    assert.equal(s.available, false);
    assert.equal(s.permission, 'unknown');
    globalThis.window = saved;
});
