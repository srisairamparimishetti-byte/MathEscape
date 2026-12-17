'use strict';

const express = require('express');
const { getDb } = require('../db/database');
const { syncLeaderboardEntry } = require('../utils/leaderboardSync');

const router = express.Router();

const LEVEL_COMPLETION_BONUS = 200;
const LIFE_BONUS_PER_HEART = 50;
const SPECIAL_MISSION_BONUS = 300;
const MAX_LIVES = 3;

function parseJsonArray(raw) {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function hydrateProgress(progRow) {
  return {
    playerId: progRow.player_id,
    completedLevels: parseJsonArray(progRow.completed_levels),
    completedSpecials: parseJsonArray(progRow.completed_specials),
    achievements: parseJsonArray(progRow.achievements),
    currentLevel: progRow.current_level,
    correctAnswers: progRow.correct_answers,
    incorrectAnswers: progRow.incorrect_answers,
    totalScore: progRow.total_score
  };
}

function evaluateServerAchievements(totalXp, progress, accuracy) {
  const unlocked = new Set(progress.achievements || []);
  const newlyUnlocked = [];

  const grant = (id) => {
    if (!unlocked.has(id)) {
      unlocked.add(id);
      newlyUnlocked.push(id);
    }
  };

  if (progress.completedLevels.includes(1)) {
    grant('hawkins-explorer');
  }
  if (accuracy >= 90 || totalXp >= 2000) {
    grant('math-master');
  }
  if ((progress.completedSpecials || []).length >= 1) {
    grant('portal-solver');
  }
  if ([1, 2, 3, 4].every((lvl) => progress.completedLevels.includes(lvl))) {
    grant('upside-down-survivor');
  }

  progress.achievements = Array.from(unlocked);
  return newlyUnlocked;
}

/**
 * GET /api/progress/:playerId
 * Retrieve a player's saved progress, completed levels, XP, and achievements.
 */
router.get('/:playerId', (req, res, next) => {
  try {
    const playerId = String(req.params.playerId || '').trim();
    if (!/^AGT-[A-F0-9]{6,12}$/i.test(playerId)) {
      return res.status(400).json({ error: 'Invalid playerId format.' });
    }

    const db = getDb();
    const playerRow = db
      .prepare('SELECT player_id, player_name, total_xp, current_level, registration_date FROM players WHERE player_id = ?')
      .get(playerId);

    if (!playerRow) {
      return res.status(404).json({ error: 'Player not found.' });
    }

    const progRow = db.prepare('SELECT * FROM progress WHERE player_id = ?').get(playerId);

    return res.json({
      player: {
        playerId: playerRow.player_id,
        playerName: playerRow.player_name,
        totalXp: playerRow.total_xp,
        currentLevel: playerRow.current_level,
        registrationDate: playerRow.registration_date
      },
      progress: progRow ? hydrateProgress(progRow) : null
    });
  } catch (err) {
    return next(err);
  }
});

/**
 * POST /api/progress
 * Validates answers server-side and saves player scores, completed levels, and achievements in SQL.
 */
router.post('/', (req, res, next) => {
  try {
    const { playerId, action } = req.body || {};

    if (typeof playerId !== 'string' || !/^AGT-[A-F0-9]{6,12}$/i.test(playerId.trim())) {
      return res.status(400).json({ error: 'Valid playerId is required.' });
    }

    const cleanId = playerId.trim();
    const db = getDb();
    const playerRow = db.prepare('SELECT * FROM players WHERE player_id = ?').get(cleanId);

    if (!playerRow) {
      return res.status(404).json({ error: 'Player profile not found.' });
    }

    let progRow = db.prepare('SELECT * FROM progress WHERE player_id = ?').get(cleanId);
    if (!progRow) {
      db.prepare('INSERT INTO progress (player_id, current_level) VALUES (?, ?)').run(
        cleanId,
        playerRow.current_level || 1
      );
      progRow = db.prepare('SELECT * FROM progress WHERE player_id = ?').get(cleanId);
    }

    const progress = hydrateProgress(progRow);

    // ------------------------------------------------------------------
    // ACTION 1: SERVER-SIDE ANSWER VALIDATION
    // ------------------------------------------------------------------
    if (action === 'answer') {
      const { questionId, selectedOption, timedOut } = req.body;

      if (typeof questionId !== 'string' || !questionId.trim()) {
        return res.status(400).json({ error: 'questionId is required.' });
      }

      const questionRow = db
        .prepare('SELECT question_id, correct_answer, explanation, xp_points FROM questions WHERE question_id = ?')
        .get(questionId.trim());

      if (!questionRow) {
        return res.status(404).json({ error: 'Question not found.' });
      }

      const isTimeout = Boolean(timedOut);
      if (!isTimeout && (!Number.isInteger(selectedOption) || selectedOption < 0 || selectedOption > 3)) {
        return res.status(400).json({ error: 'selectedOption must be an integer between 0 and 3.' });
      }

      const isCorrect = !isTimeout && selectedOption === questionRow.correct_answer;
      const xpAwarded = isCorrect ? questionRow.xp_points : 0;

      let updatedTotalXp = playerRow.total_xp;
      if (isCorrect) {
        progress.correctAnswers += 1;
        progress.totalScore += xpAwarded;
        updatedTotalXp += xpAwarded;
      } else {
        progress.incorrectAnswers += 1;
      }

      db.prepare('UPDATE players SET total_xp = ? WHERE player_id = ?').run(updatedTotalXp, cleanId);
      db.prepare(`
        UPDATE progress
        SET correct_answers = ?, incorrect_answers = ?, total_score = ?, updated_at = datetime('now')
        WHERE player_id = ?
      `).run(progress.correctAnswers, progress.incorrectAnswers, progress.totalScore, cleanId);

      syncLeaderboardEntry(
        { playerId: cleanId, playerName: playerRow.player_name, totalXp: updatedTotalXp },
        progress
      );

      return res.json({
        questionId: questionRow.question_id,
        isCorrect,
        timedOut: isTimeout,
        correctAnswer: questionRow.correct_answer,
        explanation: questionRow.explanation,
        xpAwarded,
        totalXp: updatedTotalXp,
        progress
      });
    }

    // ------------------------------------------------------------------
    // ACTION 2: LEVEL OR SPECIAL MISSION COMPLETION & BONUS XP
    // ------------------------------------------------------------------
    if (action === 'complete') {
      const level = Number(req.body.level);
      const mode = req.body.mode === 'special' ? 'special' : 'level';
      const livesRemaining = Math.min(MAX_LIVES, Math.max(0, Number(req.body.livesRemaining) || 0));
      const accuracy = Math.min(100, Math.max(0, Number(req.body.accuracy) || 0));

      if (!Number.isInteger(level) || level < 1 || level > 4) {
        return res.status(400).json({ error: 'Level must be an integer between 1 and 4.' });
      }

      if (level > playerRow.current_level) {
        return res.status(403).json({ error: 'Cannot complete a locked level.' });
      }

      const bonusXp =
        mode === 'special'
          ? SPECIAL_MISSION_BONUS
          : LEVEL_COMPLETION_BONUS + livesRemaining * LIFE_BONUS_PER_HEART;

      const updatedTotalXp = playerRow.total_xp + bonusXp;
      let updatedLevel = playerRow.current_level;
      progress.totalScore += bonusXp;

      let unlockedNewLevel = false;
      if (mode === 'special') {
        if (!progress.completedSpecials.includes(level)) {
          progress.completedSpecials.push(level);
          progress.completedSpecials.sort((a, b) => a - b);
        }
      } else {
        if (!progress.completedLevels.includes(level)) {
          progress.completedLevels.push(level);
          progress.completedLevels.sort((a, b) => a - b);
        }
        if (level < 4 && updatedLevel < level + 1) {
          updatedLevel = level + 1;
          progress.currentLevel = level + 1;
          unlockedNewLevel = true;
        }
      }

      const newlyUnlockedAchievements = evaluateServerAchievements(updatedTotalXp, progress, accuracy);

      db.prepare('UPDATE players SET total_xp = ?, current_level = ? WHERE player_id = ?').run(
        updatedTotalXp,
        updatedLevel,
        cleanId
      );

      db.prepare(`
        UPDATE progress
        SET completed_levels = ?, completed_specials = ?, achievements = ?,
            current_level = ?, total_score = ?, updated_at = datetime('now')
        WHERE player_id = ?
      `).run(
        JSON.stringify(progress.completedLevels),
        JSON.stringify(progress.completedSpecials),
        JSON.stringify(progress.achievements),
        progress.currentLevel,
        progress.totalScore,
        cleanId
      );

      syncLeaderboardEntry(
        { playerId: cleanId, playerName: playerRow.player_name, totalXp: updatedTotalXp },
        progress
      );

      return res.json({
        bonusXp,
        totalXp: updatedTotalXp,
        unlockedNewLevel,
        newlyUnlockedAchievements,
        progress
      });
    }

    return res.status(400).json({ error: "Invalid action. Expected 'answer' or 'complete'." });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
