/**
 * A word's pronunciation, when the package has a clip for it.
 *
 * The list of words with clips is generated at build time from the files that
 * are actually bundled, so a word without a clip is shown without a button
 * rather than with one that plays nothing.
 */
import React, { useEffect, useRef, useState } from 'react';
import { PRON_IDS } from '../content/pron-manifest';
import { t } from '../i18n';

const HAVE = new Set(PRON_IDS);

export function hasPronunciation(id: string): boolean {
    return HAVE.has(id);
}

export function PronButton(props: { id: string }) {
    const audio = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        return () => {
            if (audio.current) {
                audio.current.pause();
                audio.current = null;
            }
        };
    }, []);

    if (!HAVE.has(props.id)) return null;

    const play = () => {
        if (audio.current) {
            audio.current.pause();
            audio.current.currentTime = 0;
        }
        const el = new Audio(`audio/pron-${props.id}.m4a`);
        audio.current = el;
        el.onended = () => setPlaying(false);
        el.onerror = () => setPlaying(false);
        setPlaying(true);
        void el.play().catch(() => setPlaying(false));
    };

    return (
        <button
            type="button"
            className="m-icon-btn"
            onClick={play}
            aria-label={t('اسمع الكلمة', 'Hear the word')}
            aria-pressed={playing}
        >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
                <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
        </button>
    );
}
