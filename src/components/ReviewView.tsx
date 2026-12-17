import { useMemo, useState } from 'react';
import { ArrowRight, Bookmark, Play, Search } from 'lucide-react';
import type { IslandWithProgress, ProgressStatus, Region } from '../../shared/types.js';

interface ReviewViewProps {
  regions: Region[];
  islands: IslandWithProgress[];
  onOpenIsland: (islandId: string, queue?: string[]) => void;
}

const STATUS_BADGE: Record<ProgressStatus, { label: string; className: string }> = {
  unseen: { label: 'Chưa học', className: 'bg-[#F2F0EB] text-zinc-700' },
  needs_review: { label: 'Cần ôn', className: 'bg-amber-100 text-amber-800' },
  mastered: { label: 'Đã nắm', className: 'bg-emerald-100 text-emerald-800' },
};

export function ReviewView({ regions, islands, onOpenIsland }: ReviewViewProps) {
  const [filter, setFilter] = useState<'all' | 'needs_review' | 'bookmarked' | 'unseen' | 'mastered'>(
    'all'
  );
  const [query, setQuery] = useState('');

  const regionNameMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const r of regions) map.set(r.id, r.name);
    return map;
  }, [regions]);

  const needsReviewQueue = useMemo(
    () => islands.filter((i) => i.progress.status === 'needs_review').map((i) => i.id),
    [islands]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return islands.filter((isl) => {
      if (filter === 'bookmarked' && !isl.progress.bookmarked) return false;
      if (filter !== 'all' && filter !== 'bookmarked' && isl.progress.status !== filter) {
        return false;
      }
      if (
        q &&
        !isl.shortTitle.toLowerCase().includes(q) &&
        !isl.prompt.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [islands, filter, query]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-[-0.02em] text-zinc-900">
            Kho câu hỏi và Ôn tập
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Mở bất kỳ hòn đảo nào để làm lại hoặc ôn nhanh những câu bạn từng chọn nhầm.
          </p>
        </div>

        {needsReviewQueue.length > 0 && (
          <button
            type="button"
            onClick={() => onOpenIsland(needsReviewQueue[0], needsReviewQueue)}
            className="tactile-btn inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-zinc-950 shadow-[0_2px_0_#b45309] hover:bg-amber-500"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Ôn nhanh {needsReviewQueue.length} câu cần ôn</span>
          </button>
        )}
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E3DC] pb-4">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['all', 'Tất cả'],
              ['needs_review', 'Cần ôn'],
              ['bookmarked', 'Đã lưu'],
              ['unseen', 'Chưa học'],
              ['mastered', 'Đã nắm'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filter === key
                  ? 'bg-zinc-900 text-white'
                  : 'bg-[#EFECE6] text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm câu hỏi..."
            className="w-56 rounded-xl border border-[#E6E3DC] bg-white py-1.5 pr-3 pl-8 text-xs text-zinc-800 placeholder:text-zinc-400 focus:border-emerald-600 focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#DFDDD4] bg-white p-10 text-center text-sm text-zinc-500">
          Không có câu hỏi nào khớp bộ lọc hiện tại.
        </div>
      ) : (
        <div className="divide-y divide-[#EFECE6] overflow-hidden rounded-2xl border border-[#E6E3DC] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          {filtered.map((isl) => {
            const st = STATUS_BADGE[isl.progress.status];
            return (
              <button
                key={isl.id}
                type="button"
                onClick={() => onOpenIsland(isl.id)}
                className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#FAF9F6]"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold text-zinc-400">
                      {regionNameMap.get(isl.regionId)}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${st.className}`}
                    >
                      {st.label}
                    </span>
                    {isl.progress.bookmarked && (
                      <Bookmark className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    )}
                  </div>
                  <div className="text-sm font-bold text-zinc-900 group-hover:text-emerald-700">
                    {isl.shortTitle}
                  </div>
                  <p className="line-clamp-1 text-xs text-zinc-500">{isl.prompt}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-zinc-300 transition group-hover:translate-x-0.5 group-hover:text-emerald-600" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
