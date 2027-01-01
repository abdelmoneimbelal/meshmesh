/**
 * The learning clock. It counts real seconds while a learning screen is open and
 * the app is in front of the learner, and it stops when either is not true. What
 * it writes is a measurement, not an estimate.
 */
import { useEffect } from 'react';
import { dateKey } from '../store/srs';
import { addSeconds, loadTime, saveTime } from '../store/time';

export const TICK_SECONDS = 15;

/** Add one tick to today's total, and return the new total for today. */
export function tick(now: Date = new Date(), seconds = TICK_SECONDS): number {
    const day = dateKey(now);
    const state = addSeconds(loadTime(), day, seconds);
    saveTime(state);
    return state.days[day] || 0;
}

/**
 * Count time while `active`. Ticks on a timer, and only while the document is
 * visible, so a backgrounded app adds nothing.
 */
export function useLearningClock(active: boolean, seconds = TICK_SECONDS) {
    useEffect(() => {
        if (!active) return;
        let stopped = false;
        const id = window.setInterval(() => {
            if (stopped) return;
            if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
            tick(new Date(), seconds);
        }, seconds * 1000);
        return () => {
            stopped = true;
            window.clearInterval(id);
        };
    }, [active, seconds]);
}

/** Minutes and seconds as a short line, for the screens. */
export function formatDuration(totalSeconds: number): { ar: string; en: string } {
    const minutes = Math.floor(totalSeconds / 60);
    if (minutes < 1) return { ar: `${Math.round(totalSeconds)} ثانية`, en: `${Math.round(totalSeconds)} seconds` };
    if (minutes < 60) return { ar: `${minutes} دقيقة`, en: `${minutes} minutes` };
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return { ar: `${hours} ساعة و${rest} دقيقة`, en: `${hours} h ${rest} min` };
}
