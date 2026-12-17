import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client.js';
import type { OverviewResponse, ProgressStatus } from '../../shared/types.js';

export function useAppData() {
  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const data = await api.getOverview();
      setOverview(data);
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const updateProgress = useCallback(
    async (
      islandId: string,
      patch: { bookmarked?: boolean; note?: string; status?: ProgressStatus }
    ) => {
      await api.updateProgress(islandId, patch);
      await refresh();
    },
    [refresh]
  );

  const resetProgress = useCallback(async () => {
    await api.resetProgress();
    await refresh();
  }, [refresh]);

  return {
    overview,
    loading,
    error,
    refresh,
    updateProgress,
    resetProgress,
  };
}
