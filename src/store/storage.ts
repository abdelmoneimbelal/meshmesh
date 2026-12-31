/**
 * Local persistence. One module owns the keys, the schema version and every
 * failure mode: a corrupt value is set aside instead of crashing the app, and a
 * missing value is a first run rather than an error.
 */

export const SCHEMA = 1;

export type ReadResult<T> = { value: T | null; reason: 'ok' | 'missing' | 'corrupt' | 'stale' };

function safeGet(key: string): string | null {
    try {
        return window.localStorage.getItem(key);
    } catch {
        return null;
    }
}

function safeSet(key: string, value: string): boolean {
    try {
        window.localStorage.setItem(key, value);
        return true;
    } catch {
        return false;
    }
}

export function readJson<T>(key: string, validate: (v: unknown) => v is T): ReadResult<T> {
    const raw = safeGet(key);
    if (raw === null) return { value: null, reason: 'missing' };
    let parsed: unknown;
    try {
        parsed = JSON.parse(raw);
    } catch {
        quarantine(key, raw);
        return { value: null, reason: 'corrupt' };
    }
    if (!validate(parsed)) {
        quarantine(key, raw);
        return { value: null, reason: 'corrupt' };
    }
    return { value: parsed, reason: 'ok' };
}

/** Keep the broken value under a separate key so nothing is silently destroyed. */
function quarantine(key: string, raw: string) {
    try {
        window.localStorage.setItem(`${key}.broken.${Date.now()}`, raw);
        window.localStorage.removeItem(key);
    } catch {
        /* nothing else we can do, and the caller still gets null */
    }
}

export function writeJson(key: string, value: unknown): boolean {
    try {
        return safeSet(key, JSON.stringify(value));
    } catch {
        return false;
    }
}

export function remove(key: string) {
    try {
        window.localStorage.removeItem(key);
    } catch {
        /* already gone */
    }
}
