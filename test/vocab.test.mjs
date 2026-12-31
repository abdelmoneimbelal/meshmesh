// Vocabulary search and filters: offline, case-insensitive, Arabic-tolerant.
import test from 'node:test';
import assert from 'node:assert/strict';

const { CONTENT } = await import('/tmp/meshmesh-content.mjs');
const v = await import('/tmp/meshmesh-vocab.mjs');
const words = CONTENT.levels.flatMap((p) => p.vocabulary);

test('the package ships words to search', () => {
    assert.ok(words.length >= 100);
});

test('an empty filter returns everything', () => {
    assert.equal(v.searchWords(words, {}).length, words.length);
});

test('search matches the English word regardless of case', () => {
    const hits = v.searchWords(words, { query: 'TICKET' });
    assert.ok(hits.some((w) => w.word === 'ticket'));
});

test('search matches the Arabic meaning', () => {
    const target = words.find((w) => w.word === 'ticket');
    const hits = v.searchWords(words, { query: target.meaning.ar.slice(0, 3) });
    assert.ok(hits.some((w) => w.id === target.id));
});

test('search matches the example sentence', () => {
    const hits = v.searchWords(words, { query: 'My name is Omar' });
    assert.ok(hits.some((w) => w.word === 'name'));
});

test('search ignores Arabic diacritics and letter variants', () => {
    const target = words.find((w) => w.meaning.ar.includes('ا'));
    assert.ok(target, 'a word with an alef exists');
    const q = target.meaning.ar.replace(/ا/g, 'أ').slice(0, 3);
    assert.ok(v.searchWords(words, { query: q }).length > 0);
});

test('the level filter narrows to one level', () => {
    const hits = v.searchWords(words, { level: 'B1' });
    assert.ok(hits.length > 0);
    assert.ok(hits.every((w) => w.level === 'B1'));
});

test('the category filter combines with a query', () => {
    const cat = v.categoriesOf(words)[0].name;
    const hits = v.searchWords(words, { category: cat });
    assert.ok(hits.length > 0);
    assert.ok(hits.every((w) => w.category === cat));
    assert.ok(v.searchWords(words, { category: cat, query: 'zzzz' }).length === 0);
});

test('levels are listed in order with counts that add up', () => {
    const levels = v.levelsOf(words);
    assert.deepEqual(levels.map((l) => l.level), ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
    assert.equal(levels.reduce((n, l) => n + l.count, 0), words.length);
});

test('categories are listed with counts that add up', () => {
    const cats = v.categoriesOf(words);
    assert.equal(cats.reduce((n, c) => n + c.count, 0), words.length);
    assert.ok(cats.length >= 5);
});
