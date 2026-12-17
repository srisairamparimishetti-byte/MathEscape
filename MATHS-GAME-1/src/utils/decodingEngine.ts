/**
 * STATISTICAL ESCAPE ROOM - Multi-Stage Code & Decoding Engine
 * Implements A=1...Z=26 alphabetical decoding & session state tracking.
 */

export const LEVEL_ENGINE_CODES: Record<number, string> = {
  1: 'ROOKIE',
  2: 'MASTER',
  3: 'GREAT',
};

/**
 * Generates the alphabetical engine code for a given level.
 * Level 4 deterministically combines Level 1, 2, and 3 engine codes.
 */
export function generateEngineCode(levelNumber: number, savedEngineCodes?: Record<number, string>): string {
  if (levelNumber >= 1 && levelNumber <= 3) {
    return LEVEL_ENGINE_CODES[levelNumber] || `LEVEL ${levelNumber} OVERRIDE`;
  }

  // Level 4: Final combination of Levels 1, 2, and 3
  const l1 = savedEngineCodes?.[1] || LEVEL_ENGINE_CODES[1];
  const l2 = savedEngineCodes?.[2] || LEVEL_ENGINE_CODES[2];
  const l3 = savedEngineCodes?.[3] || LEVEL_ENGINE_CODES[3];
  return combineLevelCodes([l1, l2, l3]);
}

/**
 * Combines multiple alphabetical level codes into a single deterministic string.
 */
export function combineLevelCodes(codes: string[]): string {
  return codes.filter(Boolean).join(' ');
}

/**
 * Decodes an alphabetical text into its numerical position string (A=1, B=2, ..., Z=26).
 * Spaces and punctuation are omitted. Digits 0-9 remain unchanged.
 *
 * Example:
 * "GREAT" -> G(7) R(18) E(5) A(1) T(20) -> "7185120"
 * "YOU ARE IN LEVEL 1" -> "2515211185914125225121"
 */
export function decodeAlphabetCode(text: string): string {
  if (!text) return '';

  const uppercase = text.toUpperCase();
  let result = '';

  for (let i = 0; i < uppercase.length; i++) {
    const char = uppercase[i];
    const code = char.charCodeAt(0);

    // A=65 to Z=90
    if (code >= 65 && code <= 90) {
      const position = code - 64; // A -> 1, Z -> 26
      result += position.toString();
    } else if (code >= 48 && code <= 57) {
      // Numbers 0-9 stay digits
      result += char;
    }
  }

  return result;
}

/**
 * Validates player input for the alphabetical decoding lock.
 */
export interface ValidationResult {
  isValid: boolean;
  errorReason?: 'CONTAINS_LETTERS' | 'WRONG_CODE' | 'EMPTY';
  message: string;
}

export function validateDecodedCode(userInput: string, expectedAlphabetCode: string): ValidationResult {
  const trimmed = (userInput || '').trim();
  if (!trimmed) {
    return {
      isValid: false,
      errorReason: 'EMPTY',
      message: 'PLEASE ENTER A CODE VALUE.',
    };
  }

  // Check if player entered alphabet letters directly
  if (/[a-zA-Z]/.test(trimmed)) {
    return {
      isValid: false,
      errorReason: 'CONTAINS_LETTERS',
      message: 'DECODE REQUIRED: Convert the letters into numbers (A=1, B=2 ... Z=26). Do not enter alphabet letters directly.',
    };
  }

  // Strip all non-digit characters (spaces, dashes, commas) from user input
  const normalizedUserDigits = trimmed.replace(/\D/g, '');

  // Generate expected decoded digits
  const expectedDigits = decodeAlphabetCode(expectedAlphabetCode);

  if (normalizedUserDigits === expectedDigits) {
    return {
      isValid: true,
      message: 'CODE DECODED. LOCK RELEASED.',
    };
  }

  return {
    isValid: false,
    errorReason: 'WRONG_CODE',
    message: 'INCORRECT CODE. THE LOCK REMAINS SEALED.',
  };
}
