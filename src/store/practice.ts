/**
 * Reading and writing progress, stored on the device only.
 *
 * Reading attempts keep the answers and the score. Writing attempts keep the
 * text that was checked and what the checks found. Drafts keep an unfinished
 * piece so a learner can come back to it. Nothing is sent anywhere.
 */
import { SCHEMA, readJson, remove, writeJson } from './storage';

export const PRACTICE_KEY = 'meshmesh:practice.v1';
const MAX_ROWS = 200;

export type ReadingAttempt = { id: string; passageId: string; answers: number[]; correct: number; total: number; at: string };
export type WritingAttempt = { id: string; exerciseId: string; text: string; score: number; passed: number; total: number; at: string };

export type PracticeState = {
    schema: number;
    reading: ReadingAttempt[];
    writing: WritingAttempt[];
    drafts: Record<string, string>;
};

function isReading(v: unknown): v is ReadingAttempt {
    if (!v || typeof v !== 'object') return false;
    const r = v as Record<string, unknown>;
    return (
        typeof r.id === 'string' &&
        typeof r.passageId === 'string' &&
        Array.isArray(r.answers) &&
        r.answers.every((a) => Number.isInteger(a)) &&
        Number.isInteger(r.correct) &&
        Number.isInteger(r.total) &&
        typeof r.at === 'string'
    );
}

function isWriting(v: unknown): v is WritingAttempt {
    if (!v || typeof v !== 'object') return false;
    const w = v as Record<string, unknown>;
    return (
        typeof w.id === 'string' &&
        typeof w.exerciseId === 'string' &&
        typeof w.text === 'string' &&
        typeof w.score === 'number' &&
        Number.isInteger(w.passed) &&
        Number.isInteger(w.total) &&
        typeof w.at === 'string'
    );
}

export function isPracticeState(v: unknown): v is PracticeState {
    if (!v || typeof v !== 'object') return false;
    const s = v as Record<string, unknown>;
    return (
        s.schema === SCHEMA &&
        Array.isArray(s.reading) &&
        s.reading.every(isReading) &&
        Array.isArray(s.writing) &&
        s.writing.every(isWriting) &&
        Boolean(s.drafts) &&
        typeof s.drafts === 'object'
    );
}

export function emptyPractice(): PracticeState {
    return { schema: SCHEMA, reading: [], writing: [], drafts: {} };
}

export function loadPractice(): PracticeState {
    return readJson(PRACTICE_KEY, isPracticeState).value || emptyPractice();
}

export function savePractice(state: PracticeState): boolean {
    return writeJson(PRACTICE_KEY, state);
}

export function clearPractice(): PracticeState {
    remove(PRACTICE_KEY);
    return emptyPractice();
}

export function recordReading(state: PracticeState, passageId: string, answers: number[], correct: number, total: number, at: string): PracticeState {
    const row: ReadingAttempt = { id: `r-${at}-${Math.random().toString(36).slice(2, 7)}`, passageId, answers, correct, total, at };
    return { ...state, reading: [...state.reading, row].slice(-MAX_ROWS) };
}

export function recordWriting(state: PracticeState, exerciseId: string, text: string, score: number, passed: number, total: number, at: string): PracticeState {
    const row: WritingAttempt = { id: `w-${at}-${Math.random().toString(36).slice(2, 7)}`, exerciseId, text, score, passed, total, at };
    return { ...state, writing: [...state.writing, row].slice(-MAX_ROWS) };
}

export function setDraft(state: PracticeState, exerciseId: string, text: string): PracticeState {
    return { ...state, drafts: { ...state.drafts, [exerciseId]: text } };
}

export function clearDraft(state: PracticeState, exerciseId: string): PracticeState {
    const drafts = { ...state.drafts };
    delete drafts[exerciseId];
    return { ...state, drafts };
}

export function lastReading(state: PracticeState, passageId: string): ReadingAttempt | null {
    const rows = state.reading.filter((r) => r.passageId === passageId);
    return rows.length ? rows[rows.length - 1] : null;
}

export function bestWriting(state: PracticeState, exerciseId: string): WritingAttempt | null {
    const rows = state.writing.filter((w) => w.exerciseId === exerciseId);
    if (!rows.length) return null;
    return rows.reduce((best, r) => (r.score > best.score ? r : best), rows[0]);
}

export function readingDone(state: PracticeState): string[] {
    return Array.from(new Set(state.reading.map((r) => r.passageId)));
}

export function writingDone(state: PracticeState): string[] {
    return Array.from(new Set(state.writing.map((w) => w.exerciseId)));
}
