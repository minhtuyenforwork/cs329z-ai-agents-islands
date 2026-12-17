import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import type { DatabaseSync } from 'node:sqlite';
import { openDatabase, DEFAULT_DB_PATH } from './db.js';
import { ensureSeeded } from './seed.js';
import type {
  AnswerResponse,
  ChoiceOption,
  EdgeRelation,
  GraphResponse,
  Island,
  IslandDetailResponse,
  IslandEdge,
  IslandKnowledge,
  IslandProgress,
  IslandWithProgress,
  Lesson,
  LessonSection,
  LessonWithMeta,
  NextPracticeRequest,
  NextPracticeResponse,
  NotebookCell,
  NotebookDetail,
  NotebookMeta,
  OverviewResponse,
  ProgressStatus,
  Quiz,
  Region,
  RegionId,
  RelatedIsland,
} from '../shared/types.js';

interface RegionRow {
  id: RegionId;
  name: string;
  description: string;
  order_index: number;
  color: string;
  center_x: number;
  center_y: number;
}

interface LessonRow {
  id: string;
  region_id: RegionId;
  order_index: number;
  title: string;
  subtitle: string;
  estimated_minutes: number;
  sections_json: string;
  summary: string;
  notebook_id: string | null;
}

interface LessonProgressRow {
  lesson_id: string;
  completed: number;
  completed_at: string | null;
}

interface QuizRow {
  id: string;
  region_id: RegionId;
  title: string;
  description: string;
  order_index: number;
}

interface NotebookRow {
  id: string;
  region_id: RegionId;
  title: string;
  summary: string;
  filename: string;
  order_index: number;
}

interface IslandRow {
  id: string;
  region_id: RegionId;
  quiz_id: string;
  lesson_id: string | null;
  order_in_quiz: number;
  short_title: string;
  prompt: string;
  snippet_json: string | null;
  options_json: string;
  correct_option_id: string;
  knowledge_json: string;
  notebook_id: string | null;
  pos_x: number;
  pos_y: number;
}

interface ProgressRow {
  island_id: string;
  status: ProgressStatus;
  attempts: number;
  wrong_count: number;
  bookmarked: number;
  note: string;
  last_answered_at: string | null;
}

interface EdgeRow {
  id: string;
  from_id: string;
  to_id: string;
  relation: EdgeRelation;
  label: string;
}

function mapRegion(row: RegionRow): Region {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    orderIndex: row.order_index,
    color: row.color,
    centerX: row.center_x,
    centerY: row.center_y,
  };
}

function mapLesson(row: LessonRow): Lesson {
  return {
    id: row.id,
    regionId: row.region_id,
    orderIndex: row.order_index,
    title: row.title,
    subtitle: row.subtitle,
    estimatedMinutes: row.estimated_minutes,
    sections: JSON.parse(row.sections_json) as LessonSection[],
    summary: row.summary,
    notebookId: row.notebook_id ?? undefined,
  };
}

function mapQuiz(row: QuizRow): Quiz {
  return {
    id: row.id,
    regionId: row.region_id,
    title: row.title,
    description: row.description,
    orderIndex: row.order_index,
  };
}

function mapNotebook(row: NotebookRow): NotebookMeta {
  return {
    id: row.id,
    regionId: row.region_id,
    title: row.title,
    summary: row.summary,
    filename: row.filename,
    orderIndex: row.order_index,
  };
}

function mapIsland(row: IslandRow): Island {
  return {
    id: row.id,
    regionId: row.region_id,
    quizId: row.quiz_id,
    lessonId: row.lesson_id ?? undefined,
    orderInQuiz: row.order_in_quiz,
    shortTitle: row.short_title,
    prompt: row.prompt,
    snippetLines: row.snippet_json ? (JSON.parse(row.snippet_json) as string[]) : undefined,
    options: JSON.parse(row.options_json) as ChoiceOption[],
    correctOptionId: row.correct_option_id,
    knowledge: JSON.parse(row.knowledge_json) as IslandKnowledge,
    notebookId: row.notebook_id ?? undefined,
    posX: row.pos_x,
    posY: row.pos_y,
  };
}

function defaultProgress(islandId: string): IslandProgress {
  return {
    islandId,
    status: 'unseen',
    attempts: 0,
    wrongCount: 0,
    bookmarked: false,
    note: '',
    lastAnsweredAt: null,
  };
}

function mapProgress(row: ProgressRow | undefined, islandId: string): IslandProgress {
  if (!row) return defaultProgress(islandId);
  return {
    islandId: row.island_id,
    status: row.status,
    attempts: row.attempts,
    wrongCount: row.wrong_count,
    bookmarked: Boolean(row.bookmarked),
    note: row.note ?? '',
    lastAnsweredAt: row.last_answered_at,
  };
}

function mapEdge(row: EdgeRow): IslandEdge {
  return {
    id: row.id,
    fromId: row.from_id,
    toId: row.to_id,
    relation: row.relation,
    label: row.label,
  };
}

function getProgressMap(db: DatabaseSync): Map<string, IslandProgress> {
  const rows = db.prepare('SELECT * FROM user_progress').all() as unknown as ProgressRow[];
  const map = new Map<string, IslandProgress>();
  for (const r of rows) {
    map.set(r.island_id, mapProgress(r, r.island_id));
  }
  return map;
}

function getLessonProgressMap(db: DatabaseSync): Map<string, LessonProgressRow> {
  const rows = db.prepare('SELECT * FROM lesson_progress').all() as unknown as LessonProgressRow[];
  const map = new Map<string, LessonProgressRow>();
  for (const r of rows) {
    map.set(r.lesson_id, r);
  }
  return map;
}

function buildLessonsWithMeta(
  db: DatabaseSync,
  islands: IslandWithProgress[]
): LessonWithMeta[] {
  const lessonRows = db
    .prepare('SELECT * FROM lessons ORDER BY order_index ASC')
    .all() as unknown as LessonRow[];
  const lessonProg = getLessonProgressMap(db);

  return lessonRows.map((row) => {
    const base = mapLesson(row);
    const prog = lessonProg.get(base.id);
    const linked = islands.filter((i) => i.lessonId === base.id);
    return {
      ...base,
      completed: Boolean(prog?.completed),
      completedAt: prog?.completed_at ?? null,
      islandIds: linked.map((i) => i.id),
      masteredIslandCount: linked.filter((i) => i.progress.status === 'mastered').length,
    };
  });
}

function getRelatedIslands(db: DatabaseSync, islandId: string): RelatedIsland[] {
  const outgoing = db
    .prepare(
      `SELECT e.relation, e.label, i.id AS island_id, i.short_title, i.region_id,
              COALESCE(p.status, 'unseen') AS status
       FROM edges e
       JOIN islands i ON i.id = e.to_id
       LEFT JOIN user_progress p ON p.island_id = i.id
       WHERE e.from_id = ?`
    )
    .all(islandId) as Array<{
    relation: EdgeRelation;
    label: string;
    island_id: string;
    short_title: string;
    region_id: RegionId;
    status: ProgressStatus;
  }>;

  const incoming = db
    .prepare(
      `SELECT e.relation, e.label, i.id AS island_id, i.short_title, i.region_id,
              COALESCE(p.status, 'unseen') AS status
       FROM edges e
       JOIN islands i ON i.id = e.from_id
       LEFT JOIN user_progress p ON p.island_id = i.id
       WHERE e.to_id = ?`
    )
    .all(islandId) as Array<{
    relation: EdgeRelation;
    label: string;
    island_id: string;
    short_title: string;
    region_id: RegionId;
    status: ProgressStatus;
  }>;

  const items: RelatedIsland[] = [];
  for (const row of outgoing) {
    items.push({
      islandId: row.island_id,
      shortTitle: row.short_title,
      regionId: row.region_id,
      relation: row.relation,
      label: row.label,
      direction: 'outgoing',
      status: row.status,
    });
  }
  for (const row of incoming) {
    items.push({
      islandId: row.island_id,
      shortTitle: row.short_title,
      regionId: row.region_id,
      relation: row.relation,
      label: row.label,
      direction: 'incoming',
      status: row.status,
    });
  }
  return items;
}

function parseNotebookCells(filePath: string): NotebookCell[] {
  if (!fs.existsSync(filePath)) return [];
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as {
    cells?: Array<{
      cell_type?: string;
      source?: string[] | string;
      outputs?: Array<{ text?: string[] | string; data?: Record<string, string[] | string> }>;
    }>;
  };
  const cells: NotebookCell[] = [];
  for (const c of raw.cells ?? []) {
    if (c.cell_type !== 'markdown' && c.cell_type !== 'code') continue;
    const source = Array.isArray(c.source) ? c.source.join('') : (c.source ?? '');
    const outputs: string[] = [];
    for (const out of c.outputs ?? []) {
      if (out.text) {
        outputs.push(Array.isArray(out.text) ? out.text.join('') : out.text);
      } else if (out.data && out.data['text/plain']) {
        const plain = out.data['text/plain'];
        outputs.push(Array.isArray(plain) ? plain.join('') : plain);
      }
    }
    cells.push({
      cellType: c.cell_type,
      source,
      outputs: outputs.length > 0 ? outputs : undefined,
    });
  }
  return cells;
}

export interface CreateAppOptions {
  dbPath?: string;
  notebooksDir?: string;
}

export function createApp(options: CreateAppOptions = {}) {
  const db = openDatabase(options.dbPath ?? DEFAULT_DB_PATH);
  ensureSeeded(db);

  const notebooksDir =
    options.notebooksDir ?? path.resolve(process.cwd(), 'public', 'notebooks');

  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '4mb' }));

  app.get('/api/health', (_req, res) => {
    const counts = db
      .prepare(
        `SELECT
          (SELECT COUNT(*) FROM regions) AS regions,
          (SELECT COUNT(*) FROM lessons) AS lessons,
          (SELECT COUNT(*) FROM quizzes) AS quizzes,
          (SELECT COUNT(*) FROM islands) AS islands,
          (SELECT COUNT(*) FROM edges) AS edges,
          (SELECT COUNT(*) FROM notebooks) AS notebooks`
      )
      .get();
    res.json({ ok: true, counts });
  });

  app.get('/api/overview', (_req, res) => {
    const regions = (
      db.prepare('SELECT * FROM regions ORDER BY order_index ASC').all() as unknown as RegionRow[]
    ).map(mapRegion);
    const quizzes = (
      db.prepare('SELECT * FROM quizzes ORDER BY order_index ASC').all() as unknown as QuizRow[]
    ).map(mapQuiz);
    const rawIslands = (
      db
        .prepare('SELECT * FROM islands ORDER BY region_id, order_in_quiz ASC')
        .all() as unknown as IslandRow[]
    ).map(mapIsland);
    const edges = (db.prepare('SELECT * FROM edges').all() as unknown as EdgeRow[]).map(mapEdge);
    const notebooks = (
      db.prepare('SELECT * FROM notebooks ORDER BY order_index ASC').all() as unknown as NotebookRow[]
    ).map(mapNotebook);

    const progressMap = getProgressMap(db);
    const islands: IslandWithProgress[] = rawIslands.map((isl) => ({
      ...isl,
      progress: progressMap.get(isl.id) ?? defaultProgress(isl.id),
    }));

    const lessons = buildLessonsWithMeta(db, islands);

    const masteredCount = islands.filter((i) => i.progress.status === 'mastered').length;
    const needsReviewCount = islands.filter((i) => i.progress.status === 'needs_review').length;
    const unseenCount = islands.filter((i) => i.progress.status === 'unseen').length;
    const bookmarkedCount = islands.filter((i) => i.progress.bookmarked).length;
    const completedLessonsCount = lessons.filter((l) => l.completed).length;

    const payload: OverviewResponse = {
      regions,
      lessons,
      quizzes,
      islands,
      edges,
      notebooks,
      stats: {
        totalIslands: islands.length,
        masteredCount,
        needsReviewCount,
        unseenCount,
        bookmarkedCount,
        totalLessons: lessons.length,
        completedLessonsCount,
      },
    };
    res.json(payload);
  });

  app.get('/api/lessons', (_req, res) => {
    const rawIslands = (
      db
        .prepare('SELECT * FROM islands ORDER BY order_in_quiz ASC')
        .all() as unknown as IslandRow[]
    ).map(mapIsland);
    const progressMap = getProgressMap(db);
    const islands: IslandWithProgress[] = rawIslands.map((isl) => ({
      ...isl,
      progress: progressMap.get(isl.id) ?? defaultProgress(isl.id),
    }));
    const lessons = buildLessonsWithMeta(db, islands);
    res.json({ lessons });
  });

  app.get('/api/lessons/:id', (req, res) => {
    const rawIslands = (
      db
        .prepare('SELECT * FROM islands ORDER BY order_in_quiz ASC')
        .all() as unknown as IslandRow[]
    ).map(mapIsland);
    const progressMap = getProgressMap(db);
    const islands: IslandWithProgress[] = rawIslands.map((isl) => ({
      ...isl,
      progress: progressMap.get(isl.id) ?? defaultProgress(isl.id),
    }));
    const lesson = buildLessonsWithMeta(db, islands).find((l) => l.id === req.params.id);
    if (!lesson) {
      res.status(404).json({ error: 'Không tìm thấy bài giảng này' });
      return;
    }
    res.json({ lesson });
  });

  app.patch('/api/lessons/:id/progress', (req, res) => {
    const exists = db.prepare('SELECT id FROM lessons WHERE id = ?').get(req.params.id);
    if (!exists) {
      res.status(404).json({ error: 'Không tìm thấy bài giảng này' });
      return;
    }
    const { completed } = (req.body ?? {}) as { completed?: boolean };
    const isCompleted = Boolean(completed);
    const now = isCompleted ? new Date().toISOString() : null;

    db.prepare(
      `INSERT INTO lesson_progress (lesson_id, completed, completed_at)
       VALUES (?, ?, ?)
       ON CONFLICT(lesson_id) DO UPDATE SET
         completed = excluded.completed,
         completed_at = excluded.completed_at`
    ).run(req.params.id, isCompleted ? 1 : 0, now);

    res.json({ completed: isCompleted, completedAt: now });
  });

  app.get('/api/islands', (req, res) => {
    const { regionId, quizId, lessonId, status, bookmarked, q } = req.query;
    const rawIslands = (
      db
        .prepare('SELECT * FROM islands ORDER BY order_in_quiz ASC')
        .all() as unknown as IslandRow[]
    ).map(mapIsland);
    const progressMap = getProgressMap(db);
    let list: IslandWithProgress[] = rawIslands.map((isl) => ({
      ...isl,
      progress: progressMap.get(isl.id) ?? defaultProgress(isl.id),
    }));

    if (typeof regionId === 'string' && regionId) {
      list = list.filter((i) => i.regionId === regionId);
    }
    if (typeof quizId === 'string' && quizId) {
      list = list.filter((i) => i.quizId === quizId);
    }
    if (typeof lessonId === 'string' && lessonId) {
      list = list.filter((i) => i.lessonId === lessonId);
    }
    if (typeof status === 'string' && status) {
      list = list.filter((i) => i.progress.status === status);
    }
    if (bookmarked === 'true') {
      list = list.filter((i) => i.progress.bookmarked);
    }
    if (typeof q === 'string' && q.trim()) {
      const needle = q.trim().toLowerCase();
      list = list.filter(
        (i) =>
          i.shortTitle.toLowerCase().includes(needle) ||
          i.prompt.toLowerCase().includes(needle) ||
          i.knowledge.title.toLowerCase().includes(needle)
      );
    }

    res.json({ islands: list });
  });

  app.get('/api/islands/:id', (req, res) => {
    const row = db
      .prepare('SELECT * FROM islands WHERE id = ?')
      .get(req.params.id) as unknown as IslandRow | undefined;
    if (!row) {
      res.status(404).json({ error: 'Không tìm thấy hòn đảo này' });
      return;
    }

    const island = mapIsland(row);
    const progRow = db
      .prepare('SELECT * FROM user_progress WHERE island_id = ?')
      .get(island.id) as unknown as ProgressRow | undefined;
    const progress = mapProgress(progRow, island.id);
    const relatedIslands = getRelatedIslands(db, island.id);

    let notebook: NotebookMeta | null = null;
    if (island.notebookId) {
      const nbRow = db
        .prepare('SELECT * FROM notebooks WHERE id = ?')
        .get(island.notebookId) as unknown as NotebookRow | undefined;
      if (nbRow) notebook = mapNotebook(nbRow);
    }

    let lesson: { id: string; title: string } | null = null;
    if (island.lessonId) {
      const lRow = db
        .prepare('SELECT id, title FROM lessons WHERE id = ?')
        .get(island.lessonId) as { id: string; title: string } | undefined;
      if (lRow) lesson = lRow;
    }

    const payload: IslandDetailResponse = {
      island,
      progress,
      relatedIslands,
      notebook,
      lesson,
    };
    res.json(payload);
  });

  app.post('/api/practice/next', (req, res) => {
    const body = (req.body ?? {}) as NextPracticeRequest;
    const mode = body.mode ?? 'random';
    const currentId = body.currentIslandId;
    const excludeSet = new Set(body.excludeIds ?? []);
    if (currentId) excludeSet.add(currentId);

    const rawIslands = (
      db
        .prepare('SELECT * FROM islands ORDER BY region_id, order_in_quiz ASC')
        .all() as unknown as IslandRow[]
    ).map(mapIsland);
    const progressMap = getProgressMap(db);
    const allIslands: IslandWithProgress[] = rawIslands.map((isl) => ({
      ...isl,
      progress: progressMap.get(isl.id) ?? defaultProgress(isl.id),
    }));

    if (allIslands.length === 0) {
      const empty: NextPracticeResponse = { islandId: null, reason: 'Chưa có câu hỏi nào' };
      res.json(empty);
      return;
    }

    if (mode === 'graph' && currentId) {
      const neighbors = getRelatedIslands(db, currentId);
      const unmasteredNeighbor = neighbors.find(
        (n) => !excludeSet.has(n.islandId) && n.status !== 'mastered'
      );
      if (unmasteredNeighbor) {
        res.json({
          islandId: unmasteredNeighbor.islandId,
          reason: `Hòn đảo liên quan: ${unmasteredNeighbor.shortTitle}`,
        } satisfies NextPracticeResponse);
        return;
      }
      const anyFreshNeighbor = neighbors.find((n) => !excludeSet.has(n.islandId));
      if (anyFreshNeighbor) {
        res.json({
          islandId: anyFreshNeighbor.islandId,
          reason: `Hòn đảo liên quan: ${anyFreshNeighbor.shortTitle}`,
        } satisfies NextPracticeResponse);
        return;
      }
    }

    if (mode === 'review') {
      const reviewPool = allIslands.filter(
        (i) => i.progress.status === 'needs_review' && !excludeSet.has(i.id)
      );
      if (reviewPool.length > 0) {
        res.json({
          islandId: reviewPool[0].id,
          reason: 'Câu cần ôn tập tiếp theo',
        } satisfies NextPracticeResponse);
        return;
      }
      const unseenPool = allIslands.filter(
        (i) => i.progress.status === 'unseen' && !excludeSet.has(i.id)
      );
      if (unseenPool.length > 0) {
        res.json({
          islandId: unseenPool[0].id,
          reason: 'Chuyển sang câu chưa học',
        } satisfies NextPracticeResponse);
        return;
      }
    }

    // Random or global fallback: filter by regionId / unmasteredOnly
    let scoped = allIslands;
    if (body.regionId) {
      const byRegion = scoped.filter((i) => i.regionId === body.regionId);
      if (byRegion.length > 0) scoped = byRegion;
    }
    if (body.unmasteredOnly) {
      const unmastered = scoped.filter((i) => i.progress.status !== 'mastered');
      if (unmastered.length > 0) scoped = unmastered;
    }

    let candidates = scoped.filter((i) => !excludeSet.has(i.id));
    if (candidates.length === 0) {
      candidates = scoped.filter((i) => i.id !== currentId);
    }
    if (candidates.length === 0) {
      candidates = allIslands.filter((i) => i.id !== currentId);
    }
    if (candidates.length === 0) {
      candidates = allIslands;
    }

    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    res.json({
      islandId: picked.id,
      reason: mode === 'random' ? 'Câu ngẫu nhiên tiếp theo' : 'Câu gợi ý tiếp theo',
    } satisfies NextPracticeResponse);
  });

  app.post('/api/islands/:id/answer', (req, res) => {
    const { optionId } = (req.body ?? {}) as { optionId?: string };
    if (!optionId || typeof optionId !== 'string') {
      res.status(400).json({ error: 'Thiếu mã đáp án optionId' });
      return;
    }

    const row = db
      .prepare('SELECT * FROM islands WHERE id = ?')
      .get(req.params.id) as unknown as IslandRow | undefined;
    if (!row) {
      res.status(404).json({ error: 'Không tìm thấy hòn đảo này' });
      return;
    }

    const island = mapIsland(row);
    const chosen = island.options.find((o) => o.id === optionId);
    if (!chosen) {
      res.status(400).json({ error: 'Lựa chọn không thuộc câu hỏi này' });
      return;
    }

    const isCorrect = chosen.id === island.correctOptionId;
    const now = new Date().toISOString();

    const existing = db
      .prepare('SELECT * FROM user_progress WHERE island_id = ?')
      .get(island.id) as unknown as ProgressRow | undefined;

    const nextAttempts = (existing?.attempts ?? 0) + 1;
    const nextWrongCount = (existing?.wrong_count ?? 0) + (isCorrect ? 0 : 1);
    const nextStatus: ProgressStatus = isCorrect ? 'mastered' : 'needs_review';

    db.exec('BEGIN');
    try {
      db.prepare(
        `INSERT INTO answer_history (island_id, selected_option_id, is_correct, answered_at)
         VALUES (?, ?, ?, ?)`
      ).run(island.id, chosen.id, isCorrect ? 1 : 0, now);

      db.prepare(
        `INSERT INTO user_progress (island_id, status, attempts, wrong_count, bookmarked, note, last_answered_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(island_id) DO UPDATE SET
           status = excluded.status,
           attempts = excluded.attempts,
           wrong_count = excluded.wrong_count,
           last_answered_at = excluded.last_answered_at`
      ).run(
        island.id,
        nextStatus,
        nextAttempts,
        nextWrongCount,
        existing?.bookmarked ?? 0,
        existing?.note ?? '',
        now
      );
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }

    const updatedRow = db
      .prepare('SELECT * FROM user_progress WHERE island_id = ?')
      .get(island.id) as unknown as ProgressRow | undefined;

    const payload: AnswerResponse = {
      isCorrect,
      correctOptionId: island.correctOptionId,
      selectedFeedback: chosen.feedback,
      knowledge: island.knowledge,
      progress: mapProgress(updatedRow, island.id),
      relatedIslands: getRelatedIslands(db, island.id),
    };
    res.json(payload);
  });

  app.patch('/api/islands/:id/progress', (req, res) => {
    const islandExists = db.prepare('SELECT id FROM islands WHERE id = ?').get(req.params.id);
    if (!islandExists) {
      res.status(404).json({ error: 'Không tìm thấy hòn đảo này' });
      return;
    }

    const body = (req.body ?? {}) as {
      bookmarked?: boolean;
      note?: string;
      status?: ProgressStatus;
    };

    const existing = db
      .prepare('SELECT * FROM user_progress WHERE island_id = ?')
      .get(req.params.id) as unknown as ProgressRow | undefined;

    const nextBookmarked =
      typeof body.bookmarked === 'boolean'
        ? body.bookmarked
          ? 1
          : 0
        : (existing?.bookmarked ?? 0);
    const nextNote = typeof body.note === 'string' ? body.note : (existing?.note ?? '');
    const validStatuses: ProgressStatus[] = ['unseen', 'needs_review', 'mastered'];
    const nextStatus: ProgressStatus =
      body.status && validStatuses.includes(body.status)
        ? body.status
        : (existing?.status ?? 'unseen');

    db.prepare(
      `INSERT INTO user_progress (island_id, status, attempts, wrong_count, bookmarked, note, last_answered_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(island_id) DO UPDATE SET
         status = excluded.status,
         bookmarked = excluded.bookmarked,
         note = excluded.note`
    ).run(
      req.params.id,
      nextStatus,
      existing?.attempts ?? 0,
      existing?.wrong_count ?? 0,
      nextBookmarked,
      nextNote,
      existing?.last_answered_at ?? null
    );

    const updated = db
      .prepare('SELECT * FROM user_progress WHERE island_id = ?')
      .get(req.params.id) as unknown as ProgressRow | undefined;
    res.json({ progress: mapProgress(updated, req.params.id) });
  });

  app.post('/api/progress/reset', (_req, res) => {
    db.exec('DELETE FROM answer_history; DELETE FROM user_progress; DELETE FROM lesson_progress;');
    res.json({ ok: true });
  });

  app.get('/api/graph', (_req, res) => {
    const regions = (
      db.prepare('SELECT * FROM regions ORDER BY order_index ASC').all() as unknown as RegionRow[]
    ).map(mapRegion);
    const rawIslands = (
      db.prepare('SELECT * FROM islands ORDER BY order_in_quiz ASC').all() as unknown as IslandRow[]
    ).map(mapIsland);
    const edges = (db.prepare('SELECT * FROM edges').all() as unknown as EdgeRow[]).map(mapEdge);
    const progressMap = getProgressMap(db);

    const payload: GraphResponse = {
      regions,
      nodes: rawIslands.map((isl) => ({
        ...isl,
        progress: progressMap.get(isl.id) ?? defaultProgress(isl.id),
      })),
      edges,
    };
    res.json(payload);
  });

  app.get('/api/quizzes/:id', (req, res) => {
    const quizRow = db
      .prepare('SELECT * FROM quizzes WHERE id = ?')
      .get(req.params.id) as unknown as QuizRow | undefined;
    if (!quizRow) {
      res.status(404).json({ error: 'Không tìm thấy bài quiz' });
      return;
    }
    const rawIslands = (
      db
        .prepare('SELECT * FROM islands WHERE quiz_id = ? ORDER BY order_in_quiz ASC')
        .all(quizRow.id) as unknown as IslandRow[]
    ).map(mapIsland);
    const progressMap = getProgressMap(db);
    res.json({
      quiz: mapQuiz(quizRow),
      islands: rawIslands.map((isl) => ({
        ...isl,
        progress: progressMap.get(isl.id) ?? defaultProgress(isl.id),
      })),
    });
  });

  app.get('/api/notebooks', (_req, res) => {
    const notebooks = (
      db.prepare('SELECT * FROM notebooks ORDER BY order_index ASC').all() as unknown as NotebookRow[]
    ).map(mapNotebook);
    res.json({ notebooks });
  });

  app.get('/api/notebooks/:id', (req, res) => {
    const nbRow = db
      .prepare('SELECT * FROM notebooks WHERE id = ?')
      .get(req.params.id) as unknown as NotebookRow | undefined;
    if (!nbRow) {
      res.status(404).json({ error: 'Không tìm thấy notebook' });
      return;
    }
    const nb = mapNotebook(nbRow);
    const filePath = path.join(notebooksDir, nb.filename);
    const cells = parseNotebookCells(filePath);

    const linkedRows = db
      .prepare(
        `SELECT i.id, i.short_title, COALESCE(p.status, 'unseen') AS status
         FROM islands i
         LEFT JOIN user_progress p ON p.island_id = i.id
         WHERE i.notebook_id = ?
         ORDER BY i.order_in_quiz ASC`
      )
      .all(nb.id) as Array<{ id: string; short_title: string; status: ProgressStatus }>;

    const detail: NotebookDetail = {
      ...nb,
      cells,
      linkedIslands: linkedRows.map((r) => ({
        id: r.id,
        shortTitle: r.short_title,
        status: r.status,
      })),
    };
    res.json(detail);
  });

  app.get('/api/notebooks/:id/download', (req, res) => {
    const nbRow = db
      .prepare('SELECT * FROM notebooks WHERE id = ?')
      .get(req.params.id) as unknown as NotebookRow | undefined;
    if (!nbRow) {
      res.status(404).json({ error: 'Không tìm thấy notebook' });
      return;
    }
    const filePath = path.join(notebooksDir, nbRow.filename);
    if (!fs.existsSync(filePath)) {
      res.status(404).json({ error: 'Tệp notebook chưa tồn tại trên đĩa' });
      return;
    }
    res.download(filePath, nbRow.filename);
  });

  app.post('/api/admin/import', (req, res) => {
    const body = (req.body ?? {}) as {
      lessons?: Lesson[];
      quizzes?: Quiz[];
      islands?: Island[];
      edges?: IslandEdge[];
      notebooks?: NotebookMeta[];
    };

    const insertNotebook = db.prepare(`
      INSERT INTO notebooks (id, region_id, title, summary, filename, order_index)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        region_id = excluded.region_id,
        title = excluded.title,
        summary = excluded.summary,
        filename = excluded.filename,
        order_index = excluded.order_index
    `);
    const insertLesson = db.prepare(`
      INSERT INTO lessons (
        id, region_id, order_index, title, subtitle,
        estimated_minutes, sections_json, summary, notebook_id
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        region_id = excluded.region_id,
        order_index = excluded.order_index,
        title = excluded.title,
        subtitle = excluded.subtitle,
        estimated_minutes = excluded.estimated_minutes,
        sections_json = excluded.sections_json,
        summary = excluded.summary,
        notebook_id = excluded.notebook_id
    `);
    const insertQuiz = db.prepare(`
      INSERT INTO quizzes (id, region_id, title, description, order_index)
      VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        region_id = excluded.region_id,
        title = excluded.title,
        description = excluded.description,
        order_index = excluded.order_index
    `);
    const insertIsland = db.prepare(`
      INSERT INTO islands (
        id, region_id, quiz_id, lesson_id, order_in_quiz, short_title, prompt,
        snippet_json, options_json, correct_option_id, knowledge_json,
        notebook_id, pos_x, pos_y
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        region_id = excluded.region_id,
        quiz_id = excluded.quiz_id,
        lesson_id = excluded.lesson_id,
        order_in_quiz = excluded.order_in_quiz,
        short_title = excluded.short_title,
        prompt = excluded.prompt,
        snippet_json = excluded.snippet_json,
        options_json = excluded.options_json,
        correct_option_id = excluded.correct_option_id,
        knowledge_json = excluded.knowledge_json,
        notebook_id = excluded.notebook_id,
        pos_x = excluded.pos_x,
        pos_y = excluded.pos_y
    `);
    const insertEdge = db.prepare(`
      INSERT INTO edges (id, from_id, to_id, relation, label)
      VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        from_id = excluded.from_id,
        to_id = excluded.to_id,
        relation = excluded.relation,
        label = excluded.label
    `);

    db.exec('BEGIN');
    try {
      for (const nb of body.notebooks ?? []) {
        insertNotebook.run(nb.id, nb.regionId, nb.title, nb.summary, nb.filename, nb.orderIndex);
      }
      for (const l of body.lessons ?? []) {
        insertLesson.run(
          l.id,
          l.regionId,
          l.orderIndex,
          l.title,
          l.subtitle,
          l.estimatedMinutes,
          JSON.stringify(l.sections),
          l.summary,
          l.notebookId ?? null
        );
      }
      for (const q of body.quizzes ?? []) {
        insertQuiz.run(q.id, q.regionId, q.title, q.description, q.orderIndex);
      }
      for (const isl of body.islands ?? []) {
        insertIsland.run(
          isl.id,
          isl.regionId,
          isl.quizId,
          isl.lessonId ?? null,
          isl.orderInQuiz,
          isl.shortTitle,
          isl.prompt,
          isl.snippetLines ? JSON.stringify(isl.snippetLines) : null,
          JSON.stringify(isl.options),
          isl.correctOptionId,
          JSON.stringify(isl.knowledge),
          isl.notebookId ?? null,
          isl.posX,
          isl.posY
        );
      }
      for (const e of body.edges ?? []) {
        insertEdge.run(e.id, e.fromId, e.toId, e.relation, e.label);
      }
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK');
      res.status(400).json({ error: (err as Error).message });
      return;
    }

    res.json({
      ok: true,
      imported: {
        notebooks: body.notebooks?.length ?? 0,
        lessons: body.lessons?.length ?? 0,
        quizzes: body.quizzes?.length ?? 0,
        islands: body.islands?.length ?? 0,
        edges: body.edges?.length ?? 0,
      },
    });
  });

  return { app, db };
}
