'use strict';

const express = require('express');
const { getDb } = require('../db/database');

const router = express.Router();

/**
 * GET /api/leaderboard
 * Returns top ranked players ordered by Total XP descending from SQL.
 */
router.get('/', (req, res, next) => {
  try {
    const db = getDb();
    const rows = db
      .prepare(`
        SELECT player_name, total_xp, completed_levels, rank
        FROM leaderboard
        ORDER BY total_xp DESC, updated_at ASC
        LIMIT 25
      `)
      .all();

    const leaderboard = rows.map((row, idx) => ({
      rank: row.rank || idx + 1,
      playerName: row.player_name,
      totalXp: row.total_xp,
      completedLevels: JSON.parse(row.completed_levels || '[]')
    }));

    return res.json({ leaderboard });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
