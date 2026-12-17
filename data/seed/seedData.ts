import { SEED_REGIONS } from './regions.js';
import { SEED_NOTEBOOKS } from './notebooks.js';
import { layoutRegionIslands } from './layout.js';
import { SEED_EDGES } from './edges.js';
import { LESSONS_R01, QUIZZES_R01, ISLANDS_R01 } from './r01_foundations.js';
import { LESSONS_R02, QUIZZES_R02, ISLANDS_R02 } from './r02_rag_tools.js';
import { LESSONS_R03, QUIZZES_R03, ISLANDS_R03 } from './r03_frameworks_patterns.js';
import { LESSONS_R04, QUIZZES_R04, ISLANDS_R04 } from './r04_memory_multiagent.js';
import { LESSONS_R05, QUIZZES_R05, ISLANDS_R05 } from './r05_optimization_data.js';
import { LESSONS_R06, QUIZZES_R06, ISLANDS_R06 } from './r06_evals_benchmarks.js';
import { LESSONS_R07, QUIZZES_R07, ISLANDS_R07 } from './r07_safety_frontier.js';
import type { Island, Lesson, Quiz, RegionId } from '../../shared/types.js';

export { SEED_REGIONS, SEED_NOTEBOOKS, SEED_EDGES };

export const SEED_LESSONS: Lesson[] = [
  ...LESSONS_R01,
  ...LESSONS_R02,
  ...LESSONS_R03,
  ...LESSONS_R04,
  ...LESSONS_R05,
  ...LESSONS_R06,
  ...LESSONS_R07,
];

export const SEED_QUIZZES: Quiz[] = [
  ...QUIZZES_R01,
  ...QUIZZES_R02,
  ...QUIZZES_R03,
  ...QUIZZES_R04,
  ...QUIZZES_R05,
  ...QUIZZES_R06,
  ...QUIZZES_R07,
];

const regionById = new Map(SEED_REGIONS.map((r) => [r.id, r]));

function layoutFor(regionId: RegionId, items: typeof ISLANDS_R01): Island[] {
  const reg = regionById.get(regionId);
  if (!reg) throw new Error(`Missing region ${regionId}`);
  return layoutRegionIslands(reg, items);
}

export const SEED_ISLANDS: Island[] = [
  ...layoutFor('foundations', ISLANDS_R01),
  ...layoutFor('rag-tools', ISLANDS_R02),
  ...layoutFor('frameworks-patterns', ISLANDS_R03),
  ...layoutFor('memory-multiagent', ISLANDS_R04),
  ...layoutFor('optimization-data', ISLANDS_R05),
  ...layoutFor('evals-benchmarks', ISLANDS_R06),
  ...layoutFor('safety-frontier', ISLANDS_R07),
];
