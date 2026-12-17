import { useMemo, useRef, useState } from 'react';
import { ArrowRight, Crosshair, Search, X, ZoomIn, ZoomOut } from 'lucide-react';
import type {
  EdgeRelation,
  IslandEdge,
  IslandWithProgress,
  ProgressStatus,
  Region,
  RegionId,
} from '../../shared/types.js';

interface GraphViewProps {
  regions: Region[];
  nodes: IslandWithProgress[];
  edges: IslandEdge[];
  onOpenIsland: (islandId: string) => void;
}

const WORLD_W = 2800;
const WORLD_H = 2160;

const RELATION_META: Record<
  EdgeRelation,
  { label: string; stroke: string; dash?: string; badgeBg: string; badgeText: string }
> = {
  foundation: {
    label: 'Nền tảng',
    stroke: '#0284C7',
    badgeBg: 'bg-sky-50 border-sky-200',
    badgeText: 'text-sky-800',
  },
  contrast: {
    label: 'So sánh',
    stroke: '#7C3AED',
    dash: '6 4',
    badgeBg: 'bg-violet-50 border-violet-200',
    badgeText: 'text-violet-800',
  },
  solution: {
    label: 'Vấn đề và cách xử lý',
    stroke: '#059669',
    badgeBg: 'bg-emerald-50 border-emerald-200',
    badgeText: 'text-emerald-800',
  },
};

const STATUS_STYLE: Record<
  ProgressStatus,
  { fill: string; stroke: string; dot: string; text: string; label: string }
> = {
  unseen: {
    fill: '#FFFFFF',
    stroke: '#D4D1C8',
    dot: '#A1A1AA',
    text: '#27272A',
    label: 'Chưa học',
  },
  needs_review: {
    fill: '#FFFBEB',
    stroke: '#D97706',
    dot: '#D97706',
    text: '#92400E',
    label: 'Cần ôn',
  },
  mastered: {
    fill: '#ECFDF5',
    stroke: '#059669',
    dot: '#059669',
    text: '#065F46',
    label: 'Đã nắm',
  },
};

export function GraphView({ regions, nodes, edges, onOpenIsland }: GraphViewProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProgressStatus | 'all'>('all');
  const [regionFilter, setRegionFilter] = useState<RegionId | 'all'>('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const nodeMap = useMemo(() => {
    const map = new Map<string, IslandWithProgress>();
    for (const n of nodes) map.set(n.id, n);
    return map;
  }, [nodes]);

  const regionMap = useMemo(() => {
    const map = new Map<string, Region>();
    for (const r of regions) map.set(r.id, r);
    return map;
  }, [regions]);

  const matchingIds = useMemo(() => {
    const q = search.trim().toLowerCase();
    const set = new Set<string>();
    for (const n of nodes) {
      const matchStatus = statusFilter === 'all' || n.progress.status === statusFilter;
      const matchRegion = regionFilter === 'all' || n.regionId === regionFilter;
      const matchQuery =
        !q ||
        n.shortTitle.toLowerCase().includes(q) ||
        n.knowledge.title.toLowerCase().includes(q);
      if (matchStatus && matchRegion && matchQuery) set.add(n.id);
    }
    return set;
  }, [nodes, search, statusFilter, regionFilter]);

  const focusId = hoveredId ?? selectedId;

  const connectedToFocus = useMemo(() => {
    const set = new Set<string>();
    if (!focusId) return set;
    set.add(focusId);
    for (const e of edges) {
      if (e.fromId === focusId) set.add(e.toId);
      if (e.toId === focusId) set.add(e.fromId);
    }
    return set;
  }, [edges, focusId]);

  const selectedNode = selectedId ? nodeMap.get(selectedId) ?? null : null;

  const selectedEdges = useMemo(() => {
    if (!selectedId) return [];
    return edges
      .filter((e) => e.fromId === selectedId || e.toId === selectedId)
      .map((e) => {
        const neighborId = e.fromId === selectedId ? e.toId : e.fromId;
        return {
          edge: e,
          neighbor: nodeMap.get(neighborId) ?? null,
        };
      })
      .filter((x) => x.neighbor !== null);
  }, [edges, selectedId, nodeMap]);

  function focusRegion(regId: RegionId | 'all') {
    setRegionFilter(regId);
    if (regId === 'all') {
      setZoom(1);
      setPan({ x: 0, y: 0 });
      return;
    }
    const reg = regionMap.get(regId);
    if (!reg) return;
    setZoom(2.1);
    setPan({
      x: WORLD_W / 2 - reg.centerX,
      y: WORLD_H / 2 - reg.centerY,
    });
  }

  function computeCurve(from: IslandWithProgress, to: IslandWithProgress) {
    const mx = (from.posX + to.posX) / 2;
    const my = (from.posY + to.posY) / 2;
    const dx = to.posX - from.posX;
    const dy = to.posY - from.posY;
    const len = Math.hypot(dx, dy) || 1;
    const offset = Math.min(75, len * 0.12);
    const cx = mx - (dy / len) * offset;
    const cy = my + (dx / len) * offset;
    const labelX = 0.25 * from.posX + 0.5 * cx + 0.25 * to.posX;
    const labelY = 0.25 * from.posY + 0.5 * cy + 0.25 * to.posY;
    return {
      d: `M ${from.posX} ${from.posY} Q ${cx} ${cy} ${to.posX} ${to.posY}`,
      labelX,
      labelY,
    };
  }

  return (
    <div className="relative h-[calc(100vh-56px)] min-h-[540px] w-full overflow-hidden bg-[#F7F6F2]">
      {/* Top-Left Floating Filter Glass Bar */}
      <div className="absolute top-3 left-3 z-10 flex max-w-[calc(100%-140px)] flex-col gap-1.5 rounded-xl border border-[#E6E3DC] bg-white/92 p-2 shadow-sm backdrop-blur">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Tìm trong ${nodes.length} hòn đảo...`}
              className="w-44 rounded-lg bg-[#F5F4EF] py-1 pr-2.5 pl-8 text-xs text-zinc-800 placeholder:text-zinc-400 focus:bg-white focus:outline-none sm:w-52"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {(
              [
                ['all', 'Tất cả'],
                ['unseen', 'Chưa học'],
                ['needs_review', 'Cần ôn'],
                ['mastered', 'Đã nắm'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setStatusFilter(key)}
                className={`rounded-lg px-2 py-1 text-[11px] font-medium transition ${
                  statusFilter === key
                    ? 'bg-zinc-900 text-white'
                    : 'text-zinc-600 hover:bg-[#F2F0EB] hover:text-zinc-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Region Focus Pills */}
        <div className="flex flex-wrap items-center gap-1 border-t border-[#EFECE6] pt-1.5">
          <button
            type="button"
            onClick={() => focusRegion('all')}
            className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition ${
              regionFilter === 'all'
                ? 'bg-emerald-600 text-white'
                : 'text-zinc-600 hover:bg-[#F2F0EB] hover:text-zinc-900'
            }`}
          >
            Toàn bản đồ
          </button>
          {regions.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => focusRegion(r.id)}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium transition ${
                regionFilter === r.id
                  ? 'bg-zinc-900 text-white'
                  : 'text-zinc-600 hover:bg-[#F2F0EB] hover:text-zinc-900'
              }`}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: r.color }}
              />
              <span>{r.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Top-Right Zoom Controls */}
      <div className="absolute top-3 right-3 z-10 flex items-center gap-0.5 rounded-xl border border-[#E6E3DC] bg-white/92 p-1 shadow-sm backdrop-blur">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(2.8, +(z + 0.25).toFixed(2)))}
          title="Phóng to"
          className="rounded-lg p-1.5 text-zinc-600 hover:bg-[#F2F0EB] hover:text-zinc-900"
        >
          <ZoomIn className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.65, +(z - 0.25).toFixed(2)))}
          title="Thu nhỏ"
          className="rounded-lg p-1.5 text-zinc-600 hover:bg-[#F2F0EB] hover:text-zinc-900"
        >
          <ZoomOut className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => focusRegion('all')}
          title="Căn giữa toàn bản đồ"
          className="rounded-lg p-1.5 text-zinc-600 hover:bg-[#F2F0EB] hover:text-zinc-900"
        >
          <Crosshair className="h-4 w-4" />
        </button>
      </div>

      {/* Bottom-Left Compact Relation Legend */}
      <div className="absolute bottom-3 left-3 z-10 hidden items-center gap-4 rounded-xl border border-[#E6E3DC] bg-white/92 px-3 py-1.5 text-[11px] font-medium text-zinc-600 shadow-xs backdrop-blur sm:flex">
        {(['foundation', 'contrast', 'solution'] as const).map((rel) => (
          <div key={rel} className="flex items-center gap-1.5">
            <svg width="18" height="8" aria-hidden="true">
              <line
                x1="0"
                y1="4"
                x2="18"
                y2="4"
                stroke={RELATION_META[rel].stroke}
                strokeWidth="2.2"
                strokeDasharray={RELATION_META[rel].dash}
              />
            </svg>
            <span>{RELATION_META[rel].label}</span>
          </div>
        ))}
      </div>

      {!selectedNode && (
        <div className="pointer-events-none absolute right-3 bottom-3 z-10 rounded-full border border-[#E6E3DC] bg-white/90 px-3.5 py-1 text-[11px] font-medium text-zinc-500 shadow-xs backdrop-blur">
          Chọn chủ đề ở góc trên để phóng to, hoặc bấm vào một đảo để xem cầu nối
        </div>
      )}

      {/* Full-Bleed SVG Archipelago */}
      <svg
        viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
        className="h-full w-full cursor-grab select-none active:cursor-grabbing"
        onWheel={(e) => {
          e.preventDefault();
          const delta = e.deltaY < 0 ? 0.16 : -0.16;
          setZoom((z) => Math.min(2.8, Math.max(0.65, +(z + delta).toFixed(2))));
        }}
        onMouseDown={(e) => {
          if ((e.target as HTMLElement).closest('[data-node="true"]')) return;
          dragRef.current = {
            active: true,
            startX: e.clientX,
            startY: e.clientY,
            origX: pan.x,
            origY: pan.y,
          };
        }}
        onMouseMove={(e) => {
          if (!dragRef.current.active) return;
          const dx = ((e.clientX - dragRef.current.startX) * 2.2) / zoom;
          const dy = ((e.clientY - dragRef.current.startY) * 2.2) / zoom;
          setPan({
            x: dragRef.current.origX + dx,
            y: dragRef.current.origY + dy,
          });
        }}
        onMouseUp={() => {
          dragRef.current.active = false;
        }}
        onMouseLeave={() => {
          dragRef.current.active = false;
        }}
      >
        <defs>
          <pattern id="canvas-dots" width="42" height="42" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.6" fill="#E3E0D8" />
          </pattern>
          <filter id="card-shadow" x="-15%" y="-25%" width="130%" height="160%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#18181b" floodOpacity="0.06" />
          </filter>
          {(['foundation', 'contrast', 'solution'] as const).map((rel) => (
            <marker
              key={rel}
              id={`arrow-${rel}`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill={RELATION_META[rel].stroke} />
            </marker>
          ))}
        </defs>

        <rect width={WORLD_W} height={WORLD_H} fill="url(#canvas-dots)" />

        <g
          transform={`translate(${WORLD_W / 2}, ${WORLD_H / 2}) scale(${zoom}) translate(${-WORLD_W / 2 + pan.x}, ${-WORLD_H / 2 + pan.y})`}
        >
          {/* Region Clusters */}
          {regions.map((reg) => {
            const dimmed = regionFilter !== 'all' && regionFilter !== reg.id;
            return (
              <g key={reg.id} opacity={dimmed ? 0.25 : 1}>
                <ellipse
                  cx={reg.centerX}
                  cy={reg.centerY}
                  rx={415}
                  ry={275}
                  fill={reg.color}
                  fillOpacity={0.045}
                  stroke={reg.color}
                  strokeOpacity={0.22}
                  strokeWidth={2}
                />
                <text
                  x={reg.centerX}
                  y={reg.centerY - 242}
                  textAnchor="middle"
                  fontSize="22"
                  fontWeight="700"
                  fill="#52525B"
                >
                  {reg.orderIndex}. {reg.name}
                </text>
              </g>
            );
          })}

          {/* Curved Edges */}
          {edges.map((edge) => {
            const from = nodeMap.get(edge.fromId);
            const to = nodeMap.get(edge.toId);
            if (!from || !to) return null;

            const isHighlighted =
              focusId !== null && (edge.fromId === focusId || edge.toId === focusId);
            const bothMatch = matchingIds.has(edge.fromId) && matchingIds.has(edge.toId);
            const meta = RELATION_META[edge.relation];
            const { d } = computeCurve(from, to);

            let opacity = bothMatch ? 0.16 : 0.05;
            if (focusId !== null) {
              opacity = isHighlighted ? 0.92 : 0.04;
            }

            return (
              <g key={edge.id} opacity={opacity}>
                <path
                  d={d}
                  fill="none"
                  stroke={meta.stroke}
                  strokeWidth={isHighlighted ? 3 : 1.3}
                  strokeDasharray={meta.dash}
                  markerEnd={isHighlighted ? `url(#arrow-${edge.relation})` : undefined}
                />
              </g>
            );
          })}

          {/* Pill-Shaped Island Cards */}
          {nodes.map((node) => {
            const st = STATUS_STYLE[node.progress.status];
            const reg = regionMap.get(node.regionId);
            const isSelected = selectedId === node.id;
            const isFocused = focusId === node.id;
            const isDimmedByFilter = !matchingIds.has(node.id);
            const isDimmedByHover = hoveredId !== null && !connectedToFocus.has(node.id);
            const opacity = isDimmedByFilter || isDimmedByHover ? 0.16 : 1;

            const cardWidth = Math.min(
              224,
              Math.max(136, Math.round(node.shortTitle.length * 6.8 + 38))
            );
            const cardHeight = 36;

            return (
              <g
                key={node.id}
                data-node="true"
                transform={`translate(${node.posX}, ${node.posY})`}
                opacity={opacity}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedId(node.id)}
                onDoubleClick={() => onOpenIsland(node.id)}
              >
                {(isSelected || isFocused) && (
                  <rect
                    x={-cardWidth / 2 - 4}
                    y={-cardHeight / 2 - 4}
                    width={cardWidth + 8}
                    height={cardHeight + 8}
                    rx={16}
                    fill="none"
                    stroke={reg?.color ?? '#059669'}
                    strokeWidth={2.5}
                    strokeOpacity={0.65}
                  />
                )}
                <rect
                  x={-cardWidth / 2}
                  y={-cardHeight / 2}
                  width={cardWidth}
                  height={cardHeight}
                  rx={12}
                  fill={st.fill}
                  stroke={st.stroke}
                  strokeWidth={isSelected ? 2.4 : 1.5}
                  filter="url(#card-shadow)"
                />
                <circle cx={-cardWidth / 2 + 15} cy={0} r={4.5} fill={st.dot} />
                <text
                  x={6}
                  y={1}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="11.5"
                  fontWeight="600"
                  fill={st.text}
                >
                  {node.shortTitle}
                </text>
              </g>
            );
          })}

          {/* Highlighted Edge Labels Overlay */}
          {edges.map((edge) => {
            const from = nodeMap.get(edge.fromId);
            const to = nodeMap.get(edge.toId);
            if (!from || !to) return null;
            const isHighlighted =
              focusId !== null && (edge.fromId === focusId || edge.toId === focusId);
            if (!isHighlighted) return null;
            const meta = RELATION_META[edge.relation];
            const { labelX, labelY } = computeCurve(from, to);
            const pillWidth = Math.max(170, Math.round(edge.label.length * 6.8 + 30));
            return (
              <g
                key={`label-${edge.id}`}
                transform={`translate(${labelX}, ${labelY})`}
                className="pointer-events-none"
              >
                <rect
                  x={-pillWidth / 2}
                  y={-13}
                  width={pillWidth}
                  height={26}
                  rx={9}
                  fill="#FFFFFF"
                  stroke={meta.stroke}
                  strokeWidth={1.3}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="12"
                  fontWeight="600"
                  fill="#18181B"
                >
                  {edge.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      {/* Right-Hand Floating Inspector Panel */}
      {selectedNode && (
        <div className="animate-fade-in absolute right-3 bottom-3 z-20 max-h-[calc(100%-76px)] w-[calc(100%-24px)] overflow-y-auto rounded-2xl border border-[#E6E3DC] bg-white/95 p-4 shadow-lg backdrop-blur sm:top-16 sm:bottom-auto sm:w-80">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                {regionMap.get(selectedNode.regionId)?.name}
              </div>
              <h3 className="mt-0.5 text-base font-bold text-zinc-900">
                {selectedNode.shortTitle}
              </h3>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                style={{
                  backgroundColor: STATUS_STYLE[selectedNode.progress.status].fill,
                  color: STATUS_STYLE[selectedNode.progress.status].text,
                  border: `1px solid ${STATUS_STYLE[selectedNode.progress.status].stroke}`,
                }}
              >
                {STATUS_STYLE[selectedNode.progress.status].label}
              </span>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                title="Đóng"
                className="rounded-lg p-1 text-zinc-400 hover:bg-[#F2F0EB] hover:text-zinc-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {selectedEdges.length > 0 && (
            <div className="mt-3.5 space-y-1.5 border-t border-[#EFECE6] pt-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                Liên kết trực tiếp
              </div>
              {selectedEdges.map(({ edge, neighbor }) =>
                neighbor ? (
                  <button
                    key={edge.id}
                    type="button"
                    onClick={() => setSelectedId(neighbor.id)}
                    className="flex w-full items-center justify-between gap-2 rounded-xl border border-[#E6E3DC] bg-[#FAF9F6] px-3 py-2 text-left text-xs transition hover:border-emerald-300 hover:bg-white"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-semibold text-zinc-900">
                        {neighbor.shortTitle}
                      </div>
                      <div className="truncate text-[11px] text-zinc-500">{edge.label}</div>
                    </div>
                    <span
                      className={`shrink-0 whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${RELATION_META[edge.relation].badgeBg} ${RELATION_META[edge.relation].badgeText}`}
                    >
                      {RELATION_META[edge.relation].label}
                    </span>
                  </button>
                ) : null
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => onOpenIsland(selectedNode.id)}
            className="tactile-btn mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-[0_2px_0_#065f46] hover:bg-emerald-700"
          >
            <span>Mở hòn đảo này</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
