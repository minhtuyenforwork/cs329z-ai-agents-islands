import {
  SEED_EDGES,
  SEED_ISLANDS,
  SEED_LESSONS,
  SEED_NOTEBOOKS,
  SEED_QUIZZES,
  SEED_REGIONS,
} from '../../data/seed/seedData.js';
import { NOTEBOOK_CELLS_MAP, NOTEBOOK_RAW_MAP } from '../generated/notebooksBundle.js';
import type {
  AnswerResponse,
  GraphResponse,
  IslandDetailResponse,
  IslandProgress,
  IslandWithProgress,
  LessonWithMeta,
  NextPracticeRequest,
  NextPracticeResponse,
  NotebookDetail,
  OverviewResponse,
  ProgressStatus,
  RelatedIsland,
} from '../../shared/types.js';

const STORAGE_KEY = 'cs329z_islands_state_v1';

interface StoredLessonProgress {
  completed: boolean;
  completedAt: string | null;
}

interface StoredState {
  progress: Record<string, IslandProgress>;
  lessons: Record<string, StoredLessonProgress>;
}

function defaultProgress(islandId: string): IslandProgress {
  return {
    islandId,
    status: 'unseen',
    attempts: 0,
    wrongCount: 0,
    bookmarked: false,
    note: '',
    lastAnsweredAt: null,
  };
}

function loadState(): StoredState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { progress: {}, lessons: {} };
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      progress: parsed.progress ?? {},
      lessons: parsed.lessons ?? {},
    };
  } catch {
    return { progress: {}, lessons: {} };
  }
}

function saveState(state: StoredState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota/private-mode storage errors
  }
}

function getProgress(state: StoredState, islandId: string): IslandProgress {
  return state.progress[islandId] ?? defaultProgress(islandId);
}

const islandById = new Map(SEED_ISLANDS.map((i) => [i.id, i]));
const lessonById = new Map(SEED_LESSONS.map((l) => [l.id, l]));
const notebookById = new Map(SEED_NOTEBOOKS.map((n) => [n.id, n]));

function getRelatedIslands(state: StoredState, islandId: string): RelatedIsland[] {
  const result: RelatedIsland[] = [];
  for (const e of SEED_EDGES) {
    if (e.fromId === islandId) {
      const target = islandById.get(e.toId);
      if (target) {
        result.push({
          islandId: target.id,
          shortTitle: target.shortTitle,
          regionId: target.regionId,
          relation: e.relation,
          label: e.label,
          direction: 'outgoing',
          status: getProgress(state, target.id).status,
        });
      }
    } else if (e.toId === islandId) {
      const source = islandById.get(e.fromId);
      if (source) {
        result.push({
          islandId: source.id,
          shortTitle: source.shortTitle,
          regionId: source.regionId,
          relation: e.relation,
          label: e.label,
          direction: 'incoming',
          status: getProgress(state, source.id).status,
        });
      }
    }
  }
  return result;
}

export const localEngine = {
  async getOverview(): Promise<OverviewResponse> {
    const state = loadState();
    const islands: IslandWithProgress[] = SEED_ISLANDS.map((isl) => ({
      ...isl,
      progress: getProgress(state, isl.id),
    }));

    const sortedLessons = [...SEED_LESSONS].sort((a, b) => a.orderIndex - b.orderIndex);
    const lessons: LessonWithMeta[] = sortedLessons.map((lesson) => {
      const linked = islands.filter((i) => i.lessonId === lesson.id);
      const lp = state.lessons[lesson.id];
      return {
        ...lesson,
        completed: lp?.completed ?? false,
        completedAt: lp?.completedAt ?? null,
        islandIds: linked.map((i) => i.id),
        masteredIslandCount: linked.filter((i) => i.progress.status === 'mastered').length,
      };
    });

    const masteredCount = islands.filter((i) => i.progress.status === 'mastered').length;
    const needsReviewCount = islands.filter((i) => i.progress.status === 'needs_review').length;
    const unseenCount = islands.filter((i) => i.progress.status === 'unseen').length;
    const bookmarkedCount = islands.filter((i) => i.progress.bookmarked).length;
    const completedLessonsCount = lessons.filter((l) => l.completed).length;

    return {
      regions: [...SEED_REGIONS].sort((a, b) => a.orderIndex - b.orderIndex),
      lessons,
      quizzes: [...SEED_QUIZZES].sort((a, b) => a.orderIndex - b.orderIndex),
      islands,
      edges: SEED_EDGES,
      notebooks: [...SEED_NOTEBOOKS].sort((a, b) => a.orderIndex - b.orderIndex),
      stats: {
        totalIslands: islands.length,
        masteredCount,
        needsReviewCount,
        unseenCount,
        bookmarkedCount,
        totalLessons: lessons.length,
        completedLessonsCount,
      },
    };
  },

  async getGraph(): Promise<GraphResponse> {
    const state = loadState();
    return {
      regions: [...SEED_REGIONS].sort((a, b) => a.orderIndex - b.orderIndex),
      nodes: SEED_ISLANDS.map((isl) => ({
        ...isl,
        progress: getProgress(state, isl.id),
      })),
      edges: SEED_EDGES,
    };
  },

  async getIsland(id: string): Promise<IslandDetailResponse> {
    const island = islandById.get(id);
    if (!island) throw new Error('Không tìm thấy hòn đảo này');
    const state = loadState();
    const nb = island.notebookId ? (notebookById.get(island.notebookId) ?? null) : null;
    const les = island.lessonId ? lessonById.get(island.lessonId) : undefined;
    return {
      island,
      progress: getProgress(state, id),
      relatedIslands: getRelatedIslands(state, id),
      notebook: nb,
      lesson: les ? { id: les.id, title: les.title } : null,
    };
  },

  async submitAnswer(id: string, optionId: string): Promise<AnswerResponse> {
    const island = islandById.get(id);
    if (!island) throw new Error('Không tìm thấy hòn đảo này');
    const chosen = island.options.find((o) => o.id === optionId);
    if (!chosen) throw new Error('Lựa chọn không thuộc câu hỏi này');

    const isCorrect = optionId === island.correctOptionId;
    const now = new Date().toISOString();
    const state = loadState();
    const prev = getProgress(state, id);

    const nextProgress: IslandProgress = {
      ...prev,
      status: isCorrect ? 'mastered' : 'needs_review',
      attempts: prev.attempts + 1,
      wrongCount: prev.wrongCount + (isCorrect ? 0 : 1),
      lastAnsweredAt: now,
    };
    state.progress[id] = nextProgress;
    saveState(state);

    return {
      isCorrect,
      correctOptionId: island.correctOptionId,
      selectedFeedback: chosen.feedback,
      knowledge: island.knowledge,
      progress: nextProgress,
      relatedIslands: getRelatedIslands(state, id),
    };
  },

  async updateProgress(
    id: string,
    patch: { bookmarked?: boolean; note?: string; status?: ProgressStatus }
  ): Promise<{ progress: IslandProgress }> {
    if (!islandById.has(id)) throw new Error('Không tìm thấy hòn đảo này');
    const state = loadState();
    const prev = getProgress(state, id);
    const next: IslandProgress = {
      ...prev,
      bookmarked: typeof patch.bookmarked === 'boolean' ? patch.bookmarked : prev.bookmarked,
      note: typeof patch.note === 'string' ? patch.note : prev.note,
      status: patch.status ?? prev.status,
    };
    state.progress[id] = next;
    saveState(state);
    return { progress: next };
  },

  async updateLessonProgress(
    id: string,
    completed: boolean
  ): Promise<{ completed: boolean; completedAt: string | null }> {
    if (!lessonById.has(id)) throw new Error('Không tìm thấy bài giảng này');
    const state = loadState();
    const completedAt = completed ? new Date().toISOString() : null;
    state.lessons[id] = { completed, completedAt };
    saveState(state);
    return { completed, completedAt };
  },

  async getNextPractice(payload: NextPracticeRequest): Promise<NextPracticeResponse> {
    const mode = payload.mode ?? 'random';
    const currentId = payload.currentIslandId;
    const excludeSet = new Set(payload.excludeIds ?? []);
    if (currentId) excludeSet.add(currentId);

    const state = loadState();
    const allIslands: IslandWithProgress[] = SEED_ISLANDS.map((isl) => ({
      ...isl,
      progress: getProgress(state, isl.id),
    }));

    if (allIslands.length === 0) {
      return { islandId: null, reason: 'Chưa có câu hỏi nào' };
    }

    if (mode === 'graph' && currentId) {
      const neighbors = getRelatedIslands(state, currentId);
      const unmasteredNeighbor = neighbors.find(
        (n) => !excludeSet.has(n.islandId) && n.status !== 'mastered'
      );
      if (unmasteredNeighbor) {
        return {
          islandId: unmasteredNeighbor.islandId,
          reason: `Hòn đảo liên quan: ${unmasteredNeighbor.shortTitle}`,
        };
      }
      const anyFreshNeighbor = neighbors.find((n) => !excludeSet.has(n.islandId));
      if (anyFreshNeighbor) {
        return {
          islandId: anyFreshNeighbor.islandId,
          reason: `Hòn đảo liên quan: ${anyFreshNeighbor.shortTitle}`,
        };
      }
    }

    if (mode === 'review') {
      const reviewPool = allIslands.filter(
        (i) => i.progress.status === 'needs_review' && !excludeSet.has(i.id)
      );
      if (reviewPool.length > 0) {
        return { islandId: reviewPool[0].id, reason: 'Câu cần ôn tập tiếp theo' };
      }
      const unseenPool = allIslands.filter(
        (i) => i.progress.status === 'unseen' && !excludeSet.has(i.id)
      );
      if (unseenPool.length > 0) {
        return { islandId: unseenPool[0].id, reason: 'Chuyển sang câu chưa học' };
      }
    }

    let scoped = allIslands;
    if (payload.regionId) {
      const byRegion = scoped.filter((i) => i.regionId === payload.regionId);
      if (byRegion.length > 0) scoped = byRegion;
    }
    if (payload.unmasteredOnly) {
      const unmastered = scoped.filter((i) => i.progress.status !== 'mastered');
      if (unmastered.length > 0) scoped = unmastered;
    }

    let candidates = scoped.filter((i) => !excludeSet.has(i.id));
    if (candidates.length === 0) candidates = scoped.filter((i) => i.id !== currentId);
    if (candidates.length === 0) candidates = allIslands.filter((i) => i.id !== currentId);
    if (candidates.length === 0) candidates = allIslands;

    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    return {
      islandId: picked.id,
      reason: mode === 'random' ? 'Câu ngẫu nhiên tiếp theo' : 'Câu gợi ý tiếp theo',
    };
  },

  async resetProgress(): Promise<{ ok: boolean }> {
    saveState({ progress: {}, lessons: {} });
    return { ok: true };
  },

  async getNotebook(id: string): Promise<NotebookDetail> {
    const nb = notebookById.get(id);
    if (!nb) throw new Error('Không tìm thấy notebook');
    const state = loadState();
    const linkedIslands = SEED_ISLANDS.filter((i) => i.notebookId === id).map((i) => ({
      id: i.id,
      shortTitle: i.shortTitle,
      status: getProgress(state, i.id).status,
    }));
    return {
      ...nb,
      cells: NOTEBOOK_CELLS_MAP[id] ?? [],
      linkedIslands,
    };
  },

  downloadNotebook(id: string, filename: string): void {
    const raw = NOTEBOOK_RAW_MAP[id];
    if (!raw) return;
    const blob = new Blob([raw], { type: 'application/x-ipynb+json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },
};
