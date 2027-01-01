/**
 * The daily reminder: when it should fire, and what it should say.
 *
 * The time is a local wall-clock hour and minute, and the next occurrence is
 * computed from the device's own calendar, so a daylight-saving change or a
 * move to another timezone moves the reminder with the clock rather than
 * firing an hour early or late. The Android side re-arms the alarm from this
 * state on boot and after an update.
 */
import { SCHEMA, readJson, writeJson } from './storage';

export const REMINDER_KEY = 'meshmesh:reminder.v1';

/** Evening, after the working day: a study reminder at 19:30. */
export const DEFAULT_HOUR = 19;
export const DEFAULT_MINUTE = 30;

export type ReminderState = { schema: number; enabled: boolean; hour: number; minute: number };

export function emptyReminder(): ReminderState {
    return { schema: SCHEMA, enabled: false, hour: DEFAULT_HOUR, minute: DEFAULT_MINUTE };
}

export function isReminderState(v: unknown): v is ReminderState {
    if (!v || typeof v !== 'object') return false;
    const s = v as Record<string, unknown>;
    return (
        s.schema === SCHEMA &&
        typeof s.enabled === 'boolean' &&
        Number.isInteger(s.hour) &&
        Number.isInteger(s.minute) &&
        (s.hour as number) >= 0 &&
        (s.hour as number) <= 23 &&
        (s.minute as number) >= 0 &&
        (s.minute as number) <= 59
    );
}

export function loadReminder(): ReminderState {
    return readJson(REMINDER_KEY, isReminderState).value || emptyReminder();
}

export function saveReminder(state: ReminderState): boolean {
    return writeJson(REMINDER_KEY, state);
}

/**
 * The next time this reminder should fire, in local time.
 *
 * Built from calendar components rather than by adding 24 hours to an instant,
 * so the day after a clock change still lands on the wall-clock time the
 * learner chose.
 */
export function nextOccurrence(now: Date, hour: number, minute: number): Date {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute, 0, 0);
    if (today.getTime() > now.getTime()) return today;
    return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, hour, minute, 0, 0);
}

/** Whole minutes from now until the next fire, never negative. */
export function minutesUntil(now: Date, hour: number, minute: number): number {
    return Math.max(0, Math.round((nextOccurrence(now, hour, minute).getTime() - now.getTime()) / 60000));
}

/** "19:30" for the screen and for the shell. */
export function clockOf(hour: number, minute: number): string {
    return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

export function parseClock(value: string): { hour: number; minute: number } | null {
    const m = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
    if (!m) return null;
    const hour = Number(m[1]);
    const minute = Number(m[2]);
    if (hour > 23 || minute > 59) return null;
    return { hour, minute };
}

export type ReminderFacts = { streak: number; dueWords: number };

/**
 * What the notification says. It reports one true thing about the learner's
 * state and never invents a number: with nothing recorded it asks for five
 * minutes and claims nothing.
 */
export function reminderText(facts: ReminderFacts): { title: { ar: string; en: string }; body: { ar: string; en: string } } {
    const title = { ar: 'مشمش', en: 'Meshmesh' };
    if (facts.dueWords > 0) {
        return {
            title,
            body: {
                ar: `${facts.dueWords} كلمة مستحقة النهاردة. خمس دقايق تكفي.`,
                en: `${facts.dueWords} words are due today. Five minutes is enough.`,
            },
        };
    }
    if (facts.streak > 0) {
        return {
            title,
            body: {
                ar: facts.streak === 1 ? 'يوم واحد في السلسلة. كمّله بخمس دقايق.' : `سلستك ${facts.streak} أيام. خمس دقايق تحافظ عليها.`,
                en: facts.streak === 1 ? 'One day in your streak. Keep it with five minutes.' : `Your streak is ${facts.streak} days. Five minutes keeps it.`,
            },
        };
    }
    return {
        title,
        body: { ar: 'خمس دقايق تبدأ بيها النهاردة.', en: 'Five minutes is enough to start today.' },
    };
}
