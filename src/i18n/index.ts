/**
 * Localisation. The interface language is independent of the learning language:
 * this app teaches English, and the interface can be Arabic or English.
 */
import { useEffect, useState } from 'react';

export type Lang = 'ar' | 'en';

const KEY = 'meshmesh:lang.v1';
let current: Lang = 'ar';
const listeners = new Set<() => void>();

export function t(ar: string, en: string): string {
    return current === 'en' ? en : ar;
}

export function getLang(): Lang {
    return current;
}

export function dirOf(lang: Lang = current): 'rtl' | 'ltr' {
    return lang === 'ar' ? 'rtl' : 'ltr';
}

function apply() {
    const el = document.documentElement;
    el.lang = current;
    el.dir = dirOf();
}

export function setLang(next: Lang) {
    current = next;
    try {
        window.localStorage.setItem(KEY, next);
    } catch {
        /* the choice just will not survive a restart */
    }
    apply();
    listeners.forEach((f) => f());
}

export function initLang(): Lang {
    try {
        const raw = window.localStorage.getItem(KEY);
        if (raw === 'ar' || raw === 'en') current = raw;
    } catch {
        /* default to Arabic */
    }
    apply();
    return current;
}

export function useLang(): Lang {
    const [snap, setSnap] = useState<Lang>(current);
    useEffect(() => {
        const f = () => setSnap(current);
        listeners.add(f);
        return () => {
            listeners.delete(f);
        };
    }, []);
    return snap;
}
