/**
 * The learner's profile, stored on the device only. There is no account, no
 * email and no server: this is the whole record of who is using the app.
 */
import { SCHEMA, readJson, remove, writeJson } from './storage';

export const PROFILE_KEY = 'meshmesh:profile.v1';
export const DRAFT_KEY = 'meshmesh:onboarding.draft.v1';

export type Cefr = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type Purpose = 'work' | 'travel' | 'study' | 'interviews' | 'daily' | 'media';
export type Skill = 'speaking' | 'listening' | 'reading' | 'writing' | 'vocabulary' | 'grammar';

export type Profile = {
    schema: number;
    id: string;
    displayName: string;
    avatar: string;
    interfaceLanguage: 'ar' | 'en';
    purposes: Purpose[];
    skills: Skill[];
    cefrLevel: Cefr | null;
    dailyGoalMinutes: number;
    soundEffects: boolean;
    reminders: boolean;
    reduceMotion: boolean;
    largeText: boolean;
    onboardingCompleted: boolean;
    createdAt: string;
    updatedAt: string;
};

export type Draft = {
    schema: number;
    step: number;
    displayName: string;
    avatar: string;
    interfaceLanguage: 'ar' | 'en';
    purposes: Purpose[];
    skills: Skill[];
    cefrLevel: Cefr | null;
    dailyGoalMinutes: number;
    soundEffects: boolean;
    reminders: boolean;
    reduceMotion: boolean;
    largeText: boolean;
};

// Avatar ids map to the mascot's six coats, drawn in SVG: no emoji font, no boxes.
export const AVATARS = ['ember', 'slate', 'mint', 'sky', 'plum', 'sand'];
export const PURPOSES: Purpose[] = ['work', 'travel', 'study', 'interviews', 'daily', 'media'];
export const SKILLS: Skill[] = ['speaking', 'listening', 'reading', 'writing', 'vocabulary', 'grammar'];
export const GOALS = [5, 10, 15, 20, 30];

export const NAME_MAX = 30;

export function validName(name: string): boolean {
    const v = name.trim();
    return v.length >= 1 && v.length <= NAME_MAX;
}

export const isProfile = (v: unknown): v is Profile => {
    const p = v as Profile;
    return Boolean(p) && typeof p === 'object' && p.schema === SCHEMA && typeof p.id === 'string' && typeof p.displayName === 'string' && p.displayName.trim().length > 0 && Array.isArray(p.purposes) && Array.isArray(p.skills) && typeof p.dailyGoalMinutes === 'number' && typeof p.onboardingCompleted === 'boolean';
};

export const isDraft = (v: unknown): v is Draft => {
    const d = v as Draft;
    return Boolean(d) && typeof d === 'object' && d.schema === SCHEMA && typeof d.step === 'number' && typeof d.displayName === 'string';
};

export function loadProfile() {
    return readJson<Profile>(PROFILE_KEY, isProfile);
}

export function saveProfile(next: Profile): Profile {
    const stamped: Profile = { ...next, schema: SCHEMA, updatedAt: new Date().toISOString() };
    writeJson(PROFILE_KEY, stamped);
    return stamped;
}

export function loadDraft() {
    return readJson<Draft>(DRAFT_KEY, isDraft);
}

export function saveDraft(draft: Draft): void {
    writeJson(DRAFT_KEY, { ...draft, schema: SCHEMA });
}

export function clearDraft(): void {
    remove(DRAFT_KEY);
}

export function newProfile(draft: Draft): Profile {
    const now = new Date().toISOString();
    return {
        schema: SCHEMA,
        id: `local-${Math.random().toString(36).slice(2, 10)}`,
        displayName: draft.displayName.trim(),
        avatar: draft.avatar || AVATARS[0],
        interfaceLanguage: draft.interfaceLanguage,
        purposes: draft.purposes,
        skills: draft.skills,
        cefrLevel: draft.cefrLevel,
        dailyGoalMinutes: draft.dailyGoalMinutes,
        soundEffects: draft.soundEffects,
        reminders: draft.reminders,
        reduceMotion: draft.reduceMotion,
        largeText: draft.largeText,
        onboardingCompleted: true,
        createdAt: now,
        updatedAt: now,
    };
}

export const emptyDraft = (lang: 'ar' | 'en' = 'ar'): Draft => ({
    schema: SCHEMA,
    step: 0,
    displayName: '',
    avatar: AVATARS[0],
    interfaceLanguage: lang,
    purposes: [],
    skills: [],
    cefrLevel: null,
    dailyGoalMinutes: 10,
    soundEffects: true,
    reminders: false,
    reduceMotion: false,
    largeText: false,
});
