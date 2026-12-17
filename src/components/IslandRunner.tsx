import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Flame,
  NotebookPen,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { api } from '../api/client.js';
import type {
  AnswerResponse,
  EdgeRelation,
  IslandDetailResponse,
  IslandWithProgress,
  PracticeMode,
  ProgressStatus,
  Region,
} from '../../shared/types.js';

interface IslandRunnerProps {
  islandId: string;
  mode: PracticeMode;
  sessionTitle?: string;
  queue?: string[];
  allIslands: IslandWithProgress[];
  regions: Region[];
  solvedCount: number;
  streakCount: number;
  onRecordAttempt: (isCorrect: boolean) => void;
  onBack: () => void;
  onJumpToIsland: (nextIslandId: string, nextQueue?: string[]) => void;
  onRequestNext: () => Promise<void>;
  onOpenLesson: (lessonId: string) => void;
  onOpenNotebook: (notebookId: string) => void;
  onProgressChanged: () => Promise<void>;
}

const RELATION_BADGE: Record<EdgeRelation, { label: string; className: string }> = {
  foundation: {
    label: 'Nền tảng',
    className: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  contrast: {
    label: 'So sánh',
    className: 'bg-violet-50 text-violet-800 border-violet-200',
  },
  solution: {
    label: 'Vấn đề và cách xử lý',
    className: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
};

const STATUS_DOT: Record<ProgressStatus, string> = {
  unseen: 'bg-zinc-300',
  needs_review: 'bg-amber-500',
  mastered: 'bg-emerald-500',
};

const MODE_LABEL: Record<PracticeMode, string> = {
  random: 'Ngẫu nhiên',
  region: 'Theo chủ đề',
  quiz: 'Bài ngắn',
  lesson: 'Theo bài giảng',
  review: 'Ôn tập',
  graph: 'Theo đồ thị',
};

export function IslandRunner({
  islandId,
  mode,
  sessionTitle,
  queue,
  allIslands,
  regions,
  solvedCount,
  streakCount,
  onRecordAttempt,
  onBack,
  onJumpToIsland,
  onRequestNext,
  onOpenLesson,
  onOpenNotebook,
  onProgressChanged,
}: IslandRunnerProps) {
  const [detail, setDetail] = useState<IslandDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [advancing, setAdvancing] = useState(false);
  const [result, setResult] = useState<AnswerResponse | null>(null);

  const [noteOpen, setNoteOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedMsg, setNoteSavedMsg] = useState(false);

  const islandStatusMap = useMemo(() => {
    const map = new Map<string, ProgressStatus>();
    for (const isl of allIslands) map.set(isl.id, isl.progress.status);
    return map;
  }, [allIslands]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSelectedOptionId(null);
    setResult(null);
    setNoteOpen(false);
    setNoteSavedMsg(false);

    api
      .getIsland(islandId)
      .then((data) => {
        if (!active) return;
        setDetail(data);
        setNoteDraft(data.progress.note ?? '');
        setError(null);
      })
      .catch((err: Error) => {
        if (!active) return;
        setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [islandId]);

  const queueIndex = queue ? queue.indexOf(islandId) : -1;
  const hasNextInQueue = queue !== undefined && queueIndex >= 0 && queueIndex < queue.length - 1;
  const nextQueueIslandId = hasNextInQueue && queue ? queue[queueIndex + 1] : null;

  async function handleSubmit() {
    if (!detail || !selectedOptionId || submitting) return;
    setSubmitting(true);
    try {
      const res = await api.submitAnswer(detail.island.id, selectedOptionId);
      setResult(res);
      onRecordAttempt(res.isCorrect);
      setDetail((prev) =>
        prev
          ? {
              ...prev,
              progress: res.progress,
              relatedIslands: res.relatedIslands,
            }
          : prev
      );
      await onProgressChanged();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleNext() {
    if (advancing) return;
    if (nextQueueIslandId) {
      onJumpToIsland(nextQueueIslandId, queue);
      return;
    }
    setAdvancing(true);
    try {
      await onRequestNext();
    } finally {
      setAdvancing(false);
    }
  }

  function handleRetry() {
    setResult(null);
    setSelectedOptionId(null);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (!detail) return;
      if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) return;

      if (!result) {
        const idx = ['1', '2', '3', '4'].indexOf(e.key);
        if (idx !== -1 && detail.island.options[idx]) {
          setSelectedOptionId(detail.island.options[idx].id);
        } else if (e.key === 'Enter' && selectedOptionId && !submitting) {
          e.preventDefault();
          void handleSubmit();
        }
      } else {
        if (e.key === 'Enter' || e.key === 'ArrowRight') {
          e.preventDefault();
          void handleNext();
        } else if ((e.key === 'r' || e.key === 'R') && !result.isCorrect) {
          e.preventDefault();
          handleRetry();
        }
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  async function handleToggleBookmark() {
    if (!detail) return;
    const next = !detail.progress.bookmarked;
    const res = await api.updateProgress(detail.island.id, { bookmarked: next });
    setDetail({ ...detail, progress: res.progress });
    await onProgressChanged();
  }

  async function handleSaveNote() {
    if (!detail) return;
    const res = await api.updateProgress(detail.island.id, { note: noteDraft });
    setDetail({ ...detail, progress: res.progress });
    setNoteSavedMsg(true);
    setTimeout(() => setNoteSavedMsg(false), 1800);
    await onProgressChanged();
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center text-sm text-zinc-500">
        Đang tải câu hỏi...
      </div>
    );
  }

  if (error || !detail) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-sm text-rose-800">
          {error || 'Không tìm thấy hòn đảo này.'}
        </div>
      </div>
    );
  }

  const { island, progress, relatedIslands, notebook, lesson } = detail;
  const region = regions.find((r) => r.id === island.regionId);
  const isEndOfQueue = queue !== undefined && queueIndex >= 0 && !hasNextInQueue;

  return (
    <div className="flex min-h-[calc(100vh-56px)] flex-col justify-between bg-[#F9F8F5]">
      <div className="mx-auto w-full max-w-2xl flex-1 space-y-6 px-4 pt-5 pb-10 sm:px-6">
        {/* Session Header & Tsumego Numbered Strip */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-zinc-500 transition hover:bg-[#EFECE6] hover:text-zinc-900"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Thoát</span>
              </button>
              <span className="h-3.5 w-px bg-[#DFDDD4]" />
              <span className="text-xs font-semibold text-zinc-700">
                {sessionTitle || MODE_LABEL[mode]}
              </span>
            </div>

            <div className="flex items-center gap-2.5 text-xs font-semibold text-zinc-600">
              {region && (
                <span className="hidden items-center gap-1.5 sm:inline-flex">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: region.color }}
                  />
                  <span className="text-zinc-500">{region.name}</span>
                </span>
              )}
              <span className="rounded-full border border-[#E6E3DC] bg-white px-2.5 py-0.5 tabular-nums">
                Đã giải {solvedCount}
              </span>
              {streakCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-800">
                  <Flame className="h-3 w-3 fill-amber-500 text-amber-500" />
                  <span>{streakCount}</span>
                </span>
              )}
            </div>
          </div>

          {queue && queue.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {queue.map((qId, idx) => {
                const st = islandStatusMap.get(qId) ?? 'unseen';
                const isCurrent = qId === island.id;
                const pillStyle =
                  st === 'mastered'
                    ? 'bg-emerald-600 text-white border-emerald-700'
                    : st === 'needs_review'
                      ? 'bg-amber-400 text-zinc-950 border-amber-500'
                      : 'bg-white text-zinc-600 border-[#DFDDD4] hover:border-zinc-400';
                return (
                  <button
                    key={qId}
                    type="button"
                    onClick={() => onJumpToIsland(qId, queue)}
                    className={`flex h-7 min-w-7 items-center justify-center rounded-lg border px-2 text-xs font-bold tabular-nums transition ${pillStyle} ${
                      isCurrent ? 'ring-2 ring-zinc-900 ring-offset-2 ring-offset-[#F9F8F5]' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Focused Question Prompt */}
        <div className="space-y-4">
          <h1 className="text-xl leading-[1.45] font-bold tracking-[-0.015em] text-zinc-900 sm:text-[22px]">
            {island.prompt}
          </h1>

          {island.snippetLines && island.snippetLines.length > 0 && (
            <div className="rounded-xl border border-zinc-800 bg-[#161618] p-4 font-mono text-xs leading-relaxed text-zinc-100 sm:text-[13px]">
              {island.snippetLines.map((line, i) => (
                <div key={i} className="py-0.5">
                  {line}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Multiple-Choice Cards with Inline Feedback */}
        <div className="space-y-2.5">
          {island.options.map((opt, idx) => {
            const isSelected = selectedOptionId === opt.id;
            const isSubmitted = result !== null;
            const isCorrectOption = isSubmitted && result.correctOptionId === opt.id;
            const isWrongChosen = isSubmitted && isSelected && !result.isCorrect;

            let cardStyle =
              'border-[#E6E3DC] bg-white hover:border-zinc-400 text-zinc-800';
            if (isCorrectOption) {
              cardStyle = 'border-emerald-500 bg-emerald-50/70 text-emerald-950';
            } else if (isWrongChosen) {
              cardStyle = 'border-amber-500 bg-amber-50/70 text-amber-950';
            } else if (isSelected) {
              cardStyle = 'border-zinc-900 bg-white text-zinc-950 shadow-sm';
            }

            const showFeedbackHere = isSubmitted && isSelected;

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isSubmitted}
                onClick={() => setSelectedOptionId(opt.id)}
                className={`w-full rounded-xl border-2 px-4 py-3.5 text-left transition ${cardStyle} ${
                  isSubmitted ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-bold tabular-nums ${
                      isCorrectOption
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : isWrongChosen
                          ? 'border-amber-500 bg-amber-500 text-white'
                          : isSelected
                            ? 'border-zinc-900 bg-zinc-900 text-white'
                            : 'border-[#DFDDD4] bg-[#F5F4EF] text-zinc-500'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[14.5px] leading-relaxed font-medium">{opt.label}</div>
                    {showFeedbackHere && (
                      <div
                        className={`mt-2.5 border-t pt-2.5 text-[13.5px] leading-relaxed ${
                          result.isCorrect
                            ? 'border-emerald-200 text-emerald-900'
                            : 'border-amber-200 text-amber-900'
                        }`}
                      >
                        {result.selectedFeedback}
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Island of Knowledge Editorial Reveal */}
        {result && (
          <div className="animate-fade-in space-y-5 pt-1">
            <article className="rounded-2xl border border-[#E6E3DC] border-l-[4px] border-l-emerald-600 bg-white p-6 shadow-[0_2px_8px_rgba(0,0,0,0.03)] sm:p-7">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                Hòn đảo kiến thức
              </div>
              <h2 className="mt-1.5 text-xl font-bold leading-snug tracking-tight text-zinc-900">
                {result.knowledge.title}
              </h2>

              <div className="mt-4 space-y-3.5 text-[15px] leading-[1.78] text-zinc-700">
                {result.knowledge.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {result.knowledge.comparison && (
                <div className="mt-5 grid gap-3 rounded-xl border border-[#E6E3DC] bg-[#F9F8F5] p-3.5 sm:grid-cols-2">
                  <div className="rounded-lg bg-white p-3.5">
                    <div className="text-sm font-bold text-zinc-900">
                      {result.knowledge.comparison.leftTitle}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                      {result.knowledge.comparison.leftText}
                    </p>
                  </div>
                  <div className="rounded-lg bg-white p-3.5">
                    <div className="text-sm font-bold text-zinc-900">
                      {result.knowledge.comparison.rightTitle}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                      {result.knowledge.comparison.rightText}
                    </p>
                  </div>
                </div>
              )}

              {/* Subtle Utility Strip */}
              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#EFECE6] pt-4">
                <button
                  type="button"
                  onClick={() => void handleToggleBookmark()}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                    progress.bookmarked
                      ? 'border-amber-300 bg-amber-50 text-amber-900'
                      : 'border-[#E6E3DC] bg-white text-zinc-600 hover:bg-[#F5F4EF]'
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${progress.bookmarked ? 'fill-current' : ''}`}
                  />
                  <span>{progress.bookmarked ? 'Đã lưu đảo' : 'Lưu đảo này'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setNoteOpen((o) => !o)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E3DC] bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:bg-[#F5F4EF]"
                >
                  <NotebookPen className="h-3.5 w-3.5" />
                  <span>Ghi chú</span>
                </button>

                {lesson && (
                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E3DC] bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:border-sky-300 hover:text-sky-800"
                  >
                    <BookMarked className="h-3.5 w-3.5 text-sky-600" />
                    <span>Đọc bài giảng</span>
                  </button>
                )}

                {notebook && (
                  <button
                    type="button"
                    onClick={() => onOpenNotebook(notebook.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E3DC] bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 transition hover:border-emerald-300 hover:text-emerald-800"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Thử trong Notebook</span>
                  </button>
                )}
              </div>

              {noteOpen && (
                <div className="mt-4 space-y-2 border-t border-[#EFECE6] pt-4">
                  <textarea
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    rows={3}
                    placeholder="Ghi lại ý hiểu của riêng bạn về hòn đảo này..."
                    className="w-full rounded-xl border border-[#E6E3DC] bg-[#F9F8F5] p-3 text-sm text-zinc-800 placeholder:text-zinc-400 focus:border-emerald-600 focus:bg-white focus:outline-none"
                  />
                  <div className="flex items-center justify-end gap-3">
                    {noteSavedMsg && (
                      <span className="text-xs font-medium text-emerald-700">Đã lưu ghi chú</span>
                    )}
                    <button
                      type="button"
                      onClick={() => void handleSaveNote()}
                      className="rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800"
                    >
                      Lưu ghi chú
                    </button>
                  </div>
                </div>
              )}
            </article>

            {/* Related Islands Bridges */}
            {relatedIslands.length > 0 && (
              <section className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Các hòn đảo liên quan
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {relatedIslands.map((rel) => {
                    const badge = RELATION_BADGE[rel.relation];
                    return (
                      <button
                        key={`${rel.islandId}-${rel.relation}`}
                        type="button"
                        onClick={() => onJumpToIsland(rel.islandId)}
                        className="group flex flex-col justify-between gap-2 rounded-xl border border-[#E6E3DC] bg-white p-3.5 text-left transition hover:border-emerald-400"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <span
                              className={`h-2 w-2 shrink-0 rounded-full ${STATUS_DOT[rel.status]}`}
                            />
                            <span className="truncate text-sm font-bold text-zinc-900 group-hover:text-emerald-700">
                              {rel.shortTitle}
                            </span>
                          </div>
                          <span
                            className={`shrink-0 whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${badge.className}`}
                          >
                            {badge.label}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-zinc-500">{rel.label}</p>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      {/* Docked Sticky Bottom Action Bar */}
      <div className="sticky bottom-0 z-20 border-t border-[#E6E3DC] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          {!result ? (
            <>
              <span className="text-xs text-zinc-400">
                Phím 1–4 để chọn · Enter để kiểm tra
              </span>
              <button
                type="button"
                disabled={!selectedOptionId || submitting}
                onClick={() => void handleSubmit()}
                className="tactile-btn rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white shadow-[0_2px_0_#065f46] hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-[#EFECE6] disabled:text-zinc-400 disabled:shadow-none"
              >
                {submitting ? 'Đang kiểm tra...' : 'Kiểm tra'}
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 text-sm font-semibold">
                {result.isCorrect ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <span className="text-emerald-800">Chính xác</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-amber-600" />
                    <span className="text-amber-800">Cần xem lại</span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2">
                {!result.isCorrect && (
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E3DC] bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-[#F5F4EF]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Làm lại (R)</span>
                  </button>
                )}

                {isEndOfQueue && (
                  <button
                    type="button"
                    onClick={onBack}
                    className="rounded-xl border border-[#E6E3DC] bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-[#F5F4EF]"
                  >
                    Hoàn thành
                  </button>
                )}

                <button
                  type="button"
                  disabled={advancing}
                  onClick={() => void handleNext()}
                  className="tactile-btn inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-bold text-white shadow-[0_2px_0_#065f46] hover:bg-emerald-700"
                >
                  {isEndOfQueue ? (
                    <Shuffle className="h-3.5 w-3.5" />
                  ) : null}
                  <span>{advancing ? 'Đang tải...' : 'Câu tiếp theo'}</span>
                  {!isEndOfQueue && <ArrowRight className="h-3.5 w-3.5" />}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
