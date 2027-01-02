/** One control that reads a block of text aloud, in the language of each run. */
import React, { useEffect, useState } from 'react';
import { t } from '../i18n';
import { canSpeak, speak, stopSpeaking, ttsStatus } from '../sys/tts';

export function SpeakButton(props: { text: string; label?: string; compact?: boolean }) {
    const [status] = useState(() => ttsStatus());
    const [playing, setPlaying] = useState(false);
    const allowed = canSpeak(status);

    // Leaving the screen, or the control, stops the voice.
    useEffect(() => () => stopSpeaking(), []);

    if (!allowed.ok) return null;

    return (
        <button
            type="button"
            className="m-chip"
            aria-pressed={playing}
            onClick={() => {
                if (playing) {
                    stopSpeaking();
                    setPlaying(false);
                    return;
                }
                const queued = speak(props.text);
                if (queued > 0) {
                    setPlaying(true);
                    // Roughly the end of the utterance: the shell has no per-run callback.
                    const ms = Math.max(1200, Math.min(60000, props.text.length * 75));
                    window.setTimeout(() => setPlaying(false), ms);
                }
            }}
        >
            {playing ? t('وقّف', 'Stop') : props.label || t('اقرا بصوت', 'Read aloud')}
        </button>
    );
}
