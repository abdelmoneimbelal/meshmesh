/**
 * Starting over.
 *
 * One place wipes the phone, and it refuses to do anything without the exact
 * word the learner had to type. A stray call cannot empty their progress, and
 * nothing stale is left behind: every key the app owns goes, so the next launch
 * is the first-run state, not a half-cleared account.
 */
export const RESET_PREFIX = 'meshmesh:';
export const RESET_WORD = 'امسح';

/** Every key this app owns, in a stable order. */
export function storeKeys(): string[] {
    const keys: string[] = [];
    try {
        for (let i = 0; i < localStorage.length; i += 1) {
            const key = localStorage.key(i);
            if (key && key.indexOf(RESET_PREFIX) === 0) keys.push(key);
        }
    } catch {
        return [];
    }
    return keys.sort();
}

/** Removes everything the app keeps. Returns what went. */
export function clearEverything(): string[] {
    const keys = storeKeys();
    for (const key of keys) {
        try {
            localStorage.removeItem(key);
        } catch {
            // A storage that refuses to forget is reported by the caller, which
            // re-reads the keys afterwards.
        }
    }
    return keys;
}

/**
 * The reset the screen calls. The word is the second deliberate step: without
 * it this returns ok false and touches nothing.
 */
export function resetAccount(word: string): { ok: boolean; cleared: string[]; left: string[] } {
    if (String(word).trim() !== RESET_WORD) return { ok: false, cleared: [], left: storeKeys() };
    const cleared = clearEverything();
    return { ok: true, cleared, left: storeKeys() };
}
