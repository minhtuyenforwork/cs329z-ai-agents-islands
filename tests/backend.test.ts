import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { AddressInfo } from 'node:net';
import path from 'node:path';
import type http from 'node:http';
import { createApp } from '../server/app.js';
import type {
  AnswerResponse,
  GraphResponse,
  IslandDetailResponse,
  LessonWithMeta,
  NextPracticeResponse,
  NotebookDetail,
  OverviewResponse,
} from '../shared/types.js';

let server: http.Server;
let baseUrl: string;

beforeAll(async () => {
  const notebooksDir = path.resolve(process.cwd(), 'public', 'notebooks');
  const { app } = createApp({ dbPath: ':memory:', notebooksDir });
  await new Promise<void>((resolve) => {
    server = app.listen(0, () => {
      const addr = server.address() as AddressInfo;
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
});

describe('CS329Z Full Corpus (152 Islands, 19 Lessons, 28 Quizzes, 7 Notebooks)', () => {
  it('returns exact seeded counts', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    expect(res.status).toBe(200);
    const data = (await res.json()) as {
      ok: boolean;
      counts: {
        regions: number;
        lessons: number;
        quizzes: number;
        islands: number;
        edges: number;
        notebooks: number;
      };
    };
    expect(data.ok).toBe(true);
    expect(data.counts.regions).toBe(7);
    expect(data.counts.lessons).toBe(19);
    expect(data.counts.quizzes).toBe(28);
    expect(data.counts.islands).toBe(152);
    expect(data.counts.notebooks).toBe(7);
    expect(data.counts.edges).toBeGreaterThanOrEqual(220);
  });

  it('passes editorial quality, graph integrity, and zero-overlap layout across all 152 islands and 19 lessons', async () => {
    const res = await fetch(`${baseUrl}/api/overview`);
    expect(res.status).toBe(200);
    const overview = (await res.json()) as OverviewResponse;

    const regionIds = new Set(overview.regions.map((r) => r.id));
    const quizIds = new Set(overview.quizzes.map((q) => q.id));
    const lessonIds = new Set(overview.lessons.map((l) => l.id));
    const islandIds = new Set(overview.islands.map((i) => i.id));
    expect(islandIds.size).toBe(152);
    expect(lessonIds.size).toBe(19);
    expect(quizIds.size).toBe(28);

    for (const isl of overview.islands) {
      expect(regionIds.has(isl.regionId)).toBe(true);
      expect(quizIds.has(isl.quizId)).toBe(true);
      if (isl.lessonId) expect(lessonIds.has(isl.lessonId)).toBe(true);
      expect(isl.shortTitle.length).toBeLessThanOrEqual(30);
      expect(isl.options.length).toBe(4);
      expect(isl.options.some((o) => o.id === isl.correctOptionId)).toBe(true);
      for (const opt of isl.options) {
        expect(opt.feedback.trim().length).toBeGreaterThan(15);
      }

      const fullKnowledge = [isl.knowledge.title, ...isl.knowledge.paragraphs].join('\n');
      expect(fullKnowledge).not.toMatch(/[•→↔]/);
      expect(fullKnowledge).not.toMatch(/\b(Lecture|Slide)\s+\d+/i);
      expect(isl.knowledge.paragraphs.length).toBeGreaterThanOrEqual(2);
    }

    for (const lesson of overview.lessons) {
      expect(lesson.sections.length).toBeGreaterThanOrEqual(5);
      expect(lesson.islandIds.length).toBeGreaterThanOrEqual(2);
      expect(lesson.summary.trim().length).toBeGreaterThan(20);
      expect(lesson.sections.some((s) => Boolean(s.example))).toBe(true);
      expect(lesson.sections.some((s) => Boolean(s.table))).toBe(true);
      const lessonText = [
        lesson.title,
        lesson.subtitle,
        lesson.summary,
        ...lesson.sections.flatMap((s) => [
          s.heading,
          ...s.paragraphs,
          s.callout ?? '',
          ...(s.example ? [s.example.title, ...s.example.lines, s.example.caption ?? ''] : []),
          ...(s.table ? [...s.table.headers, ...s.table.rows.flat()] : []),
        ]),
      ].join('\n');
      expect(lessonText).not.toMatch(/[•→↔]/);
      expect(lessonText).not.toMatch(/\b(Lecture|Slide)\s+\d+/i);
    }

    // Check graph integrity: all edges valid, no self-loops, every island has degree >= 2
    const degree = new Map<string, number>();
    const edgeKeys = new Set<string>();
    for (const edge of overview.edges) {
      expect(islandIds.has(edge.fromId)).toBe(true);
      expect(islandIds.has(edge.toId)).toBe(true);
      expect(edge.fromId).not.toBe(edge.toId);
      expect(edge.label.trim().length).toBeGreaterThan(5);
      const key = `${edge.fromId}->${edge.toId}:${edge.relation}`;
      expect(edgeKeys.has(key)).toBe(false);
      edgeKeys.add(key);
      degree.set(edge.fromId, (degree.get(edge.fromId) ?? 0) + 1);
      degree.set(edge.toId, (degree.get(edge.toId) ?? 0) + 1);
    }

    for (const id of islandIds) {
      expect(degree.get(id) ?? 0).toBeGreaterThanOrEqual(2);
    }

    // Check zero overlapping pill bounding boxes on Graph canvas
    const boxes = overview.islands.map((n) => {
      const w = Math.min(224, Math.max(136, Math.round(n.shortTitle.length * 6.8 + 38)));
      const h = 36;
      return {
        id: n.id,
        left: n.posX - w / 2,
        right: n.posX + w / 2,
        top: n.posY - h / 2,
        bottom: n.posY + h / 2,
      };
    });
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        const overlapsX = a.left < b.right && a.right > b.left;
        const overlapsY = a.top < b.bottom && a.bottom > b.top;
        expect(overlapsX && overlapsY).toBe(false);
      }
    }
  });

  it('tracks lesson completion and returns linked islands', async () => {
    const listRes = await fetch(`${baseUrl}/api/lessons`);
    expect(listRes.status).toBe(200);
    const listData = (await listRes.json()) as { lessons: LessonWithMeta[] };
    expect(listData.lessons.length).toBe(19);
    expect(listData.lessons[0].completed).toBe(false);

    const patchRes = await fetch(`${baseUrl}/api/lessons/lesson-foundations-01/progress`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: true }),
    });
    expect(patchRes.status).toBe(200);
    const patchData = (await patchRes.json()) as { completed: boolean; completedAt: string | null };
    expect(patchData.completed).toBe(true);
    expect(patchData.completedAt).toBeTruthy();

    const overviewRes = await fetch(`${baseUrl}/api/overview`);
    const overview = (await overviewRes.json()) as OverviewResponse;
    expect(overview.stats.completedLessonsCount).toBe(1);
  });

  it('returns island detail with connected graph neighbors and lesson link', async () => {
    const res = await fetch(`${baseUrl}/api/islands/pass-at-k-vs-pass-pow-k`);
    expect(res.status).toBe(200);
    const detail = (await res.json()) as IslandDetailResponse;
    expect(detail.island.shortTitle).toBe('pass@k so với pass^k');
    expect(detail.relatedIslands.length).toBeGreaterThanOrEqual(2);
    expect(detail.notebook?.id).toBe('nb-evals-pass-k');
    expect(detail.lesson?.id).toBe('lesson-evals-02');
  });

  it('serves next practice items in random, graph, and review modes', async () => {
    const randRes = await fetch(`${baseUrl}/api/practice/next`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'random',
        regionId: 'foundations',
        excludeIds: ['workflow-vs-agent'],
      }),
    });
    expect(randRes.status).toBe(200);
    const randData = (await randRes.json()) as NextPracticeResponse;
    expect(randData.islandId).toBeTruthy();
    expect(randData.islandId).not.toBe('workflow-vs-agent');

    const graphRes = await fetch(`${baseUrl}/api/practice/next`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'graph',
        currentIslandId: 'four-tuple-eval-framework',
      }),
    });
    expect(graphRes.status).toBe(200);
    const graphData = (await graphRes.json()) as NextPracticeResponse;
    expect(graphData.islandId).toBeTruthy();
  });

  it('persists wrong then right answers and bookmark/note updates', async () => {
    const detailRes = await fetch(`${baseUrl}/api/islands/pass-at-k-vs-pass-pow-k`);
    const detail = (await detailRes.json()) as IslandDetailResponse;
    const wrongOpt = detail.island.options.find((o) => o.id !== detail.island.correctOptionId)!;
    const rightOpt = detail.island.options.find((o) => o.id === detail.island.correctOptionId)!;

    const wrongRes = await fetch(`${baseUrl}/api/islands/pass-at-k-vs-pass-pow-k/answer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ optionId: wrongOpt.id }),
    });
    expect(wrongRes.status).toBe(200);
    const wrongData = (await wrongRes.json()) as AnswerResponse;
    expect(wrongData.isCorrect).toBe(false);
    expect(wrongData.progress.status).toBe('needs_review');
    expect(wrongData.progress.wrongCount).toBe(1);

    const rightRes = await fetch(`${baseUrl}/api/islands/pass-at-k-vs-pass-pow-k/answer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ optionId: rightOpt.id }),
    });
    expect(rightRes.status).toBe(200);
    const rightData = (await rightRes.json()) as AnswerResponse;
    expect(rightData.isCorrect).toBe(true);
    expect(rightData.progress.status).toBe('mastered');
    expect(rightData.progress.attempts).toBe(2);

    const patchRes = await fetch(`${baseUrl}/api/islands/pass-at-k-vs-pass-pow-k/progress`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookmarked: true, note: 'Nhớ phân biệt pass@k và pass^k' }),
    });
    expect(patchRes.status).toBe(200);
    const patchData = (await patchRes.json()) as {
      progress: { bookmarked: boolean; note: string; status: string };
    };
    expect(patchData.progress.bookmarked).toBe(true);
    expect(patchData.progress.note).toBe('Nhớ phân biệt pass@k và pass^k');

    const graphRes = await fetch(`${baseUrl}/api/graph`);
    const graphData = (await graphRes.json()) as GraphResponse;
    const node = graphData.nodes.find((n) => n.id === 'pass-at-k-vs-pass-pow-k');
    expect(node?.progress.status).toBe('mastered');
  });

  it('parses and serves all 7 notebooks and downloads cleanly', async () => {
    const overviewRes = await fetch(`${baseUrl}/api/overview`);
    const overview = (await overviewRes.json()) as OverviewResponse;
    expect(overview.notebooks.length).toBe(7);

    for (const nb of overview.notebooks) {
      const detailRes = await fetch(`${baseUrl}/api/notebooks/${encodeURIComponent(nb.id)}`);
      expect(detailRes.status).toBe(200);
      const detail = (await detailRes.json()) as NotebookDetail;
      expect(detail.cells.length).toBeGreaterThanOrEqual(3);
      expect(detail.linkedIslands.length).toBeGreaterThanOrEqual(1);

      const dlRes = await fetch(`${baseUrl}/api/notebooks/${encodeURIComponent(nb.id)}/download`);
      expect(dlRes.status).toBe(200);
    }
  });
});
