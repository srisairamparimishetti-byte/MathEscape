'use strict';

const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema(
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
      unique: true,
      trim: true,
      uppercase: true,
      minlength: 2,
      maxlength: 20
    },
    totalXp: {
      type: Number,
      default: 0,
      min: 0
    },
    currentLevel: {
      type: Number,
      default: 1,
      min: 1,
      max: 4
    },
    registrationDate: {
      type: Date,
      default: Date.now
    }
  },
  {
    collection: 'players',
    timestamps: false
  }
);

module.exports = mongoose.model('Player', playerSchema);
