import { useState } from 'react';
import {
  AlertCircle,
  BookMarked,
  BookOpen,
  Check,
  Layers,
  Play,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import type {
  IslandWithProgress,
  LessonWithMeta,
  NotebookMeta,
  PracticeMode,
  Quiz,
  Region,
  RegionId,
} from '../../shared/types.js';

interface PathViewProps {
  regions: Region[];
  lessons: LessonWithMeta[];
  quizzes: Quiz[];
  islands: IslandWithProgress[];
  notebooks: NotebookMeta[];
  onStartPractice: (opts: {
    islandId: string;
    mode: PracticeMode;
    title: string;
    queue?: string[];
    randomFilter?: { regionId?: RegionId; unmasteredOnly?: boolean };
  }) => void;
  onStartRandom: (filter: { regionId?: RegionId; unmasteredOnly?: boolean }) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenNotebook: (notebookId: string) => void;
}

export function PathView({
  regions,
  lessons,
  islands,
  notebooks,
  onStartPractice,
  onStartRandom,
  onOpenLesson,
  onOpenNotebook,
}: PathViewProps) {
  const [randomRegion, setRandomRegion] = useState<RegionId | ''>('');
  const [unmasteredOnly, setUnmasteredOnly] = useState(true);

  const unmasteredQueue = islands
    .filter((i) => i.progress.status !== 'mastered')
    .map((i) => i.id);
  const needsReviewQueue = islands
    .filter((i) => i.progress.status === 'needs_review')
    .map((i) => i.id);

  const activeRegions = regions.filter((r) => islands.some((i) => i.regionId === r.id));
  const upcomingRegions = regions.filter((r) => !islands.some((i) => i.regionId === r.id));
  const masteredTotal = islands.filter((i) => i.progress.status === 'mastered').length;

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6">
      {/* Header + Unified Quick-Practice Bar */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-[-0.02em] text-zinc-900">
              Luyện tập liên tục
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              Chọn một chủ đề, làm ngẫu nhiên không giới hạn hoặc cày lại những câu chưa vững.
            </p>
          </div>
          <div className="text-xs font-semibold tabular-nums text-zinc-500">
            Đã nắm <span className="text-zinc-900">{masteredTotal}</span> / {islands.length} hòn đảo
          </div>
        </div>

        {/* Sleek Single Quick-Practice Surface */}
        <div className="rounded-2xl border border-[#E6E3DC] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onStartRandom({
                      regionId: randomRegion || undefined,
                      unmasteredOnly,
                    })
                  }
                  className="tactile-btn inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-[0_2px_0_#065f46] hover:bg-emerald-700"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  <span>Bắt đầu ngẫu nhiên</span>
                </button>

                <button
                  type="button"
                  onClick={() => setUnmasteredOnly((v) => !v)}
                  className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                    unmasteredOnly
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-[#E6E3DC] bg-white text-zinc-600 hover:bg-[#F5F4EF]'
                  }`}
                >
                  {unmasteredOnly ? 'Ưu tiên câu chưa nắm' : 'Mọi câu hỏi'}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setRandomRegion('')}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                    randomRegion === ''
                      ? 'bg-zinc-900 text-white'
                      : 'bg-[#F2F0EB] text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  Tất cả chủ đề
                </button>
                {activeRegions.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRandomRegion(r.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                      randomRegion === r.id
                        ? 'bg-zinc-900 text-white'
                        : 'bg-[#F2F0EB] text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    {r.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[#E6E3DC] pt-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-4">
              <button
                type="button"
                disabled={unmasteredQueue.length === 0}
                onClick={() =>
                  onStartPractice({
                    islandId: unmasteredQueue[0],
                    mode: 'review',
                    title: 'Cày câu chưa nắm',
                    queue: unmasteredQueue,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E3DC] bg-[#F9F8F5] px-3.5 py-2 text-xs font-semibold text-zinc-800 transition hover:border-zinc-300 hover:bg-white disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Layers className="h-3.5 w-3.5 text-sky-600" />
                <span>Cày chưa nắm ({unmasteredQueue.length})</span>
              </button>

              <button
                type="button"
                disabled={needsReviewQueue.length === 0}
                onClick={() =>
                  onStartPractice({
                    islandId: needsReviewQueue[0],
                    mode: 'review',
                    title: 'Ôn câu cần nhớ lại',
                    queue: needsReviewQueue,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2 text-xs font-semibold text-amber-900 transition hover:bg-amber-100/70 disabled:cursor-not-allowed disabled:border-[#E6E3DC] disabled:bg-[#F9F8F5] disabled:text-zinc-400"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                <span>Ôn câu sai ({needsReviewQueue.length})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Active Topic Packs (Tsumego Pro Grids) */}
      <section className="space-y-4">
        {activeRegions.map((region) => {
          const regionIslands = islands.filter((i) => i.regionId === region.id);
          const regionLessons = lessons.filter((l) => l.regionId === region.id);
          const regionNotebooks = notebooks.filter((n) => n.regionId === region.id);
          const masteredInRegion = regionIslands.filter(
            (i) => i.progress.status === 'mastered'
          ).length;
          const regionQueue = regionIslands.map((i) => i.id);

          return (
            <div
              key={region.id}
              className="rounded-2xl border border-[#E6E3DC] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex h-5 items-center rounded-md px-2 text-[11px] font-bold text-white"
                      style={{ backgroundColor: region.color }}
                    >
                      Chủ đề {region.orderIndex}
                    </span>
                    <span className="text-xs font-medium tabular-nums text-zinc-400">
                      {masteredInRegion}/{regionIslands.length} đảo đã nắm
                    </span>
                  </div>
                  <h2 className="text-lg font-bold tracking-tight text-zinc-900">
                    {region.name}
                  </h2>
                  <p className="text-sm text-zinc-500">{region.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onStartPractice({
                      islandId: regionQueue[0],
                      mode: 'region',
                      title: `Chủ đề: ${region.name}`,
                      queue: regionQueue,
                    })
                  }
                  className="tactile-btn inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-zinc-800"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Luyện cả chủ đề ({regionIslands.length})</span>
                </button>
              </div>

              {/* Tsumego Pro Numbered Question Tiles */}
              <div className="mt-5 grid gap-2.5 border-t border-[#EFECE6] pt-4 sm:grid-cols-2">
                {regionIslands.map((isl, idx) => {
                  const status = isl.progress.status;
                  const badgeStyle =
                    status === 'mastered'
                      ? 'bg-emerald-600 text-white'
                      : status === 'needs_review'
                        ? 'bg-amber-400 text-zinc-950'
                        : 'bg-[#EFECE6] text-zinc-700';

                  return (
                    <button
                      key={isl.id}
                      type="button"
                      onClick={() =>
                        onStartPractice({
                          islandId: isl.id,
                          mode: 'region',
                          title: `Chủ đề: ${region.name}`,
                          queue: regionQueue,
                        })
                      }
                      className="group flex items-center gap-3 rounded-xl border border-[#E6E3DC] bg-[#FAF9F6] px-3.5 py-3 text-left transition hover:border-emerald-400 hover:bg-white"
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums ${badgeStyle}`}
                      >
                        {status === 'mastered' ? (
                          <Check className="h-4 w-4 stroke-[2.5]" />
                        ) : status === 'needs_review' ? (
                          <AlertCircle className="h-4 w-4" />
                        ) : (
                          String(idx + 1).padStart(2, '0')
                        )}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-zinc-900 group-hover:text-emerald-700">
                          {isl.shortTitle}
                        </div>
                        <div className="text-[11px] text-zinc-400">
                          {status === 'mastered'
                            ? 'Đã nắm vững'
                            : status === 'needs_review'
                              ? 'Cần làm lại'
                              : 'Chưa học'}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {(regionLessons.length > 0 || regionNotebooks.length > 0) && (
                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#EFECE6] pt-3 text-xs">
                  {regionLessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => onOpenLesson(lesson.id)}
                      className="inline-flex items-center gap-1.5 font-medium text-zinc-600 hover:text-zinc-950"
                    >
                      <BookMarked className="h-3.5 w-3.5 text-sky-600" />
                      <span>Bài giảng: {lesson.title}</span>
                    </button>
                  ))}
                  {regionNotebooks.map((nb) => (
                    <button
                      key={nb.id}
                      type="button"
                      onClick={() => onOpenNotebook(nb.id)}
                      className="inline-flex items-center gap-1.5 font-medium text-zinc-600 hover:text-zinc-950"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Notebook: {nb.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Compact Upcoming Roadmap Strip */}
      {upcomingRegions.length > 0 && (
        <section className="rounded-2xl border border-dashed border-[#DFDDD4] bg-[#F5F4EF]/60 p-5">
          <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Các chủ đề tiếp theo trong giáo án CS329Z (chờ nạp bộ câu hỏi)
          </div>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {upcomingRegions.map((r) => (
              <div key={r.id} className="flex items-start gap-2.5">
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full opacity-75"
                  style={{ backgroundColor: r.color }}
                />
                <div>
                  <div className="text-xs font-semibold text-zinc-700">
                    {r.orderIndex}. {r.name}
                  </div>
                  <div className="text-[11px] leading-snug text-zinc-500">{r.description}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
