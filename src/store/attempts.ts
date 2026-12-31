/**
 * Placement attempts, stored on the device only.
 *
 * A finished attempt is appended and never rewritten, so a retake adds a row
 * instead of replacing the last one. An attempt in progress is kept separately:
 * if the app closes mid-test the learner can carry on, and an unfinished attempt
 * is never scored or recorded as a result.
 */
import { SCHEMA, readJson, remove, writeJson } from './storage';
import type { Answer, Result } from '../test/engine';
import type { Level } from '../test/questions';

export const ATTEMPTS_KEY = 'meshmesh:attempts.v1';
export const IN_PROGRESS_KEY = 'meshmesh:attempts.progress.v1';

export type Attempt = {
    schema: number;
    id: string;
    testVersion: number;
    seed: string;
    selfLevel: Level | null;
    startedAt: string;
    completedAt: string;
    answers: Answer[];
    result: Result;
};

export type InProgress = {
    schema: number;
    id: string;
    testVersion: number;
    seed: string;
    selfLevel: Level | null;
    startedAt: string;
    answers: Answer[];
};

const isLevel = (v: unknown): v is Level => v === 'A1' || v === 'A2' || v === 'B1' || v === 'B2' || v === 'C1' || v === 'C2';

const isAnswer = (v: unknown): v is Answer => {
    const a = v as Answer;
    return Boolean(a) && typeof a === 'object' && typeof a.qid === 'string' && typeof a.correct === 'boolean';
};

const isResult = (v: unknown): v is Result => {
    const r = v as Result;
    return Boolean(r) && typeof r === 'object' && isLevel(r.level) && typeof r.ability === 'number' && Array.isArray(r.skills) && typeof r.completedAt === 'string';
};

const isAttempt = (v: unknown): v is Attempt => {
    const a = v as Attempt;
    return Boolean(a) && typeof a === 'object' && typeof a.id === 'string' && typeof a.seed === 'string' && typeof a.startedAt === 'string' && typeof a.completedAt === 'string' && Array.isArray(a.answers) && a.answers.every(isAnswer) && isResult(a.result);
};

const isAttemptList = (v: unknown): v is Attempt[] => Array.isArray(v) && v.every(isAttempt);

const isInProgress = (v: unknown): v is InProgress => {
    const p = v as InProgress;
    return Boolean(p) && typeof p === 'object' && typeof p.id === 'string' && typeof p.seed === 'string' && typeof p.startedAt === 'string' && Array.isArray(p.answers) && p.answers.every(isAnswer);
};

/** Newest first. A corrupt list is set aside by the storage layer, never silently wiped. */
export function loadAttempts() {
    return readJson<Attempt[]>(ATTEMPTS_KEY, isAttemptList);
}

export function appendAttempt(attempt: Omit<Attempt, 'schema'>): { ok: boolean; attempts: Attempt[] } {
    const stored = loadAttempts().value || [];
    const next = [{ ...attempt, schema: SCHEMA }, ...stored];
    const ok = writeJson(ATTEMPTS_KEY, next);
    return { ok, attempts: ok ? next : stored };
}

export function loadInProgress() {
    return readJson<InProgress>(IN_PROGRESS_KEY, isInProgress);
}

export function saveInProgress(state: Omit<InProgress, 'schema'>): boolean {
    return writeJson(IN_PROGRESS_KEY, { ...state, schema: SCHEMA });
}

export function clearInProgress(): void {
    remove(IN_PROGRESS_KEY);
}

export function bestResult(attempts: Attempt[]): Attempt | null {
    if (attempts.length === 0) return null;
    return [...attempts].sort((a, b) => {
        if (b.result.ability !== a.result.ability) return b.result.ability - a.result.ability;
        return a.completedAt < b.completedAt ? 1 : -1;
    })[0];
}
