import type { DatabaseSync } from 'node:sqlite';
import { pathToFileURL } from 'node:url';
import { openDatabase } from './db.js';
import {
  SEED_EDGES,
  SEED_ISLANDS,
  SEED_LESSONS,
  SEED_NOTEBOOKS,
  SEED_QUIZZES,
  SEED_REGIONS,
} from '../data/seed/seedData.js';

export function insertAllSeedData(db: DatabaseSync): void {
  const insertRegion = db.prepare(`
    INSERT INTO regions (id, name, description, order_index, color, center_x, center_y)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      name = excluded.name,
      description = excluded.description,
      order_index = excluded.order_index,
      color = excluded.color,
      center_x = excluded.center_x,
      center_y = excluded.center_y
  `);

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
    for (const r of SEED_REGIONS) {
      insertRegion.run(r.id, r.name, r.description, r.orderIndex, r.color, r.centerX, r.centerY);
    }
    for (const nb of SEED_NOTEBOOKS) {
      insertNotebook.run(nb.id, nb.regionId, nb.title, nb.summary, nb.filename, nb.orderIndex);
    }
    for (const l of SEED_LESSONS) {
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
    for (const q of SEED_QUIZZES) {
      insertQuiz.run(q.id, q.regionId, q.title, q.description, q.orderIndex);
    }
    for (const isl of SEED_ISLANDS) {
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
    for (const edge of SEED_EDGES) {
      insertEdge.run(edge.id, edge.fromId, edge.toId, edge.relation, edge.label);
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

export function ensureSeeded(db: DatabaseSync): void {
  const row = db
    .prepare(
      `SELECT
        (SELECT COUNT(*) FROM regions) AS regions_cnt,
        (SELECT COUNT(*) FROM lessons) AS lessons_cnt,
        (SELECT COUNT(*) FROM islands) AS islands_cnt,
        (SELECT COUNT(*) FROM notebooks) AS notebooks_cnt`
    )
    .get() as {
    regions_cnt: number;
    lessons_cnt: number;
    islands_cnt: number;
    notebooks_cnt: number;
  };
  if (
    row.regions_cnt < SEED_REGIONS.length ||
    row.lessons_cnt < SEED_LESSONS.length ||
    row.islands_cnt < SEED_ISLANDS.length ||
    row.notebooks_cnt < SEED_NOTEBOOKS.length
  ) {
    insertAllSeedData(db);
  }
}

export function resetAndSeed(db: DatabaseSync): void {
  db.exec(`
    DELETE FROM answer_history;
    DELETE FROM user_progress;
    DELETE FROM lesson_progress;
    DELETE FROM edges;
    DELETE FROM islands;
    DELETE FROM quizzes;
    DELETE FROM lessons;
    DELETE FROM notebooks;
    DELETE FROM regions;
  `);
  insertAllSeedData(db);
}

const isDirectRun =
  process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url;

if (isDirectRun) {
  const db = openDatabase();
  resetAndSeed(db);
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
  console.log('Seeded database:', counts);
  db.close();
}
