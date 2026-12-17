import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Play,
} from 'lucide-react';
import type {
  IslandWithProgress,
  LessonWithMeta,
  NotebookMeta,
  ProgressStatus,
  Region,
} from '../../shared/types.js';

interface LessonsViewProps {
  regions: Region[];
  lessons: LessonWithMeta[];
  islands: IslandWithProgress[];
  notebooks: NotebookMeta[];
  selectedLessonId: string | null;
  onSelectLesson: (lessonId: string) => void;
  onToggleLessonCompleted: (lessonId: string, completed: boolean) => Promise<void>;
  onStartLessonPractice: (lesson: LessonWithMeta) => void;
  onOpenIsland: (islandId: string, queue?: string[], title?: string) => void;
  onOpenNotebook: (notebookId: string) => void;
}

const STATUS_DOT: Record<ProgressStatus, string> = {
  unseen: 'bg-zinc-300',
  needs_review: 'bg-amber-500',
  mastered: 'bg-emerald-500',
};

export function LessonsView({
  regions,
  lessons,
  islands,
  notebooks,
  selectedLessonId,
  onSelectLesson,
  onToggleLessonCompleted,
  onStartLessonPractice,
  onOpenIsland,
  onOpenNotebook,
}: LessonsViewProps) {
  const [showUpcoming, setShowUpcoming] = useState(false);

  const activeLesson = useMemo(() => {
    return lessons.find((l) => l.id === selectedLessonId) ?? lessons[0] ?? null;
  }, [lessons, selectedLessonId]);

  const islandMap = useMemo(() => {
    const map = new Map<string, IslandWithProgress>();
    for (const isl of islands) map.set(isl.id, isl);
    return map;
  }, [islands]);

  const activeIndex = activeLesson ? lessons.findIndex((l) => l.id === activeLesson.id) : -1;
  const prevLesson = activeIndex > 0 ? lessons[activeIndex - 1] : null;
  const nextLesson =
    activeIndex >= 0 && activeIndex < lessons.length - 1 ? lessons[activeIndex + 1] : null;

  const activeRegion = activeLesson
    ? regions.find((r) => r.id === activeLesson.regionId) ?? null
    : null;
  const activeNotebook = activeLesson?.notebookId
    ? notebooks.find((n) => n.id === activeLesson.notebookId) ?? null
    : null;
  const linkedIslands = activeLesson
    ? activeLesson.islandIds
        .map((id) => islandMap.get(id))
        .filter((x): x is IslandWithProgress => Boolean(x))
    : [];

  const activeRegions = regions.filter((r) => lessons.some((l) => l.regionId === r.id));
  const upcomingRegions = regions.filter((r) => !lessons.some((l) => l.regionId === r.id));

  return (
    <div className="mx-auto min-h-[calc(100vh-56px)] max-w-6xl bg-white md:grid md:grid-cols-[260px_1fr] md:border-x md:border-[#E6E3DC]">
      {/* Left TOC Rail */}
      <aside className="border-b border-[#E6E3DC] bg-[#F5F4EF]/80 px-4 py-6 md:border-r md:border-b-0">
        <div className="px-2 pb-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
            Giáo trình CS329Z
          </div>
          <h1 className="mt-1 text-base font-bold tracking-tight text-zinc-900">
            Tài liệu học tập
          </h1>
        </div>

        <div className="space-y-5">
          {activeRegions.map((region) => {
            const regionLessons = lessons.filter((l) => l.regionId === region.id);
            return (
              <div key={region.id} className="space-y-1.5">
                <div className="flex items-center gap-2 px-2 text-xs font-semibold text-zinc-500">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: region.color }}
                  />
                  <span>
                    {region.orderIndex}. {region.name}
                  </span>
                </div>

                <div className="space-y-1">
                  {regionLessons.map((lesson) => {
                    const isSelected = activeLesson?.id === lesson.id;
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => onSelectLesson(lesson.id)}
                        className={`flex w-full items-start justify-between gap-2 rounded-r-lg border-l-2 px-3 py-2 text-left transition ${
                          isSelected
                            ? 'border-emerald-600 bg-white text-zinc-950 shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
                            : 'border-transparent text-zinc-600 hover:bg-white/60 hover:text-zinc-900'
                        }`}
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="text-[13px] font-semibold leading-snug">
                            {lesson.title}
                          </div>
                          <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                            <span>{lesson.estimatedMinutes} phút</span>
                            {lesson.islandIds.length > 0 && (
                              <span>
                                {lesson.masteredIslandCount}/{lesson.islandIds.length} câu
                              </span>
                            )}
                          </div>
                        </div>
                        {lesson.completed && (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {upcomingRegions.length > 0 && (
          <div className="mt-6 border-t border-[#E6E3DC] pt-4">
            <button
              type="button"
              onClick={() => setShowUpcoming((s) => !s)}
              className="flex w-full items-center justify-between px-2 py-1 text-left text-xs font-medium text-zinc-500 hover:text-zinc-800"
            >
              <span>{upcomingRegions.length} chủ đề tiếp theo</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${showUpcoming ? 'rotate-180' : ''}`}
              />
            </button>
            {showUpcoming && (
              <div className="mt-2 space-y-1 px-2">
                {upcomingRegions.map((r) => (
                  <div key={r.id} className="text-xs text-zinc-400">
                    {r.orderIndex}. {r.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </aside>

      {/* Main Reading Canvas */}
      <section className="min-w-0 bg-white">
        {!activeLesson ? (
          <div className="p-12 text-center text-sm text-zinc-500">Chưa có bài giảng nào.</div>
        ) : (
          <article className="mx-auto max-w-[68ch] px-6 py-8 sm:px-10 sm:py-10">
            {/* Breadcrumb & Mark Read */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-zinc-500">
                {activeRegion && (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-700">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: activeRegion.color }}
                    />
                    <span>{activeRegion.name}</span>
                  </span>
                )}
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{activeLesson.estimatedMinutes} phút đọc</span>
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  void onToggleLessonCompleted(activeLesson.id, !activeLesson.completed)
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  activeLesson.completed
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-[#E6E3DC] bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900'
                }`}
              >
                <CheckCircle2
                  className={`h-3.5 w-3.5 ${
                    activeLesson.completed ? 'text-emerald-600' : 'text-zinc-400'
                  }`}
                />
                <span>{activeLesson.completed ? 'Đã đọc xong' : 'Đánh dấu đã đọc'}</span>
              </button>
            </div>

            {/* Editorial Title */}
            <header className="mt-5 border-b border-[#E6E3DC] pb-6">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-zinc-900 sm:text-[28px] sm:leading-tight">
                {activeLesson.title}
              </h2>
              <p className="mt-2.5 text-[15.5px] leading-relaxed text-zinc-500">
                {activeLesson.subtitle}
              </p>
            </header>

            {/* Body Sections */}
            <div className="mt-8 space-y-8">
              {activeLesson.sections.map((sec, idx) => (
                <section key={idx} className="space-y-3.5">
                  <h3 className="text-lg font-bold tracking-tight text-zinc-900">
                    {sec.heading}
                  </h3>
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-[15.5px] leading-[1.82] text-zinc-700">
                      {p}
                    </p>
                  ))}
                  {sec.example && (
                    <div className="my-2 overflow-hidden rounded-xl border border-[#E6E3DC] bg-[#F8F7F4]">
                      <div className="border-b border-[#E6E3DC] bg-[#F1EFE9] px-4 py-2 text-xs font-bold tracking-tight text-zinc-700">
                        {sec.example.title}
                      </div>
                      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-[1.65] text-zinc-800">
                        {sec.example.lines.join('\n')}
                      </pre>
                      {sec.example.caption && (
                        <div className="border-t border-[#E6E3DC] bg-white/70 px-4 py-2 text-xs leading-relaxed text-zinc-500">
                          {sec.example.caption}
                        </div>
                      )}
                    </div>
                  )}
                  {sec.table && (
                    <div className="my-2 overflow-x-auto rounded-xl border border-[#E6E3DC]">
                      <table className="w-full border-collapse text-left text-[13.5px]">
                        <thead>
                          <tr className="border-b border-[#E6E3DC] bg-[#F5F4EF]">
                            {sec.table.headers.map((h, hIdx) => (
                              <th
                                key={hIdx}
                                className="px-3.5 py-2.5 text-xs font-bold tracking-tight text-zinc-700"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EEECE6] bg-white">
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="align-top">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-3.5 py-2.5 leading-relaxed ${
                                    cIdx === 0
                                      ? 'font-semibold text-zinc-900'
                                      : 'text-zinc-700'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {sec.callout && (
                    <div className="border-l-2 border-emerald-600 bg-[#F4F7F5] py-3 pr-4 pl-4 text-[14.5px] leading-relaxed text-zinc-800">
                      {sec.callout}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Key Takeaway */}
            <div className="mt-10 border-t border-[#E6E3DC] pt-6">
              <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                Ý cốt lõi cần nhớ
              </div>
              <p className="mt-2 text-[15px] leading-relaxed font-medium text-zinc-800">
                {activeLesson.summary}
              </p>
            </div>

            {/* Practice Bridge */}
            <div className="mt-8 rounded-2xl border border-[#E6E3DC] bg-[#F9F8F5] p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">
                    Thực hành theo bài giảng
                  </h4>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    {linkedIslands.length > 0
                      ? `${linkedIslands.length} câu hỏi trắc nghiệm gắn trực tiếp với bài này.`
                      : 'Câu hỏi cho bài giảng này sẽ được bổ sung sau.'}
                  </p>
                </div>
                {linkedIslands.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onStartLessonPractice(activeLesson)}
                    className="tactile-btn inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-[0_2px_0_#065f46] hover:bg-emerald-700"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Luyện {linkedIslands.length} câu hỏi của bài này</span>
                  </button>
                )}
              </div>

              {linkedIslands.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {linkedIslands.map((isl) => (
                    <button
                      key={isl.id}
                      type="button"
                      onClick={() =>
                        onOpenIsland(
                          isl.id,
                          activeLesson.islandIds,
                          `Bài giảng: ${activeLesson.title}`
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-lg border border-[#E6E3DC] bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 transition hover:border-emerald-400"
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${STATUS_DOT[isl.progress.status]}`}
                      />
                      <span>{isl.shortTitle}</span>
                    </button>
                  ))}
                </div>
              )}

              {activeNotebook && (
                <div className="mt-4 border-t border-[#E6E3DC] pt-3">
                  <button
                    type="button"
                    onClick={() => onOpenNotebook(activeNotebook.id)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Mở Notebook thực hành: {activeNotebook.title}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Prev / Next Lesson */}
            {(prevLesson || nextLesson) && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E3DC] pt-5">
                {prevLesson ? (
                  <button
                    type="button"
                    onClick={() => onSelectLesson(prevLesson.id)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-zinc-950"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>{prevLesson.title}</span>
                  </button>
                ) : (
                  <span />
                )}

                {nextLesson && (
                  <button
                    type="button"
                    onClick={() => onSelectLesson(nextLesson.id)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-zinc-950"
                  >
                    <span>{nextLesson.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}
          </article>
        )}
      </section>
    </div>
  );
}
