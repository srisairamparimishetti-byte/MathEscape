import { StatisticalPuzzle, RoomDefinition } from '../types/game';

export const SAMPLE_ROOKIE_PUZZLE: StatisticalPuzzle = {
  id: 'rookie-101',
  levelId: 'rookie-lvl-1',
  levelNumber: 1,
  difficulty: 'ROOKIE',
  concept: 'MEAN',
  title: 'CENTRAL DATA VAULT LOCK',
  statisticalTopic: 'Arithmetic Mean & Key Code Conversion',
  conceptDescription: 'The security doors in Sector Alpha calculate access keys by taking the arithmetic mean of incoming telemetry sensor readings, rounded to 2 decimal places, then multiplying by 100.',
  formulaTex: '\\bar{x} = \\frac{1}{N} \\sum_{i=1}^{N} x_i \\quad \\implies \\text{Keycode} = \\text{Round}(\\bar{x} \\times 100)',
  questionText: 'Emergency telemetry captured 5 pressure sensor readings: [ 14, 28, 42, 56, 70 ]. Calculate the mean (\\bar{x}) and convert it into the 4-digit keycode.',
  questionType: 'numeric',
  dataPoints: [14, 28, 42, 56, 70],
  correctAnswer: 4200,
  answerFormat: 'number',
  codeFragment: '4200',
  codeMode: 'custom',
  hint: 'Sum = 14 + 28 + 42 + 56 + 70 = 210. Mean = 210 / 5 = 42. Code = 42 * 100 = 4200.',
  calculationExplanation: 'Sum of data points = 210. N = 5. Mean = 210 / 5 = 42. Keycode = 42 * 100 = 4200.',
  pointsXP: 150,
  order: 1,
  nextPuzzleId: null
};

export const SAMPLE_INTERMEDIATE_PUZZLE: StatisticalPuzzle = {
  id: 'inter-201',
  levelId: 'inter-lvl-1',
  levelNumber: 1,
  difficulty: 'INTERMEDIATE',
  concept: 'Z-SCORE',
  title: 'PRESSURE VARIANCE DECRYPTION',
  statisticalTopic: 'Standard Deviation & Z-Score Override',
  conceptDescription: 'A sensor reading of x = 85 PSI was recorded in a chamber with a mean pressure μ = 70 PSI and standard deviation σ = 5 PSI. Calculate the Z-score value, then multiply by 1000 to construct the unlock sequence.',
  formulaTex: 'Z = \\frac{x - \\mu}{\\sigma} \\quad \\implies \\text{Keycode} = Z \\times 1000',
  questionText: 'Given x = 85, μ = 70, and σ = 5. Calculate Z-score to extract the 4-digit override passcode.',
  questionType: 'numeric',
  dataPoints: [85, 70, 5],
  correctAnswer: 3000,
  answerFormat: 'number',
  codeFragment: '3000',
  codeMode: 'custom',
  hint: 'Z = (85 - 70) / 5 = 15 / 5 = 3.0. Keycode = 3.0 * 1000 = 3000.',
  calculationExplanation: 'Deviation = 85 - 70 = 15. Z = 15 / 5 = 3. Keycode = 3 * 1000 = 3000.',
  pointsXP: 250,
  order: 1,
  nextPuzzleId: null
};

export const SAMPLE_ROOM: RoomDefinition = {
  id: 'room-rookie-1',
  levelNumber: 1,
  difficulty: 'ROOKIE',
  name: 'SECTOR ALPHA: TELEMETRY CONTROL',
  facilitySector: 'SUB-LEVEL 01',
  description: 'You are sealed inside the secondary telemetry room. Atmospheric seal engaged. The magnetic lock terminal demands the primary statistical mean keycode.',
  puzzles: [SAMPLE_ROOKIE_PUZZLE],
  lockCodeLength: 4,
  cinematicIntro: 'ATTENTION FACILITY PERSONNEL: UNPAID OVERTIME PROTOCOL ENGAGED. DOORS LOCKED.',
  cinematicEscape: 'SECURITY OVERRIDE CONFIRMED. SECTOR ALPHA AIRLOCK OPENED.',
  isUnlocked: true
};
