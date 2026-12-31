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

/**
 * A greeting that survives a name from another script. An Arabic name inside an
 * English line breaks its own shaping ("Hi معـنم"), so the name is only dropped
 * into the sentence when it shares the interface's script; otherwise the
 * greeting stays neutral and the name is shown on its own line.
 */
const ARABIC = /[\u0600-\u06FF]/;

export function scriptOf(value: string): 'ar' | 'latin' | 'other' {
    if (ARABIC.test(value)) return 'ar';
    if (/[A-Za-z]/.test(value)) return 'latin';
    return 'other';
}

/** Digits in the script of the interface language. */
export function num(value: number | string, lang: Lang = current): string {
    const digits = '٠١٢٣٤٥٦٧٨٩';
    const text = String(value);
    return lang === 'ar' ? text.replace(/[0-9]/g, (d) => digits[Number(d)]) : text;
}

/** The date locale that matches the interface language. */
export function localeOf(lang: Lang = current): string {
    return lang === 'ar' ? 'ar-EG' : 'en-GB';
}

export function firstNameOf(displayName: string): string {
    return displayName.trim().split(/\s+/)[0] || '';
}

export function greetingWithName(displayName: string, lang: Lang = current): { line: string; name: string } {
    const first = firstNameOf(displayName);
    const sameScript = scriptOf(first) === (lang === 'ar' ? 'ar' : 'latin');
    if (!first) return { line: t('أهلاً بيك', 'Welcome back'), name: '' };
    if (!sameScript) return { line: t('أهلاً بيك', 'Welcome back'), name: first };
    return { line: t(`أهلاً ${first}`, `Hi ${first}`), name: '' };
}
