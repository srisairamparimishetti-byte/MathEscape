'use strict';

const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const DEFAULT_DB_PATH = path.join(__dirname, '..', 'data', 'stranger_maths.db');

let dbInstance = null;

function initDatabase(customPath) {
  if (dbInstance && !customPath) {
    return dbInstance;
  }

  const targetPath = customPath || process.env.SQL_DB_PATH || DEFAULT_DB_PATH;
  if (targetPath !== ':memory:') {
    const resolvedDir = path.dirname(path.resolve(targetPath));
    fs.mkdirSync(resolvedDir, { recursive: true });
  }

  const db = new DatabaseSync(targetPath);
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec('PRAGMA journal_mode = WAL;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS players (
      player_id TEXT PRIMARY KEY,
      player_name TEXT NOT NULL UNIQUE COLLATE NOCASE,
      total_xp INTEGER NOT NULL DEFAULT 0,
      current_level INTEGER NOT NULL DEFAULT 1,
      registration_date TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS questions (
      question_id TEXT PRIMARY KEY,
      level INTEGER NOT NULL,
      mode TEXT NOT NULL DEFAULT 'level',
      sort_order INTEGER NOT NULL,
      topic TEXT NOT NULL,
      question TEXT NOT NULL,
      options_json TEXT NOT NULL,
      correct_answer INTEGER NOT NULL,
      explanation TEXT NOT NULL,
      xp_points INTEGER NOT NULL DEFAULT 100
    );

    CREATE INDEX IF NOT EXISTS idx_questions_level_mode
      ON questions(level, mode, sort_order);

    CREATE TABLE IF NOT EXISTS progress (
      player_id TEXT PRIMARY KEY,
      completed_levels TEXT NOT NULL DEFAULT '[]',
      completed_specials TEXT NOT NULL DEFAULT '[]',
      achievements TEXT NOT NULL DEFAULT '[]',
      current_level INTEGER NOT NULL DEFAULT 1,
      correct_answers INTEGER NOT NULL DEFAULT 0,
      incorrect_answers INTEGER NOT NULL DEFAULT 0,
      total_score INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (player_id) REFERENCES players(player_id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS leaderboard (
      player_id TEXT PRIMARY KEY,
      player_name TEXT NOT NULL,
      total_xp INTEGER NOT NULL DEFAULT 0,
      completed_levels TEXT NOT NULL DEFAULT '[]',
      rank INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (player_id) REFERENCES players(player_id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_leaderboard_xp
      ON leaderboard(total_xp DESC, updated_at ASC);
  `);

  dbInstance = db;
  return dbInstance;
}

function getDb() {
  if (!dbInstance) {
    return initDatabase();
  }
  return dbInstance;
}

module.exports = {
  initDatabase,
  getDb
};
