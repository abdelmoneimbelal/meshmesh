/**
 * The bridge to the Android side of the reminder.
 *
 * In a plain browser there is no bridge, and the screen says so instead of
 * showing a toggle that does nothing. On the phone the shell answers with its
 * real state, including whether the system allows notifications at all.
 */
export type ReminderStatus = {
    available: boolean;
    enabled: boolean;
    hour: number;
    minute: number;
    /** granted, denied, or unknown when the shell cannot tell. */
    permission: 'granted' | 'denied' | 'unknown';
};

type Bridge = {
    enable: (hour: number, minute: number, title: string, body: string) => string;
    disable: () => string;
    status: () => string;
    openSettings: () => void;
};

export function bridge(): Bridge | null {
    const b = (window as unknown as { MeshmeshReminder?: Bridge }).MeshmeshReminder;
    return b && typeof b.enable === 'function' ? b : null;
}

function parse(raw: string, fallback: ReminderStatus): ReminderStatus {
    try {
        const v = JSON.parse(raw) as Partial<ReminderStatus>;
        return {
            available: true,
            enabled: Boolean(v.enabled),
            hour: Number.isInteger(v.hour) ? Number(v.hour) : fallback.hour,
            minute: Number.isInteger(v.minute) ? Number(v.minute) : fallback.minute,
            permission: v.permission === 'granted' || v.permission === 'denied' ? v.permission : 'unknown',
        };
    } catch {
        return fallback;
    }
}

export function nativeStatus(fallback: { hour: number; minute: number }): ReminderStatus {
    const b = bridge();
    if (!b) return { available: false, enabled: false, hour: fallback.hour, minute: fallback.minute, permission: 'unknown' };
    const base: ReminderStatus = { available: true, enabled: false, hour: fallback.hour, minute: fallback.minute, permission: 'unknown' };
    try {
        return parse(b.status(), base);
    } catch {
        return base;
    }
}

export function enableReminder(hour: number, minute: number, title: string, body: string, fallback: { hour: number; minute: number }): ReminderStatus {
    const b = bridge();
    const base: ReminderStatus = { available: Boolean(b), enabled: false, hour, minute, permission: 'unknown' };
    if (!b) return base;
    try {
        return parse(b.enable(hour, minute, title, body), base);
    } catch {
        return base;
    }
}

export function disableReminder(fallback: { hour: number; minute: number }): ReminderStatus {
    const b = bridge();
    const base: ReminderStatus = { available: Boolean(b), enabled: false, hour: fallback.hour, minute: fallback.minute, permission: 'unknown' };
    if (!b) return base;
    try {
        return parse(b.disable(), base);
    } catch {
        return base;
    }
}

export function openSystemSettings(): void {
    const b = bridge();
    if (b && typeof b.openSettings === 'function') b.openSettings();
}
