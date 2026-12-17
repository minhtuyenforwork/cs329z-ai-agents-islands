import type {
  AnswerResponse,
  GraphResponse,
  IslandDetailResponse,
  IslandProgress,
  NextPracticeRequest,
  NextPracticeResponse,
  NotebookDetail,
  OverviewResponse,
  ProgressStatus,
} from '../../shared/types.js';
import { localEngine } from './localEngine.js';

const IS_STATIC_MODE =
  import.meta.env.VITE_STATIC_MODE === 'true' ||
  (typeof window !== 'undefined' && window.location.protocol === 'file:');

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error || `Lỗi máy chủ (${res.status})`);
  }
  return (await res.json()) as T;
}

export const api = {
  isStaticMode: IS_STATIC_MODE,

  getOverview: () =>
    IS_STATIC_MODE
      ? localEngine.getOverview()
      : requestJson<OverviewResponse>('/api/overview'),

  getGraph: () =>
    IS_STATIC_MODE ? localEngine.getGraph() : requestJson<GraphResponse>('/api/graph'),

  getIsland: (id: string) =>
    IS_STATIC_MODE
      ? localEngine.getIsland(id)
      : requestJson<IslandDetailResponse>(`/api/islands/${encodeURIComponent(id)}`),

  submitAnswer: (id: string, optionId: string) =>
    IS_STATIC_MODE
      ? localEngine.submitAnswer(id, optionId)
      : requestJson<AnswerResponse>(`/api/islands/${encodeURIComponent(id)}/answer`, {
          method: 'POST',
          body: JSON.stringify({ optionId }),
        }),

  updateProgress: (
    id: string,
    patch: { bookmarked?: boolean; note?: string; status?: ProgressStatus }
  ) =>
    IS_STATIC_MODE
      ? localEngine.updateProgress(id, patch)
      : requestJson<{ progress: IslandProgress }>(`/api/islands/${encodeURIComponent(id)}/progress`, {
          method: 'PATCH',
          body: JSON.stringify(patch),
        }),

  updateLessonProgress: (id: string, completed: boolean) =>
    IS_STATIC_MODE
      ? localEngine.updateLessonProgress(id, completed)
      : requestJson<{ completed: boolean; completedAt: string | null }>(
          `/api/lessons/${encodeURIComponent(id)}/progress`,
          {
            method: 'PATCH',
            body: JSON.stringify({ completed }),
          }
        ),

  getNextPractice: (payload: NextPracticeRequest) =>
    IS_STATIC_MODE
      ? localEngine.getNextPractice(payload)
      : requestJson<NextPracticeResponse>('/api/practice/next', {
          method: 'POST',
          body: JSON.stringify(payload),
        }),

  resetProgress: () =>
    IS_STATIC_MODE
      ? localEngine.resetProgress()
      : requestJson<{ ok: boolean }>('/api/progress/reset', {
          method: 'POST',
        }),

  getNotebook: (id: string) =>
    IS_STATIC_MODE
      ? localEngine.getNotebook(id)
      : requestJson<NotebookDetail>(`/api/notebooks/${encodeURIComponent(id)}`),

  downloadNotebook: (id: string, filename: string) => {
    if (IS_STATIC_MODE) {
      localEngine.downloadNotebook(id, filename);
      return;
    }
    const a = document.createElement('a');
    a.href = `/api/notebooks/${encodeURIComponent(id)}/download`;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  },
};
