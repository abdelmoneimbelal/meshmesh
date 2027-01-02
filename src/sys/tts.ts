/**
 * Reading text aloud through the Android engine.
 *
 * The WebView has no speechSynthesis, so the page asks the shell. Text is split
 * into runs by script, and each run is spoken in its own language, so an English
 * word inside an Arabic sentence is not read by an Arabic voice. Nothing here
 * claims a voice exists: the status comes from the engine itself.
 */
export type TtsStatus = {
    /** The shell has an engine object at all. */
    engine: boolean;
    /** The engine finished initialising. */
    ready: boolean;
    arabic: boolean;
    english: boolean;
};

type Bridge = {
    status(): string;
    speak(text: string, language: string): boolean;
    stop(): void;
    openSettings(): void;
};

export type Run = { text: string; lang: 'ar' | 'en' };

const ARABIC = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
const LATIN = /[A-Za-z]/;

function bridge(): Bridge | null {
    if (typeof window === 'undefined') return null;
    const b = (window as unknown as { MeshmeshTts?: Bridge }).MeshmeshTts;
    return b || null;
}

export function ttsStatus(): TtsStatus | null {
    const b = bridge();
    if (!b) return null;
    try {
        const raw = JSON.parse(b.status() || '{}') as Partial<TtsStatus>;
        return {
            engine: raw.engine === true,
            ready: raw.ready === true,
            arabic: raw.arabic === true,
            english: raw.english === true,
        };
    } catch {
        return { engine: false, ready: false, arabic: false, english: false };
    }
}

/** Whether this build can read at all, and in which languages. */
export function canSpeak(status: TtsStatus | null): { ok: boolean; reason: 'no-engine' | 'no-arabic' | null } {
    if (!status || !status.engine || !status.ready) return { ok: false, reason: 'no-engine' };
    if (!status.arabic) return { ok: false, reason: 'no-arabic' };
    return { ok: true, reason: null };
}

/**
 * Split text into runs by script. Digits, punctuation and spaces stay with the
 * run they follow, so a number inside an Arabic sentence is read in Arabic.
 */
export function splitRuns(text: string): Run[] {
    const runs: Run[] = [];
    let current: Run | null = null;
    for (const ch of text) {
        const kind: 'ar' | 'en' | null = ARABIC.test(ch) ? 'ar' : LATIN.test(ch) ? 'en' : null;
        if (!current) {
            current = { text: ch, lang: kind === 'en' ? 'en' : 'ar' };
            continue;
        }
        if (kind && kind !== current.lang) {
            runs.push(current);
            current = { text: ch, lang: kind };
        } else {
            current.text += ch;
        }
    }
    if (current) runs.push(current);
    return runs
        .map((r) => ({ ...r, text: r.text.trim() }))
        .filter((r) => r.text.length > 0);
}

/** Speak text in the language of each run. Returns the number of runs queued. */
export function speak(text: string, opts?: { english?: boolean }): number {
    const b = bridge();
    if (!b) return 0;
    b.stop();
    const runs = splitRuns(text);
    let queued = 0;
    for (const run of runs) {
        if (run.lang === 'en' && opts && opts.english === false) continue;
        if (b.speak(run.text, run.lang)) queued += 1;
    }
    return queued;
}

export function stopSpeaking(): void {
    const b = bridge();
    if (b) b.stop();
}

export function openTtsSettings(): void {
    const b = bridge();
    if (b) b.openSettings();
}
