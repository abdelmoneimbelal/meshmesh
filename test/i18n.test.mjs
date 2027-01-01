// Every string the app can show exists in both languages, and neither side is empty.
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

const files = walk('src');
const call = /\bt\(\s*(['"])((?:\\.|(?!\1).)*)\1\s*,\s*(['"])((?:\\.|(?!\3).)*)\3/g;

test('every t() call carries both languages, neither empty', () => {
    let seen = 0;
    const bad = [];
    for (const f of files) {
        const src = readFileSync(f, 'utf8');
        for (const m of src.matchAll(call)) {
            seen += 1;
            if (!m[2].trim() || !m[4].trim()) bad.push(`${f}: ${m[0]}`);
        }
    }
    assert.ok(seen > 60, `expected a real amount of copy, saw ${seen}`);
    assert.deepEqual(bad, []);
});

test('the Arabic side is Arabic where it should be', () => {
    const bad = [];
    for (const f of files) {
        const src = readFileSync(f, 'utf8');
        for (const m of src.matchAll(call)) {
            const ar = m[2];
            const en = m[4];
            const latinOnly = !/[\u0600-\u06FF]/.test(ar);
            // a Latin-only Arabic side is allowed only when both sides are the same Latin word
            if (latinOnly && ar !== en) bad.push(`${f}: ${ar} | ${en}`);
        }
    }
    assert.deepEqual(bad, []);
});

// One numeral system everywhere: Latin digits, in both interface languages.
test('no Arabic-Indic digits are left in the app', () => {
    const bad = [];
    for (const f of files) {
        const src = readFileSync(f, 'utf8');
        for (const m of src.matchAll(/[\u0660-\u0669]/g)) bad.push(`${f}: ${m[0]}`);
    }
    assert.deepEqual(bad, []);
});

test('numbers and dates are written in Latin digits', async () => {
    const i18n = await import('/tmp/meshmesh-i18n.mjs');
    for (const lang of ['ar', 'en']) {
        assert.equal(i18n.num(143, lang), '143');
        const text = i18n.formatDate(new Date(2027, 0, 1), lang);
        assert.match(text, /[0-9]/, `${lang} date has digits`);
        assert.doesNotMatch(text, /[\u0660-\u0669]/, `${lang} date uses Latin digits`);
    }
});
