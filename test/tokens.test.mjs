// No raw colours anywhere except the token file and the mascot artwork.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

function walk(dir) {
    const out = [];
    for (const name of readdirSync(dir)) {
        const p = join(dir, name);
        if (statSync(p).isDirectory()) out.push(...walk(p));
        else if (/\.(ts|tsx)$/.test(p)) out.push(p);
    }
    return out;
}

const ALLOW = new Set(['src/brand/mascot.tsx']);

test('screens and components use tokens, never literal colours', () => {
    const bad = [];
    for (const f of walk('src')) {
        if (ALLOW.has(f)) continue;
        const src = readFileSync(f, 'utf8');
        for (const m of src.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) bad.push(`${f}: ${m[0]}`);
    }
    assert.deepEqual(bad, []);
});

test('the token file defines both themes', () => {
    const css = readFileSync('src/ds/tokens.css', 'utf8');
    for (const key of ['--m-canvas', '--m-surface', '--m-ink', '--m-brand', '--m-line']) {
        const light = new RegExp(`${key}:\\s*[^;]+;`).test(css);
        assert.ok(light, `${key} missing`);
    }
    assert.ok(/html\[data-theme="dark"\]/.test(css), 'no dark block');
    const darkBlock = css.slice(css.indexOf('html[data-theme="dark"]'));
    for (const key of ['--m-canvas', '--m-surface', '--m-ink', '--m-brand']) {
        assert.ok(new RegExp(`${key}:`).test(darkBlock), `${key} not set for dark`);
    }
});
