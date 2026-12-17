'use strict';

const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema(
  {
    playerId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true
    },
    completedLevels: {
      type: [Number],
      default: []
    },
    completedSpecials: {
      type: [Number],
      default: []
    },
    achievements: {
      type: [String],
      default: []
    },
    currentLevel: {
      type: Number,
      default: 1,
      min: 1,
      max: 4
    },
    correctAnswers: {
      type: Number,
      default: 0,
      min: 0
    },
    incorrectAnswers: {
      type: Number,
      default: 0,
      min: 0
    },
    totalScore: {
      type: Number,
      default: 0,
      min: 0
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    collection: 'progress',
    timestamps: false
  }
);

module.exports = mongoose.model('Progress', progressSchema);
