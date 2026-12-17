'use strict';

const express = require('express');
const { getDb } = require('../db/database');

const router = express.Router();

/**
 * GET /api/questions/:level
 * Returns level or special-mission questions WITHOUT correct_answer or explanation.
 */
router.get('/:level', (req, res, next) => {
  try {
    const level = Number(req.params.level);
    const mode = req.query.mode === 'special' ? 'special' : 'level';

    if (!Number.isInteger(level) || level < 1 || level > 4) {
      return res.status(400).json({ error: 'Level must be an integer between 1 and 4.' });
    }

    const db = getDb();
    const rows = db
      .prepare(`
        SELECT question_id, level, mode, sort_order, topic, question, options_json, xp_points
        FROM questions
        WHERE level = ? AND mode = ?
        ORDER BY sort_order ASC
      `)
      .all(level, mode);

    const questions = rows.map((row) => ({
      questionId: row.question_id,
      level: row.level,
      mode: row.mode,
      order: row.sort_order,
      topic: row.topic,
      question: row.question,
      options: JSON.parse(row.options_json),
      xpPoints: row.xp_points
    }));

    return res.json({
      level,
      mode,
      count: questions.length,
      questions
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
