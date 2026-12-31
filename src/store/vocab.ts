/**
 * Vocabulary lookup: search and filters over the words the package ships.
 *
 * Everything is a pure function over a list, so the library, the review screen
 * and the tests all agree on what "matches" means. No network is involved: the
 * words are bundled with the app.
 */
import type { Cefr, VocabularyEntry } from '../content/types';

export type Filter = {
    query?: string;
    level?: Cefr | 'all';
    category?: string | 'all';
};

/** Lower case, no surrounding space, and Arabic letters normalised to one shape. */
export function normalise(text: string): string {
    return text
        .toLowerCase()
        .replace(/[\u0622\u0623\u0625]/g, '\u0627')
        .replace(/\u0649/g, '\u064a')
        .replace(/\u0629/g, '\u0647')
        .replace(/[\u064b-\u0652]/g, '')
        .trim();
}

export function searchWords(words: VocabularyEntry[], filter: Filter): VocabularyEntry[] {
    const q = normalise(filter.query || '');
    return words.filter((w) => {
        if (filter.level && filter.level !== 'all' && w.level !== filter.level) return false;
        if (filter.category && filter.category !== 'all' && w.category !== filter.category) return false;
        if (!q) return true;
        const haystack = [w.word, w.meaning.ar, w.example, w.category, w.level].map(normalise);
        return haystack.some((h) => h.includes(q));
    });
}

export function categoriesOf(words: VocabularyEntry[]): { name: string; count: number }[] {
    const map = new Map<string, number>();
    for (const w of words) map.set(w.category, (map.get(w.category) || 0) + 1);
    return Array.from(map.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function levelsOf(words: VocabularyEntry[]): { level: Cefr; count: number }[] {
    const order: Cefr[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const map = new Map<Cefr, number>();
    for (const w of words) map.set(w.level, (map.get(w.level) || 0) + 1);
    return order.filter((l) => map.has(l)).map((level) => ({ level, count: map.get(level) || 0 }));
}
