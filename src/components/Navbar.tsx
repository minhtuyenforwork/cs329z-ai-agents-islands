import { BookMarked, BookOpen, Compass, Map, RotateCcw, Sparkles } from 'lucide-react';
import type { OverviewStats } from '../../shared/types.js';

export type AppTab = 'lessons' | 'path' | 'graph' | 'review' | 'notebooks';

interface NavbarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  stats: OverviewStats;
  onResetProgress: () => void;
}

export function Navbar({ activeTab, onSelectTab, stats, onResetProgress }: NavbarProps) {
  const tabs: Array<{
    id: AppTab;
    label: string;
    icon: typeof Compass;
    badge?: number;
  }> = [
    { id: 'lessons', label: 'Bài giảng', icon: BookMarked },
    { id: 'path', label: 'Luyện tập', icon: Compass },
    { id: 'graph', label: 'Bản đồ đảo', icon: Map },
    {
      id: 'review',
      label: 'Ôn tập',
      icon: Sparkles,
      badge: stats.needsReviewCount > 0 ? stats.needsReviewCount : undefined,
    },
    { id: 'notebooks', label: 'Notebook', icon: BookOpen },
  ];

  const pct =
    stats.totalIslands > 0
      ? Math.round((stats.masteredCount / stats.totalIslands) * 100)
      : 0;

  return (
    <header className="sticky top-0 z-30 h-14 border-b border-[#E6E3DC] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => onSelectTab('path')}
          className="flex shrink-0 items-center gap-2.5 text-left"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold tracking-tight text-white">
            AI
          </span>
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className="text-sm font-bold tracking-[-0.02em] text-zinc-900">CS329Z</span>
            <span className="hidden h-3.5 w-px bg-[#E6E3DC] md:inline-block" />
            <span className="hidden text-xs font-medium text-zinc-500 md:inline-block">
              Quần đảo Kiến thức
            </span>
          </div>
        </button>

        <nav
          className="flex h-full shrink-0 items-center gap-1 overflow-x-auto sm:gap-2"
          aria-label="Điều hướng chính"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`relative flex h-full items-center gap-1.5 whitespace-nowrap px-2.5 text-[13px] font-medium transition sm:px-3 ${
                  isActive ? 'text-zinc-950 font-semibold' : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-emerald-600' : ''}`} />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                    {tab.badge}
                  </span>
                )}
                {isActive && (
                  <span className="absolute right-1.5 bottom-0 left-1.5 h-0.5 rounded-full bg-emerald-600" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <div className="hidden items-center gap-2.5 whitespace-nowrap md:flex">
            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[#EFECE6]">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-xs font-semibold tabular-nums text-zinc-600">
              {stats.masteredCount}/{stats.totalIslands}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Đặt lại toàn bộ tiến độ học hiện tại?')) {
                onResetProgress();
              }
            }}
            title="Đặt lại tiến độ"
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-[#F2F0EB] hover:text-zinc-700"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
