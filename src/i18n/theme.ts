/** Light, dark, or whatever the phone is doing. One owner, one attribute. */
import { useEffect, useState } from 'react';

export type Theme = 'system' | 'light' | 'dark';
const KEY = 'meshmesh:theme.v1';
let current: Theme = 'system';
const listeners = new Set<() => void>();

export function isDark(theme: Theme = current): boolean {
    if (theme === 'dark') return true;
    if (theme === 'light') return false;
    try {
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
        return false;
    }
}

function apply() {
    const el = document.documentElement;
    if (current === 'system') delete el.dataset.theme;
    else el.dataset.theme = current;
}

export function setTheme(next: Theme) {
    current = next;
    try {
        window.localStorage.setItem(KEY, next);
    } catch {
        /* the choice just will not survive a restart */
    }
    apply();
    listeners.forEach((f) => f());
}

export function initTheme(): Theme {
    try {
        const raw = window.localStorage.getItem(KEY);
        if (raw === 'light' || raw === 'dark' || raw === 'system') current = raw;
    } catch {
        /* default to the phone */
    }
    apply();
    return current;
}

export function useTheme(): Theme {
    const [snap, setSnap] = useState<Theme>(current);
    useEffect(() => {
        const f = () => setSnap(current);
        listeners.add(f);
        return () => {
            listeners.delete(f);
        };
    }, []);
    return snap;
}
