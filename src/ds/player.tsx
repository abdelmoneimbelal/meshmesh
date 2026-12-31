/**
 * The audio player. Built from the design system rather than the browser's own
 * control, so it looks the same on every phone and says plainly how to play.
 */
import React, { useEffect, useRef, useState } from 'react';
import { t } from '../i18n';

function clock(seconds: number): string {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const total = Math.round(seconds);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export function Player(props: { src: string; label: string; speeds?: boolean; transcript?: string }) {
    const ref = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);
    const [position, setPosition] = useState(0);
    const [duration, setDuration] = useState(0);
    const [failed, setFailed] = useState(false);
    const [rate, setRate] = useState(1);
    const [showText, setShowText] = useState(false);

    useEffect(() => {
        setPlaying(false);
        setPosition(0);
        setDuration(0);
        setFailed(false);
    }, [props.src]);

    const toggle = () => {
        const el = ref.current;
        if (!el) return;
        if (el.paused) {
            el.play().then(() => setPlaying(true)).catch(() => setFailed(true));
        } else {
            el.pause();
            setPlaying(false);
        }
    };

    const pct = duration > 0 ? Math.min(1, position / duration) : 0;

    const replay = () => {
        const el = ref.current;
        if (!el) return;
        el.currentTime = 0;
        void el.play().then(() => setPlaying(true)).catch(() => setFailed(true));
    };

    const cycleRate = () => {
        const order = [1, 0.75, 1.25];
        const next = order[(order.indexOf(rate) + 1) % order.length];
        setRate(next);
        if (ref.current) ref.current.playbackRate = next;
    };

    const seek = (fraction: number) => {
        const el = ref.current;
        if (!el || !duration) return;
        el.currentTime = Math.max(0, Math.min(duration, duration * fraction));
        setPosition(el.currentTime);
    };

    return (
        <div className="m-player">
            <button
                type="button"
                className="m-player-btn"
                aria-label={playing ? t('إيقاف مؤقت', 'Pause') : t('شغّل', 'Play')}
                aria-pressed={playing}
                onClick={toggle}
            >
                {playing ? (
                    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                        <rect x="6" y="5" width="4" height="14" rx="1.2" fill="currentColor" />
                        <rect x="14" y="5" width="4" height="14" rx="1.2" fill="currentColor" />
                    </svg>
                ) : (
                    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                        <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
                    </svg>
                )}
            </button>
            <div className="m-player-body">
                <div className="m-player-line">
                    <span className="m-small" dir="auto" style={{ color: 'var(--m-ink)' }}>{props.label}</span>
                    <span className="m-player-time" dir="ltr">{clock(position)} / {duration ? clock(duration) : '—'}</span>
                </div>
                <div
                    className="m-player-track"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(pct * 100)}
                    onClick={(e) => {
                        const box = e.currentTarget.getBoundingClientRect();
                        seek((e.clientX - box.left) / box.width);
                    }}
                >
                    <i style={{ width: `${pct * 100}%` }} />
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
                    <button type="button" className="m-chip" onClick={replay} aria-label={t('من الأول', 'Replay')}>
                        {t('من الأول', 'Replay')}
                    </button>
                    {props.speeds === false ? null : (
                        <button type="button" className="m-chip" onClick={cycleRate} aria-label={t('سرعة التشغيل', 'Speed')}>
                            {rate === 1 ? '1×' : rate === 0.75 ? '0.75×' : '1.25×'}
                        </button>
                    )}
                    {props.transcript ? (
                        <button type="button" className="m-chip" aria-pressed={showText} onClick={() => setShowText(!showText)}>
                            {t('النص', 'Transcript')}
                        </button>
                    ) : null}
                </div>
                <span className="m-small">
                    {failed ? t('التسجيل مش راضي يشتغل على الجهاز ده.', 'The clip will not play on this device.') : playing ? t('شغال… اضغط لإيقاف مؤقت', 'Playing… tap to pause') : t('اضغط تشغيل، وتقدر تسمعه أكتر من مرة', 'Tap play, and listen as often as you like')}
                </span>
                {showText && props.transcript ? (
                    <p className="m-body" dir="ltr" style={{ textAlign: 'start', marginTop: 6 }}>{props.transcript}</p>
                ) : null}
            </div>
            <audio
                ref={ref}
                src={props.src}
                preload="auto"
                onLoadedMetadata={(e) => {
                    setDuration(e.currentTarget.duration);
                    e.currentTarget.playbackRate = rate;
                }}
                onDurationChange={(e) => setDuration(e.currentTarget.duration)}
                onTimeUpdate={(e) => setPosition(e.currentTarget.currentTime)}
                onEnded={() => {
                    setPlaying(false);
                    setPosition(0);
                }}
                onError={() => setFailed(true)}
            />
        </div>
    );
}
