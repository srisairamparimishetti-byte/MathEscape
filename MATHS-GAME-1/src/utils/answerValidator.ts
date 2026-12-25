import { StatisticalPuzzle } from '../types/game';

export interface ValidationResult {
  isCorrect: boolean;
  normalized: string;
  codeFragment: string;
  xpReward: number;
}

/**
 * Normalizes user answer strings intelligently without altering mathematical values.
 */
export function normalizeAnswer(input: string): string {
  if (!input) return '';
  return input.trim();
}

/**
 * Validates a user's answer against a statistical puzzle configuration.
 */
export function validateAnswer(userAnswer: string, puzzle: StatisticalPuzzle): ValidationResult {
  const normalizedUser = normalizeAnswer(userAnswer);
  const expectedRaw = String(puzzle.correctAnswer).trim();

  let isCorrect = false;

  switch (puzzle.questionType) {
    case 'numeric':
    case 'decimal': {
      const userNum = parseFloat(normalizedUser);
      const expectedNum = parseFloat(expectedRaw);

      if (!isNaN(userNum) && !isNaN(expectedNum)) {
        const tolerance = puzzle.tolerance !== undefined ? puzzle.tolerance : 0.001;
        isCorrect = Math.abs(userNum - expectedNum) <= tolerance;
      } else {
        isCorrect = normalizedUser.toLowerCase() === expectedRaw.toLowerCase();
      }
      break;
    }

    case 'fraction': {
      // Fraction validation (e.g., "1/4")
      const normFraction = normalizedUser.replace(/\s+/g, '');
      const normExpected = expectedRaw.replace(/\s+/g, '');
      isCorrect = normFraction === normExpected;

      if (!isCorrect && normFraction.includes('/') && normExpected.includes('/')) {
        const [uNum, uDen] = normFraction.split('/').map(Number);
        const [eNum, eDen] = normExpected.split('/').map(Number);
        if (uDen !== 0 && eDen !== 0) {
          isCorrect = Math.abs((uNum / uDen) - (eNum / eDen)) < 0.0001;
        }
      }
      break;
    }

    case 'yesno':
    case 'text': {
      const cleanUser = normalizedUser.toLowerCase().replace(/\s+/g, ' ');
      const cleanExpected = expectedRaw.toLowerCase().replace(/\s+/g, ' ');
      isCorrect = cleanUser === cleanExpected;

      if (!isCorrect && puzzle.acceptableAnswers && puzzle.acceptableAnswers.length > 0) {
        isCorrect = puzzle.acceptableAnswers.some(
          (acc) => acc.trim().toLowerCase().replace(/\s+/g, ' ') === cleanUser
        );
      }

      if (!isCorrect && puzzle.answerFormat === 'pair') {
        const userNums = normalizedUser.match(/-?\d+(\.\d+)?/g) || [];
        const expectedNums = expectedRaw.match(/-?\d+(\.\d+)?/g) || [];
        if (userNums.length >= 2 && userNums.length === expectedNums.length) {
          const sortedUser = [...userNums].map(Number).sort((a, b) => a - b);
          const sortedExp = [...expectedNums].map(Number).sort((a, b) => a - b);
          isCorrect = sortedUser.every((val, idx) => Math.abs(val - sortedExp[idx]) < 0.001);
        }
      }
      break;
    }

    case 'option': {
      // Option matching (e.g., 'A', 'B', 'C', 'D' or option key/text)
      const userUpper = normalizedUser.toUpperCase();
      const expectedUpper = expectedRaw.toUpperCase();
      isCorrect = userUpper === expectedUpper;

      if (!isCorrect && puzzle.options) {
        const matchedOption = puzzle.options.find(
          (opt) => opt.key.toUpperCase() === userUpper || opt.text.toUpperCase() === userUpper
        );
        if (matchedOption && matchedOption.key.toUpperCase() === expectedUpper) {
          isCorrect = true;
        }
      }
      break;
    }

    default: {
      isCorrect = normalizedUser.toLowerCase() === expectedRaw.toLowerCase();
    }
  }

  // Code fragment extraction
  let codeFragment = puzzle.codeFragment;
  if (puzzle.codeMode === 'answer') {
    codeFragment = normalizedUser;
  }

  return {
    isCorrect,
    normalized: normalizedUser,
    codeFragment,
    xpReward: puzzle.pointsXP,
  };
}
