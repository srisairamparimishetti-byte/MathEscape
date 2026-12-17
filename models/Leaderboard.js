'use strict';

const mongoose = require('mongoose');

const leaderboardSchema = new mongoose.Schema(
  {
    playerId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true
    },
    playerName: {
      type: String,
      required: true,
      trim: true,
      uppercase: true
    },
    totalXp: {
      type: Number,
      default: 0,
      min: 0,
      index: true
    },
    completedLevels: {
      type: [Number],
      default: []
    },
    rank: {
      type: Number,
      default: 1,
      min: 1
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    collection: 'leaderboard',
    timestamps: false
  }
);

module.exports = mongoose.model('Leaderboard', leaderboardSchema);
