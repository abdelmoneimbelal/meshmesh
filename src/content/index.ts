/** The shipped content package. Levels are added here as they are written. */
import { A1 } from './a1';
import { A2 } from './a2';
import { B1 } from './b1';
import { B2 } from './b2';
import { C1 } from './c1';
import { C2 } from './c2';
import type { ContentPackage } from './types';

export const CONTENT: ContentPackage = {
    formatVersion: 1,
    generatedAt: '2026-12-31',
    levels: [A1, A2, B1, B2, C1, C2],
};

export { EXERCISE_KINDS } from './types';

export const LEVELS_IN_PACKAGE = CONTENT.levels.map((l) => l.level);
