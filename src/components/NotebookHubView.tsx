import { Fragment, useEffect, useState } from 'react';
import { BookOpen, Check, Copy, Download } from 'lucide-react';
import { api } from '../api/client.js';
import type { NotebookDetail, NotebookMeta, Region } from '../../shared/types.js';

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-zinc-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={idx} className="rounded bg-[#EFECE6] px-1.5 py-0.5 text-xs text-zinc-800">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function renderMarkdownCell(source: string) {
  const blocks = source.split(/\n\n+/);
  return blocks.map((block, i) => {
    const trimmed = block.trim();
    if (trimmed.startsWith('## ')) {
      return (
        <h4 key={i} className="text-sm font-bold text-zinc-900">
          {renderInlineBold(trimmed.slice(3))}
        </h4>
      );
    }
    if (trimmed.startsWith('# ')) {
      return (
        <h3 key={i} className="text-base font-bold text-zinc-900">
          {renderInlineBold(trimmed.slice(2))}
        </h3>
      );
    }
    return (
      <p key={i} className="text-sm leading-relaxed text-zinc-700">
        {renderInlineBold(trimmed)}
      </p>
    );
  });
}

interface NotebookHubViewProps {
  notebooks: NotebookMeta[];
  regions: Region[];
  selectedNotebookId: string | null;
  onSelectNotebook: (id: string) => void;
  onOpenIsland: (islandId: string) => void;
}

export function NotebookHubView({
  notebooks,
  regions,
  selectedNotebookId,
  onSelectNotebook,
  onOpenIsland,
}: NotebookHubViewProps) {
  const activeId = selectedNotebookId ?? notebooks[0]?.id ?? null;
  const [detail, setDetail] = useState<NotebookDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!activeId) return;
    let active = true;
    setLoading(true);
    api
      .getNotebook(activeId)
      .then((d) => {
        if (active) setDetail(d);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeId]);

  const regionName = (regionId: string) =>
    regions.find((r) => r.id === regionId)?.name ?? regionId;

  function handleCopyCode(idx: number, code: string) {
    void navigator.clipboard?.writeText(code);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  }

  return (
    <div className="mx-auto min-h-[calc(100vh-56px)] max-w-6xl bg-white md:grid md:grid-cols-[260px_1fr] md:border-x md:border-[#E6E3DC]">
      {/* Left Rail */}
      <aside className="border-b border-[#E6E3DC] bg-[#F5F4EF]/80 px-4 py-6 md:border-r md:border-b-0">
        <div className="px-2 pb-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
            Thực hành Python
          </div>
          <h1 className="mt-1 text-base font-bold tracking-tight text-zinc-900">
            Notebook mẫu
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-zinc-500">
            Xem trước hoặc tải file .ipynb chạy trực tiếp không cần API key.
          </p>
        </div>

        <div className="space-y-1.5">
          {notebooks.map((nb) => {
            const isSelected = nb.id === activeId;
            return (
              <button
                key={nb.id}
                type="button"
                onClick={() => onSelectNotebook(nb.id)}
                className={`w-full rounded-r-lg border-l-2 px-3 py-2.5 text-left transition ${
                  isSelected
                    ? 'border-emerald-600 bg-white text-zinc-950 shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
                    : 'border-transparent text-zinc-600 hover:bg-white/60 hover:text-zinc-900'
                }`}
              >
                <div className="text-[11px] font-semibold text-zinc-400">
                  {regionName(nb.regionId)}
                </div>
                <div className="mt-0.5 text-[13px] font-semibold leading-snug">{nb.title}</div>
                <div className="mt-1 font-mono text-[11px] text-zinc-400">{nb.filename}</div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Main Content */}
      <section className="min-w-0 bg-white">
        {loading || !detail ? (
          <div className="p-12 text-center text-sm text-zinc-500">
            Đang tải nội dung notebook...
          </div>
        ) : (
          <div className="mx-auto max-w-[74ch] space-y-6 px-6 py-8 sm:px-10">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6E3DC] pb-5">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{regionName(detail.regionId)}</span>
                </div>
                <h2 className="text-xl font-bold tracking-tight text-zinc-900">{detail.title}</h2>
                <p className="text-sm leading-relaxed text-zinc-500">{detail.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => api.downloadNotebook(detail.id, detail.filename)}
                className="tactile-btn inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-[0_2px_0_#065f46] hover:bg-emerald-700"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Tải {detail.filename}</span>
              </button>
            </div>

            {detail.linkedIslands.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-zinc-400">Hòn đảo liên kết:</span>
                {detail.linkedIslands.map((isl) => (
                  <button
                    key={isl.id}
                    type="button"
                    onClick={() => onOpenIsland(isl.id)}
                    className="rounded-lg border border-[#E6E3DC] bg-[#F9F8F5] px-2.5 py-1 text-xs font-semibold text-zinc-700 transition hover:border-emerald-400 hover:text-emerald-800"
                  >
                    {isl.shortTitle}
                  </button>
                ))}
              </div>
            )}

            <div className="space-y-4">
              {detail.cells.map((cell, idx) =>
                cell.cellType === 'markdown' ? (
                  <div
                    key={idx}
                    className="space-y-2 rounded-xl border border-[#EFECE6] bg-[#FAF9F6] p-4"
                  >
                    {renderMarkdownCell(cell.source)}
                  </div>
                ) : (
                  <div key={idx} className="overflow-hidden rounded-xl border border-zinc-800">
                    <div className="flex items-center justify-between border-b border-zinc-800 bg-[#1E1E22] px-3.5 py-1.5">
                      <span className="text-[11px] font-medium text-zinc-400">Python</span>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(idx, cell.source)}
                        className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-zinc-300 hover:bg-zinc-700 hover:text-white"
                      >
                        {copiedIdx === idx ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" />
                            <span>Đã chép</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Sao chép</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="overflow-x-auto bg-[#161618] p-4 text-xs leading-relaxed text-zinc-100">
                      <code>{cell.source}</code>
                    </pre>
                  </div>
                )
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
