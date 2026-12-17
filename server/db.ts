import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

export const DEFAULT_DB_PATH = path.resolve(process.cwd(), 'data', 'cs329z.db');

export function openDatabase(dbPath: string = DEFAULT_DB_PATH): DatabaseSync {
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA foreign_keys = ON;');
  if (dbPath !== ':memory:') {
    db.exec('PRAGMA journal_mode = WAL;');
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS regions (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      order_index INTEGER NOT NULL,
      color TEXT NOT NULL,
      center_x REAL NOT NULL,
      center_y REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS quizzes (
      id TEXT PRIMARY KEY,
      region_id TEXT NOT NULL REFERENCES regions(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      order_index INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS notebooks (
      id TEXT PRIMARY KEY,
      region_id TEXT NOT NULL REFERENCES regions(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      summary TEXT NOT NULL,
      filename TEXT NOT NULL,
      order_index INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS lessons (
      id TEXT PRIMARY KEY,
      region_id TEXT NOT NULL REFERENCES regions(id) ON DELETE CASCADE,
      order_index INTEGER NOT NULL,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      estimated_minutes INTEGER NOT NULL,
      sections_json TEXT NOT NULL,
      summary TEXT NOT NULL,
      notebook_id TEXT REFERENCES notebooks(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS islands (
      id TEXT PRIMARY KEY,
      region_id TEXT NOT NULL REFERENCES regions(id) ON DELETE CASCADE,
      quiz_id TEXT NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
      lesson_id TEXT REFERENCES lessons(id) ON DELETE SET NULL,
      order_in_quiz INTEGER NOT NULL,
      short_title TEXT NOT NULL,
      prompt TEXT NOT NULL,
      snippet_json TEXT,
      options_json TEXT NOT NULL,
      correct_option_id TEXT NOT NULL,
      knowledge_json TEXT NOT NULL,
      notebook_id TEXT REFERENCES notebooks(id) ON DELETE SET NULL,
      pos_x REAL NOT NULL,
      pos_y REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS edges (
      id TEXT PRIMARY KEY,
      from_id TEXT NOT NULL REFERENCES islands(id) ON DELETE CASCADE,
      to_id TEXT NOT NULL REFERENCES islands(id) ON DELETE CASCADE,
      relation TEXT NOT NULL CHECK (relation IN ('foundation', 'contrast', 'solution')),
      label TEXT NOT NULL,
      UNIQUE (from_id, to_id, relation)
    );

    CREATE TABLE IF NOT EXISTS user_progress (
      island_id TEXT PRIMARY KEY REFERENCES islands(id) ON DELETE CASCADE,
      status TEXT NOT NULL CHECK (status IN ('unseen', 'needs_review', 'mastered')) DEFAULT 'unseen',
      attempts INTEGER NOT NULL DEFAULT 0,
      wrong_count INTEGER NOT NULL DEFAULT 0,
      bookmarked INTEGER NOT NULL DEFAULT 0,
      note TEXT NOT NULL DEFAULT '',
      last_answered_at TEXT
    );

    CREATE TABLE IF NOT EXISTS lesson_progress (
      lesson_id TEXT PRIMARY KEY REFERENCES lessons(id) ON DELETE CASCADE,
      completed INTEGER NOT NULL DEFAULT 0,
      completed_at TEXT
    );

    CREATE TABLE IF NOT EXISTS answer_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      island_id TEXT NOT NULL REFERENCES islands(id) ON DELETE CASCADE,
      selected_option_id TEXT NOT NULL,
      is_correct INTEGER NOT NULL,
      answered_at TEXT NOT NULL
    );
  `);

  const islandCols = db.prepare('PRAGMA table_info(islands)').all() as Array<{ name: string }>;
  if (!islandCols.some((c) => c.name === 'lesson_id')) {
    db.exec('ALTER TABLE islands ADD COLUMN lesson_id TEXT REFERENCES lessons(id) ON DELETE SET NULL;');
  }

  return db;
}
