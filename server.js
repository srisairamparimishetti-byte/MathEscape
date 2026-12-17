'use strict';

require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');

const { initDatabase } = require('./db/database');
const { seedQuestionsIfNeeded } = require('./seed/questionsData');
const playersRouter = require('./routes/players');
const questionsRouter = require('./routes/questions');
const progressRouter = require('./routes/progress');
const leaderboardRouter = require('./routes/leaderboard');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Basic security & JSON middleware
app.disable('x-powered-by');
app.use(cors());
app.use(express.json({ limit: '32kb' }));

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Serve only public frontend assets (never expose .env, db/, seed/, routes/, or server.js)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/index.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/style.css', (req, res) => {
  res.sendFile(path.join(__dirname, 'style.css'));
});

app.get('/script.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'script.js'));
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    database: 'sqlite-sql-connected'
  });
});

// API Routes
app.use('/api/players', playersRouter);
app.use('/api/questions', questionsRouter);
app.use('/api/progress', progressRouter);
app.use('/api/leaderboard', leaderboardRouter);

// Fallback 404 for unknown API paths
app.use('/api/*', (req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

// Centralized Error Handler
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Malformed JSON payload.' });
  }
  console.error('[RIFT-OS SERVER ERROR]', err);
  return res.status(500).json({ error: 'Internal server error.' });
});

function startServer() {
  initDatabase();
  const seededCount = seedQuestionsIfNeeded();
  console.log(`[RIFT-OS] SQLite SQL database initialized (${seededCount} challenges verified).`);

  return app.listen(PORT, () => {
    console.log(`[RIFT-OS] STRANGER MATHS server listening on http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
