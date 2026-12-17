'use strict';

const { getDb } = require('../db/database');

/**
 * Upserts a player's leaderboard summary and recalculates global SQL ranks.
 */
function syncLeaderboardEntry(player, progress) {
  const db = getDb();
  const completedLevelsJson = JSON.stringify(
    progress && Array.isArray(progress.completedLevels) ? progress.completedLevels : []
  );

  db.prepare(`
    INSERT INTO leaderboard (player_id, player_name, total_xp, completed_levels, updated_at)
    VALUES (?, ?, ?, ?, datetime('now'))
    ON CONFLICT(player_id) DO UPDATE SET
      player_name = excluded.player_name,
      total_xp = excluded.total_xp,
      completed_levels = excluded.completed_levels,
      updated_at = datetime('now')
  `).run(player.playerId, player.playerName, player.totalXp, completedLevelsJson);

  const ranked = db
    .prepare('SELECT player_id FROM leaderboard ORDER BY total_xp DESC, updated_at ASC')
    .all();

  const updateRankStmt = db.prepare('UPDATE leaderboard SET rank = ? WHERE player_id = ?');
  db.exec('BEGIN');
  try {
    ranked.forEach((row, idx) => {
      updateRankStmt.run(idx + 1, row.player_id);
    });
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

module.exports = {
  syncLeaderboardEntry
};
