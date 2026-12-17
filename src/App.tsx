import { useState } from 'react';
import { Navbar, type AppTab } from './components/Navbar.js';
import { LessonsView } from './components/LessonsView.js';
import { PathView } from './components/PathView.js';
import { GraphView } from './components/GraphView.js';
import { IslandRunner } from './components/IslandRunner.js';
import { ReviewView } from './components/ReviewView.js';
import { NotebookHubView } from './components/NotebookHubView.js';
import { useAppData } from './hooks/useAppData.js';
import { api } from './api/client.js';
import type { LessonWithMeta, PracticeMode, RegionId } from '../shared/types.js';

interface ActivePracticeSession {
  islandId: string;
  mode: PracticeMode;
  title?: string;
  queue?: string[];
  seenIds: string[];
  solvedCount: number;
  streakCount: number;
  randomFilter?: { regionId?: RegionId; unmasteredOnly?: boolean };
}

export function App() {
  const { overview, loading, error, refresh, resetProgress } = useAppData();

  const [activeTab, setActiveTab] = useState<AppTab>('path');
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [selectedNotebookId, setSelectedNotebookId] = useState<string | null>(null);
  const [session, setSession] = useState<ActivePracticeSession | null>(null);

  function startPractice(opts: {
    islandId: string;
    mode: PracticeMode;
    title?: string;
    queue?: string[];
    randomFilter?: { regionId?: RegionId; unmasteredOnly?: boolean };
  }) {
    setSession({
      islandId: opts.islandId,
      mode: opts.mode,
      title: opts.title,
      queue: opts.queue,
      seenIds: [opts.islandId],
      solvedCount: 0,
      streakCount: 0,
      randomFilter: opts.randomFilter,
    });
  }

  async function startRandomPractice(filter: {
    regionId?: RegionId;
    unmasteredOnly?: boolean;
  }) {
    const res = await api.getNextPractice({
      mode: 'random',
      regionId: filter.regionId,
      unmasteredOnly: filter.unmasteredOnly,
    });
    if (!res.islandId) return;
    const regionName = filter.regionId
      ? overview?.regions.find((r) => r.id === filter.regionId)?.name
      : undefined;
    startPractice({
      islandId: res.islandId,
      mode: 'random',
      title: regionName ? `Ngẫu nhiên: ${regionName}` : 'Ngẫu nhiên toàn kho',
      randomFilter: filter,
    });
  }

  function jumpToIsland(nextIslandId: string, nextQueue?: string[]) {
    setSession((prev) => {
      if (!prev) {
        return {
          islandId: nextIslandId,
          mode: 'graph',
          queue: nextQueue,
          seenIds: [nextIslandId],
          solvedCount: 0,
          streakCount: 0,
        };
      }
      const nextSeen = prev.seenIds.includes(nextIslandId)
        ? prev.seenIds
        : [...prev.seenIds, nextIslandId];
      return {
        ...prev,
        islandId: nextIslandId,
        queue: nextQueue ?? (prev.queue?.includes(nextIslandId) ? prev.queue : undefined),
        seenIds: nextSeen,
      };
    });
  }

  async function requestNextPractice() {
    if (!session) return;
    const nextMode =
      session.mode === 'graph' || session.mode === 'review' ? session.mode : 'random';
    const res = await api.getNextPractice({
      mode: nextMode,
      currentIslandId: session.islandId,
      excludeIds: session.seenIds,
      regionId: session.randomFilter?.regionId,
      unmasteredOnly: session.randomFilter?.unmasteredOnly,
    });
    if (!res.islandId) {
      setSession(null);
      return;
    }
    const nextId = res.islandId;
    setSession((prev) => {
      if (!prev) return null;
      const nextSeen = prev.seenIds.includes(nextId) ? [nextId] : [...prev.seenIds, nextId];
      return {
        ...prev,
        mode: nextMode,
        title: nextMode === 'random' ? prev.title || 'Ngẫu nhiên liên tục' : prev.title,
        islandId: nextId,
        queue: undefined,
        seenIds: nextSeen,
      };
    });
  }

  function recordAttempt(isCorrect: boolean) {
    setSession((prev) =>
      prev
        ? {
            ...prev,
            solvedCount: prev.solvedCount + 1,
            streakCount: isCorrect ? prev.streakCount + 1 : 0,
          }
        : prev
    );
  }

  function openLesson(lessonId: string) {
    setSession(null);
    setSelectedLessonId(lessonId);
    setActiveTab('lessons');
  }

  function startLessonPractice(lesson: LessonWithMeta) {
    if (lesson.islandIds.length === 0) return;
    startPractice({
      islandId: lesson.islandIds[0],
      mode: 'lesson',
      title: `Bài giảng: ${lesson.title}`,
      queue: lesson.islandIds,
    });
  }

  function openNotebook(notebookId: string) {
    setSession(null);
    setSelectedNotebookId(notebookId);
    setActiveTab('notebooks');
  }

  async function toggleLessonCompleted(lessonId: string, completed: boolean) {
    await api.updateLessonProgress(lessonId, completed);
    await refresh();
  }

  if (loading && !overview) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F9F8F5] text-sm text-zinc-500">
        Đang khởi tạo Quần đảo Kiến thức...
      </div>
    );
  }

  if (error || !overview) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <div className="rounded-2xl border border-rose-200 bg-white p-6 text-center shadow-sm">
          <h1 className="text-base font-bold text-zinc-900">Không kết nối được máy chủ</h1>
          <p className="mt-2 text-sm text-zinc-600">{error || 'Vui lòng kiểm tra backend API.'}</p>
          <button
            type="button"
            onClick={() => void refresh()}
            className="mt-4 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F8F5]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setSession(null);
          setActiveTab(tab);
        }}
        stats={overview.stats}
        onResetProgress={() => void resetProgress()}
      />

      <main>
        {session ? (
          <IslandRunner
            islandId={session.islandId}
            mode={session.mode}
            sessionTitle={session.title}
            queue={session.queue}
            allIslands={overview.islands}
            regions={overview.regions}
            solvedCount={session.solvedCount}
            streakCount={session.streakCount}
            onRecordAttempt={recordAttempt}
            onBack={() => setSession(null)}
            onJumpToIsland={jumpToIsland}
            onRequestNext={requestNextPractice}
            onOpenLesson={openLesson}
            onOpenNotebook={openNotebook}
            onProgressChanged={refresh}
          />
        ) : activeTab === 'lessons' ? (
          <LessonsView
            regions={overview.regions}
            lessons={overview.lessons}
            islands={overview.islands}
            notebooks={overview.notebooks}
            selectedLessonId={selectedLessonId}
            onSelectLesson={setSelectedLessonId}
            onToggleLessonCompleted={toggleLessonCompleted}
            onStartLessonPractice={startLessonPractice}
            onOpenIsland={(id, queue, title) =>
              startPractice({ islandId: id, mode: 'lesson', title, queue })
            }
            onOpenNotebook={openNotebook}
          />
        ) : activeTab === 'path' ? (
          <PathView
            regions={overview.regions}
            lessons={overview.lessons}
            quizzes={overview.quizzes}
            islands={overview.islands}
            notebooks={overview.notebooks}
            onStartPractice={startPractice}
            onStartRandom={(filter) => void startRandomPractice(filter)}
            onOpenLesson={openLesson}
            onOpenNotebook={openNotebook}
          />
        ) : activeTab === 'graph' ? (
          <GraphView
            regions={overview.regions}
            nodes={overview.islands}
            edges={overview.edges}
            onOpenIsland={(id) =>
              startPractice({ islandId: id, mode: 'graph', title: 'Đi theo đồ thị' })
            }
          />
        ) : activeTab === 'review' ? (
          <ReviewView
            regions={overview.regions}
            islands={overview.islands}
            onOpenIsland={(id, queue) =>
              startPractice({
                islandId: id,
                mode: 'review',
                title: queue ? 'Ôn tập câu cần nhớ' : 'Luyện theo kho câu hỏi',
                queue,
              })
            }
          />
        ) : (
          <NotebookHubView
            notebooks={overview.notebooks}
            regions={overview.regions}
            selectedNotebookId={selectedNotebookId}
            onSelectNotebook={setSelectedNotebookId}
            onOpenIsland={(id) =>
              startPractice({ islandId: id, mode: 'graph', title: 'Từ Notebook thực hành' })
            }
          />
        )}
      </main>
    </div>
  );
}

export default App;
