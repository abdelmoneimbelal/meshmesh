/**
 * The reminder time, chosen inside the app.
 *
 * The system's own time dialog arrives in the platform's colours (teal on this
 * phone) and cannot be made to match the app on every device, so the time is
 * picked here, with the app's own sheet, pills and palette. The native dialog
 * stays only as the fallback path.
 */
import React from 'react';
import { Button, Dialog } from './ui';
import { clockOf } from '../store/reminder';

export function TimeSheet(props: {
    open: boolean;
    hour: number;
    minute: number;
    title: string;
    done: string;
    cancel: string;
    hourLabel: string;
    minuteLabel: string;
    onPick: (hour: number, minute: number) => void;
    onClose: () => void;
}) {
    const [hour, setHour] = React.useState(props.hour);
    const [minute, setMinute] = React.useState(props.minute);

    React.useEffect(() => {
        if (props.open) {
            setHour(props.hour);
            setMinute(props.minute);
        }
    }, [props.open, props.hour, props.minute]);

    const column = (items: number[], value: number, pick: (n: number) => void, label: string) => (
        <div
            role="listbox"
            aria-label={label}
            style={{ maxHeight: 216, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6, flex: 1, minWidth: 0 }}
        >
            {items.map((n) => {
                const on = n === value;
                return (
                    <button
                        key={n}
                        type="button"
                        role="option"
                        aria-selected={on}
                        onClick={() => pick(n)}
                        className="m-body"
                        style={{
                            border: '1px solid var(--m-line)',
                            background: on ? 'var(--m-brand)' : 'transparent',
                            color: on ? 'var(--m-on-brand)' : 'var(--m-ink)',
                            borderRadius: 999,
                            padding: '10px 0',
                            fontSize: 18,
                            fontWeight: on ? 700 : 500,
                            fontVariantNumeric: 'tabular-nums',
                        }}
                    >
                        {String(n).padStart(2, '0')}
                    </button>
                );
            })}
        </div>
    );

    return (
        <Dialog
            open={props.open}
            title={props.title}
            onClose={props.onClose}
            actions={
                <>
                    <Button variant="quiet" onClick={props.onClose}>
                        {props.cancel}
                    </Button>
                    <Button variant="brand" onClick={() => props.onPick(hour, minute)}>
                        {props.done}
                    </Button>
                </>
            }
        >
            <p className="m-title" style={{ color: 'var(--m-brand)', marginBottom: 10, fontVariantNumeric: 'tabular-nums' }}>
                {clockOf(hour, minute)}
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
                {column(Array.from({ length: 24 }, (_, i) => i), hour, setHour, props.hourLabel)}
                {column(Array.from({ length: 12 }, (_, i) => i * 5), minute, setMinute, props.minuteLabel)}
            </div>
        </Dialog>
    );
}
