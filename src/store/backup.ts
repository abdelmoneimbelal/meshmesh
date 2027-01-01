/**
 * A backup of everything the app keeps on the device, in one file the learner
 * owns.
 *
 * The file is plain JSON so it can be read by a person, carries its own format
 * and version, and holds a checksum over the data so a file edited by hand or
 * cut short in a copy is refused instead of half-restored. Restoring replaces
 * the device's data only after every value has been validated by the same
 * validator the store itself uses.
 */
import { ATTEMPTS_KEY, IN_PROGRESS_KEY } from './attempts';
import { GRAMMAR_KEY, isGrammarState } from './grammar';
import { LESSONS_KEY, isLessonState } from './lessons';
import { DRAFT_KEY, PROFILE_KEY, isDraft, isProfile } from './profile';
import { PRACTICE_KEY, isPracticeState } from './practice';
import { REVIEW_KEY, isReviewState } from './review';
import { REWARDS_KEY, isRewardState } from './rewards';
import { SPEAKING_KEY, isSpeakingState } from './speaking';
import { SRS_KEY, isSrsState } from './srs';
import { TIME_KEY, isTimeState } from './time';
import { TUTOR_KEY, isTutorState } from './tutor';

export const BACKUP_FORMAT = 'meshmesh-backup';
export const BACKUP_VERSION = 1;
export const LANG_KEY = 'meshmesh:lang.v1';
export const THEME_KEY = 'meshmesh:theme.v1';

type Row = { key: string; validate: (v: unknown) => boolean; label: { ar: string; en: string } };

/** Every key the app owns. A key not on this list is never restored. */
export const BACKUP_ROWS: Row[] = [
    { key: PROFILE_KEY, validate: isProfile, label: { ar: 'الحساب', en: 'Profile' } },
    { key: DRAFT_KEY, validate: isDraft, label: { ar: 'مسودة الإعداد', en: 'Onboarding draft' } },
    { key: SRS_KEY, validate: isSrsState, label: { ar: 'جدول المراجعة', en: 'Review schedule' } },
    { key: REVIEW_KEY, validate: isReviewState, label: { ar: 'بطاقات المراجعة القديمة', en: 'Legacy review cards' } },
    { key: GRAMMAR_KEY, validate: isGrammarState, label: { ar: 'تدريب القواعد', en: 'Grammar practice' } },
    { key: PRACTICE_KEY, validate: isPracticeState, label: { ar: 'القراءة والكتابة', en: 'Reading and writing' } },
    { key: ATTEMPTS_KEY, validate: (v) => Array.isArray(v), label: { ar: 'اختبارات المستوى', en: 'Placement tests' } },
    { key: IN_PROGRESS_KEY, validate: (v) => Boolean(v) && typeof v === 'object', label: { ar: 'اختبار جارٍ', en: 'A test in progress' } },
    { key: TUTOR_KEY, validate: isTutorState, label: { ar: 'المحادثات', en: 'Conversations' } },
    { key: REWARDS_KEY, validate: isRewardState, label: { ar: 'النقط والسلسلة', en: 'XP and streak' } },
    { key: LESSONS_KEY, validate: isLessonState, label: { ar: 'الدروس المكتملة', en: 'Finished lessons' } },
    { key: TIME_KEY, validate: isTimeState, label: { ar: 'وقت التعلّم', en: 'Learning time' } },
    { key: SPEAKING_KEY, validate: isSpeakingState, label: { ar: 'تدريب الكلام', en: 'Speaking practice' } },
    { key: LANG_KEY, validate: (v) => v === 'ar' || v === 'en', label: { ar: 'اللغة', en: 'Language' } },
    { key: THEME_KEY, validate: (v) => v === 'light' || v === 'dark', label: { ar: 'المظهر', en: 'Theme' } },
];

/** A small, stable hash: enough to catch a file edited or cut short. */
export function checksum(text: string): string {
    let h1 = 0x811c9dc5;
    let h2 = 0x1000193;
    for (let i = 0; i < text.length; i += 1) {
        const c = text.charCodeAt(i);
        h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
        h2 = (Math.imul(h2 + c, 0x85ebca6b) ^ (h2 >>> 13)) >>> 0;
    }
    return (h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0')).slice(0, 16);
}

function readRaw(key: string): unknown {
    try {
        const raw = window.localStorage.getItem(key);
        if (raw === null) return undefined;
        return JSON.parse(raw);
    } catch {
        return undefined;
    }
}

export type ExportResult = { json: string; bytes: number; keys: string[]; createdAt: string };

/** Build the backup text from what is on the device right now. */
export function exportBackup(now: Date = new Date(), appVersion = ''): ExportResult {
    const data: Record<string, unknown> = {};
    for (const row of BACKUP_ROWS) {
        const value = readRaw(row.key);
        if (value !== undefined) data[row.key] = value;
    }
    const canonical = JSON.stringify(data);
    const createdAt = now.toISOString();
    const payload = { format: BACKUP_FORMAT, version: BACKUP_VERSION, appVersion, createdAt, checksum: checksum(canonical), data };
    const json = JSON.stringify(payload, null, 2);
    return { json, bytes: json.length, keys: Object.keys(data), createdAt };
}

export type Problem = 'ok' | 'not-json' | 'not-a-backup' | 'newer-version' | 'older-version' | 'checksum' | 'no-data' | 'bad-row';

export type Inspection = {
    ok: boolean;
    problem: Problem;
    version: number | null;
    createdAt: string | null;
    keys: string[];
    badKeys: string[];
    /** What the file would put back, in words the screen can print. */
    summary: { key: string; label: { ar: string; en: string } }[];
};

const LABELS = new Map(BACKUP_ROWS.map((r) => [r.key, r.label]));

/** Read a backup without touching anything: is it one, is it intact, is it ours? */
export function inspectBackup(raw: string): Inspection {
    const base: Inspection = { ok: false, problem: 'not-json', version: null, createdAt: null, keys: [], badKeys: [], summary: [] };
    let parsed: unknown;
    try {
        parsed = JSON.parse(raw);
    } catch {
        return base;
    }
    if (!parsed || typeof parsed !== 'object') return { ...base, problem: 'not-a-backup' };
    const p = parsed as Record<string, unknown>;
    if (p.format !== BACKUP_FORMAT) return { ...base, problem: 'not-a-backup' };
    if (typeof p.version !== 'number') return { ...base, problem: 'not-a-backup' };
    const version = p.version;
    const createdAt = typeof p.createdAt === 'string' ? p.createdAt : null;
    if (version > BACKUP_VERSION) return { ...base, problem: 'newer-version', version, createdAt };
    if (version < 1) return { ...base, problem: 'older-version', version, createdAt };
    if (!p.data || typeof p.data !== 'object') return { ...base, problem: 'no-data', version, createdAt };
    const data = p.data as Record<string, unknown>;
    if (typeof p.checksum !== 'string' || checksum(JSON.stringify(data)) !== p.checksum) {
        return { ...base, problem: 'checksum', version, createdAt, keys: Object.keys(data) };
    }
    const keys = Object.keys(data).filter((k) => LABELS.has(k));
    const badKeys = keys.filter((k) => {
        const row = BACKUP_ROWS.find((r) => r.key === k);
        return row ? !row.validate(data[k]) : true;
    });
    const summary = keys.filter((k) => !badKeys.includes(k)).map((k) => ({ key: k, label: LABELS.get(k) as { ar: string; en: string } }));
    return { ok: badKeys.length === 0 && keys.length > 0, problem: badKeys.length ? 'bad-row' : keys.length ? 'ok' : 'no-data', version, createdAt, keys, badKeys, summary };
}

export type RestoreResult = { ok: boolean; problem: Problem; written: string[]; badKeys: string[] };

/**
 * Put a backup back. Nothing is written unless the whole file passes, so a
 * damaged file leaves the device exactly as it was.
 */
export function restoreBackup(raw: string): RestoreResult {
    const inspected = inspectBackup(raw);
    if (!inspected.ok) return { ok: false, problem: inspected.problem, written: [], badKeys: inspected.badKeys };
    const data = (JSON.parse(raw) as { data: Record<string, unknown> }).data;
    const written: string[] = [];
    try {
        for (const key of inspected.keys) {
            window.localStorage.setItem(key, JSON.stringify(data[key]));
            written.push(key);
        }
    } catch {
        return { ok: false, problem: 'bad-row', written, badKeys: [] };
    }
    return { ok: true, problem: 'ok', written, badKeys: [] };
}

/** What the export would contain, for the screen to show before it is made. */
export function contentsSummary(): { key: string; label: { ar: string; en: string } }[] {
    return BACKUP_ROWS.filter((row) => readRaw(row.key) !== undefined).map((row) => ({ key: row.key, label: row.label }));
}
