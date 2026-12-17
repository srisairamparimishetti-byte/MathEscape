'use strict';

const crypto = require('crypto');
const express = require('express');
const { getDb } = require('../db/database');
const { syncLeaderboardEntry } = require('../utils/leaderboardSync');

const router = express.Router();

const PLAYER_NAME_REGEX = /^[A-Z0-9 _-]{2,20}$/;

function generatePlayerId() {
  const randomHex = crypto.randomBytes(4).toString('hex').toUpperCase();
  return `AGT-${randomHex}`;
}

function parseJsonArray(raw) {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * POST /api/players
 * Register a new player or resume an existing player's saved SQL profile.
 */
router.post('/', (req, res, next) => {
  try {
    const rawName = typeof req.body?.playerName === 'string' ? req.body.playerName : '';
    const playerName = rawName.trim().toUpperCase();

    if (!PLAYER_NAME_REGEX.test(playerName)) {
      return res.status(400).json({
        error: 'Codename must be 2-20 characters using letters, numbers, spaces, hyphens, or underscores.'
      });
    }

    const db = getDb();
    let row = db
      .prepare(
        'SELECT player_id, player_name, total_xp, current_level, registration_date FROM players WHERE player_name = ?'
      )
      .get(playerName);

    let isReturningPlayer = true;

    if (!row) {
      isReturningPlayer = false;
      const newId = generatePlayerId();
      db.prepare(
        'INSERT INTO players (player_id, player_name, total_xp, current_level) VALUES (?, ?, 0, 1)'
      ).run(newId, playerName);

      row = db
        .prepare(
          'SELECT player_id, player_name, total_xp, current_level, registration_date FROM players WHERE player_id = ?'
        )
        .get(newId);
    }

    let progRow = db
      .prepare('SELECT * FROM progress WHERE player_id = ?')
      .get(row.player_id);

    if (!progRow) {
      db.prepare(
        'INSERT INTO progress (player_id, current_level, total_score) VALUES (?, ?, ?)'
      ).run(row.player_id, row.current_level || 1, row.total_xp || 0);

      progRow = db
        .prepare('SELECT * FROM progress WHERE player_id = ?')
        .get(row.player_id);
    }

    const player = {
      playerId: row.player_id,
      playerName: row.player_name,
      totalXp: row.total_xp,
      currentLevel: row.current_level,
      registrationDate: row.registration_date
    };

    const progress = {
      playerId: progRow.player_id,
      completedLevels: parseJsonArray(progRow.completed_levels),
      completedSpecials: parseJsonArray(progRow.completed_specials),
      achievements: parseJsonArray(progRow.achievements),
      currentLevel: progRow.current_level,
      correctAnswers: progRow.correct_answers,
      incorrectAnswers: progRow.incorrect_answers,
      totalScore: progRow.total_score
    };

    syncLeaderboardEntry(player, progress);

    return res.status(isReturningPlayer ? 200 : 201).json({
      isReturningPlayer,
      player,
      progress
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
