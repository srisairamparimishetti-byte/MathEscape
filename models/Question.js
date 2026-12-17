'use strict';

const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    questionId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true
    },
    level: {
      type: Number,
      required: true,
      min: 1,
      max: 4,
      index: true
    },
    mode: {
      type: String,
      enum: ['level', 'special'],
      default: 'level',
      index: true
    },
    order: {
      type: Number,
      required: true,
      min: 1
    },
    topic: {
      type: String,
      required: true,
      trim: true
    },
    question: {
      type: String,
      required: true
    },
    options: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length === 4,
        message: 'A question must have exactly four options.'
      }
    },
    correctAnswer: {
      type: Number,
      required: true,
      min: 0,
      max: 3
    },
    explanation: {
      type: String,
      required: true
    },
    xpPoints: {
      type: Number,
      default: 100,
      min: 0
    }
  },
  {
    collection: 'questions',
    timestamps: false
  }
);

questionSchema.index({ level: 1, mode: 1, order: 1 });

module.exports = mongoose.model('Question', questionSchema);
