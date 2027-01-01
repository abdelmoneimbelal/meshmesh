/** The component library. Every screen is built from these and nothing else. */
import React from 'react';
import { splitBidi } from './bidi';
import { t } from '../i18n';
import { holdSheet } from '../sys/back';

export function Screen(props: { children: React.ReactNode }) {
    return <div className="m-screen">{props.children}</div>;
}

export function Card(props: { children: React.ReactNode; hero?: boolean; className?: string; style?: React.CSSProperties }) {
    return (
        <div className={`m-card${props.hero ? ' m-card-hero' : ''}${props.className ? ' ' + props.className : ''}`} style={props.style}>
            {props.children}
        </div>
    );
}

export function Button(props: {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: 'solid' | 'brand' | 'quiet' | 'ghost';
    block?: boolean;
    disabled?: boolean;
}) {
    const cls = ['m-btn', props.variant === 'brand' ? 'm-btn-brand' : '', props.variant === 'quiet' ? 'm-btn-quiet' : '', props.variant === 'ghost' ? 'm-btn-ghost' : '', props.block ? 'm-btn-block' : '']
        .filter(Boolean)
        .join(' ');
    return (
        <button type="button" className={cls} onClick={props.onClick} disabled={props.disabled}>
            {props.children}
        </button>
    );
}

export function IconButton(props: { label: string; onClick?: () => void; children: React.ReactNode }) {
    return (
        <button type="button" className="m-icon-btn" aria-label={props.label} onClick={props.onClick}>
            {props.children}
        </button>
    );
}

export function Field(props: { label: string; children: React.ReactNode; hint?: string; error?: string }) {
    return (
        <label className="m-field">
            <span className="m-tiny">{props.label}</span>
            {props.children}
            {props.error ? <span style={{ color: 'var(--m-danger)', fontSize: 'var(--m-t-small)' }}>{props.error}</span> : props.hint ? <span className="m-small">{props.hint}</span> : null}
        </label>
    );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
    return <input {...props} className="m-input" />;
}

export function Chip(props: { children: React.ReactNode; brand?: boolean }) {
    return <span className={`m-chip${props.brand ? ' m-chip-brand' : ''}`}>{props.children}</span>;
}

export function Seg<T extends string>(props: { value: T; options: { key: T; label: string }[]; onPick: (key: T) => void }) {
    return (
        <div className="m-seg" role="group">
            {props.options.map((o) => {
                const on = props.value === o.key;
                return (
                    <button key={o.key} type="button" className="m-seg-item" aria-pressed={on} onClick={() => props.onPick(o.key)}>
                        {on ? (
                            <svg className="m-seg-check" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        ) : null}
                        {o.label}
                    </button>
                );
            })}
        </div>
    );
}

export function Bar(props: { value: number; max: number }) {
    const pct = props.max > 0 ? Math.max(0, Math.min(1, props.value / props.max)) : 0;
    return (
        <div className="m-bar" role="progressbar" aria-valuenow={Math.round(pct * 100)} aria-valuemin={0} aria-valuemax={100}>
            <i style={{ width: `${pct * 100}%` }} />
        </div>
    );
}


/**
 * A sheet over the page. It is bounded by the screen, its body scrolls, and it
 * closes four ways: the ✕, the Close action, a downward drag on the grabber, and
 * the hardware back button (the sheet in front answers back before any screen).
 */
export function Dialog(props: { open: boolean; title: string; children: React.ReactNode; onClose: () => void; actions?: React.ReactNode }) {
    const closeRef = React.useRef(props.onClose);
    closeRef.current = props.onClose;
    const sheetRef = React.useRef<HTMLDivElement | null>(null);
    const drag = React.useRef({ from: 0, moved: 0, active: false });

    React.useEffect(() => {
        if (!props.open) return;
        return holdSheet(() => closeRef.current());
    }, [props.open]);

    if (!props.open) return null;

    const dragStart = (event: React.PointerEvent) => {
        drag.current = { from: event.clientY, moved: 0, active: true };
        (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId);
    };
    const dragMove = (event: React.PointerEvent) => {
        if (!drag.current.active) return;
        const moved = Math.max(0, event.clientY - drag.current.from);
        drag.current.moved = moved;
        if (sheetRef.current) sheetRef.current.style.transform = `translateY(${moved}px)`;
    };
    const dragEnd = () => {
        if (!drag.current.active) return;
        const moved = drag.current.moved;
        drag.current.active = false;
        const sheet = sheetRef.current;
        if (sheet) {
            sheet.style.transition = 'transform .18s ease';
            sheet.style.transform = '';
            window.setTimeout(() => {
                if (sheet) sheet.style.transition = '';
            }, 200);
        }
        if (moved > 110) closeRef.current();
    };

    return (
        <div className="m-scrim" onClick={props.onClose} role="presentation">
            <div className="m-dialog" ref={sheetRef} onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={props.title}>
                <div className="m-dialog-grab" onPointerDown={dragStart} onPointerMove={dragMove} onPointerUp={dragEnd} onPointerCancel={dragEnd} aria-hidden="true">
                    <i />
                </div>
                <div className="m-dialog-head">
                    <h2 className="m-head m-dialog-title">{props.title}</h2>
                    <button type="button" className="m-dialog-close" aria-label={t('اقفل', 'Close')} onClick={() => closeRef.current()}>
                        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>
                <div className="m-dialog-body">
                    <div className="m-body">{props.children}</div>
                </div>
                {props.actions ? <div className="m-dialog-foot m-row">{props.actions}</div> : null}
            </div>
        </div>
    );
}


export function Empty(props: { title: string; line: string; children?: React.ReactNode }) {
    return (
        <div className="m-empty">
            {props.children}
            <h3 className="m-head">{props.title}</h3>
            <p className="m-small" style={{ maxWidth: 300 }}>{props.line}</p>
        </div>
    );
}


export function Note(props: { children: React.ReactNode }) {
    return <div className="m-note">{props.children}</div>;
}

/** Renders Arabic prose that quotes English: each Latin run is isolated, so
 *  its punctuation stays with it. */
export function BidiText(props: { text: string; className?: string; style?: React.CSSProperties }) {
    const runs = splitBidi(props.text);
    return (
        <p className={props.className} style={props.style}>
            {runs.map((r, i) =>
                r.latin ? (
                    <bdi key={i} dir="ltr">
                        {r.text}
                    </bdi>
                ) : (
                    <React.Fragment key={i}>{r.text}</React.Fragment>
                )
            )}
        </p>
    );
}

/** The one back control. Same place, same shape, both directions. */
export function BackButton(props: { label: string; onClick: () => void }) {
    return (
        <button type="button" className="m-icon-btn m-back" aria-label={props.label} onClick={props.onClick}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </button>
    );
}

/** A screen header: back on the inline start, title filling the rest. */
export function AppBar(props: { title: string; onBack?: () => void; backLabel: string; right?: React.ReactNode }) {
    return (
        <div className="m-appbar">
            {props.onBack ? <BackButton label={props.backLabel} onClick={props.onBack} /> : null}
            <h1 className="m-title m-appbar-title">{props.title}</h1>
            {props.right || null}
        </div>
    );
}

/**
 * Sticky action footer. Reserves its own height in the flow so nothing can end
 * underneath it, and floats above the nav (or sits on the bottom edge alone).
 */
export function Footer(props: { children: React.ReactNode; solo?: boolean }) {
    return (
        <>
            <div className="m-footer-space" aria-hidden="true" />
            <div className={`m-footer${props.solo ? ' m-footer-solo' : ''}`}>
                <div className="m-footer-row">{props.children}</div>
            </div>
        </>
    );
}

export function Splash(props: { mark: React.ReactNode; name: string; tagline: string }) {
    return (
        <div className="m-splash">
            <div className="m-splash-mark">
                {props.mark}
                <div className="m-title">{props.name}</div>
                <div className="m-small">{props.tagline}</div>
            </div>
        </div>
    );
}
