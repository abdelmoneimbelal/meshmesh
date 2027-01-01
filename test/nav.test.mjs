// The app's own history: sheets first, then screens, and the app only leaves
// from home. The rules are pure, so they are tested without a browser.
import test from 'node:test';
import assert from 'node:assert/strict';

const nav = () => import('/tmp/meshmesh-nav.mjs');

test('the app starts at home', async () => {
    const { startStack, currentRoute } = await nav();
    assert.deepEqual(startStack(null), ['home']);
    assert.deepEqual(startStack('home'), ['home']);
    assert.equal(currentRoute(startStack(null)), 'home');
});

test('a notification entry keeps home underneath, so back does not leave', async () => {
    const { startStack, currentRoute, popRoute } = await nav();
    const stack = startStack('practice');
    assert.deepEqual(stack, ['home', 'practice']);
    assert.equal(currentRoute(stack), 'practice');
    const back = popRoute(stack);
    assert.equal(back.exited, false);
    assert.equal(currentRoute(back.stack), 'home');
});

test('each screen is one step back', async () => {
    const { pushRoute, popRoute, currentRoute } = await nav();
    let stack = ['home'];
    for (const route of ['practice', 'vocabulary', 'grammar']) stack = pushRoute(stack, route);
    assert.deepEqual(stack, ['home', 'practice', 'vocabulary', 'grammar']);
    const one = popRoute(stack);
    assert.equal(currentRoute(one.stack), 'vocabulary');
    const two = popRoute(one.stack);
    assert.equal(currentRoute(two.stack), 'practice');
    const three = popRoute(two.stack);
    assert.equal(currentRoute(three.stack), 'home');
    assert.equal(three.exited, false);
});

test('going where he already is adds no step', async () => {
    const { pushRoute } = await nav();
    const stack = pushRoute(['home', 'learn'], 'learn');
    assert.deepEqual(stack, ['home', 'learn']);
});

test('back at home is the only exit', async () => {
    const { popRoute } = await nav();
    assert.equal(popRoute(['home']).exited, true);
    assert.deepEqual(popRoute(['home']).stack, ['home']);
});

test('a tab is a root move with home underneath', async () => {
    const { tabStack, popRoute, currentRoute } = await nav();
    assert.deepEqual(tabStack('home'), ['home']);
    const learn = tabStack('learn');
    assert.deepEqual(learn, ['home', 'learn']);
    assert.equal(popRoute(learn).exited, false);
    // from a deep screen, the tab does not leave a trail of old screens
    const deep = tabStack('progress');
    assert.equal(deep.length, 2);
    assert.equal(currentRoute(popRoute(deep).stack), 'home');
});

test('a long chain never exits before home', async () => {
    const { startStack, pushRoute, popRoute, currentRoute } = await nav();
    let stack = startStack('learn');
    for (let i = 0; i < 12; i++) stack = pushRoute(stack, i % 2 ? 'vocabulary' : 'grammar');
    let presses = 0;
    while (!popRoute(stack).exited && presses < 40) {
        stack = popRoute(stack).stack;
        presses++;
    }
    assert.ok(presses >= 12, 'every screen was a step back');
    assert.equal(currentRoute(stack), 'home');
});
