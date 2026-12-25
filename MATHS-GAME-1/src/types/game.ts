/**
 * STATISTICAL ESCAPE ROOM - Core Type Definitions
 * Scalable Architecture Data Models
 */

export type DifficultyTier = 'ROOKIE' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT';

export interface DifficultyConfig {
  id: DifficultyTier;
  name: string;
  subtitle: string;
  tagline: string;
  description: string;
  badgeColor: string;
  glowColor: string;
  difficultyNumber: string;
  securityLabel: string;
  totalLevels: number;
  locksCount: number;
  status: 'AVAILABLE' | 'RESTRICTED' | 'LOCKED';
  unlockedByDefault: boolean;
  requiredXP: number;
  statisticalTopics: string[];
  colorTheme: 'green' | 'blue' | 'violet' | 'red';
}

export interface LevelConfig {
  id: string;
  difficulty: DifficultyTier;
  levelNumber: number;
  name: string;
  concept: string;
  description: string;
  environment: string;
  storySnippet: string;
  xpReward: number;
  locksCount: number;
  isUnlocked: boolean;
  nextLevelId: string | null;
}

export type PuzzleQuestionType =
  | 'numeric'
  | 'text'
  | 'option'
  | 'fraction'
  | 'yesno'
  | 'decimal';

export type CodeMode = 'answer' | 'custom' | 'optionLetter' | 'optionNumber' | 'formatted';

export interface MatrixDisplay {
  label?: string;
  rows: (number | string)[][];
}

export interface StatisticalPuzzle {
  id: string;
  levelId: string;
  difficulty: DifficultyTier;
  levelNumber: number;
  concept: string;
  title: string;
  statisticalTopic: string;
  conceptDescription: string;
  formulaTex: string;
  questionText: string;
  questionType: PuzzleQuestionType;
  dataPoints?: number[];
  matrices?: MatrixDisplay[];
  options?: { key: string; text: string; code?: string }[];
  correctAnswer: string | number;
  acceptableAnswers?: string[];
  answerFormat: string;
  codeFragment: string;
  codeMode: CodeMode;
  tolerance?: number;
  hint: string;
  calculationExplanation: string;
  pointsXP: number;
  order: number;
  nextPuzzleId: string | null;
  isBonusWeaponQuestion?: boolean;
  weaponName?: string;
  weaponDescription?: string;
}

export interface CodeFragmentRecord {
  puzzleId: string;
  fragment: string;
  concept: string;
  order: number;
}

export interface RoomDefinition {
  id: string;
  levelNumber: number;
  difficulty: DifficultyTier;
  name: string;
  facilitySector: string;
  description: string;
  puzzles: StatisticalPuzzle[];
  lockCodeLength: number;
  cinematicIntro: string;
  cinematicEscape: string;
  isUnlocked: boolean;
}

export interface PlayerProfile {
  id: string;
  name: string;
  characterId?: string;
  totalXP: number;
  currentDifficulty: DifficultyTier | null;
  completedLevelIds: string[];
  completedDifficulties?: DifficultyTier[];
  badgesUnlocked: string[];
  attemptsHistory: {
    puzzleId: string;
    attempts: number;
    solved: boolean;
    timeTakenSeconds: number;
  }[];
  soundMuted: boolean;
  fxVolume: number;
}

export type GamePhase = 
  | 'INTRO_VIDEO'           // Opening Video Stream Sequence
  | 'LANDING'               // Cinematic Landing Page / Title Screen
  | 'PLAYER_ID'              // Player Identification / Name Entry
  | 'LOBBY'                 // Facility entrance lobby
  | 'MISSION_CONFIRMATION'   // Mission activation overlay
  | 'MISSION_INTRO'         // Mission Initialization Screen
  | 'LEVEL'                 // Active Level Hub Screen
  | 'PUZZLE'                // Statistical Puzzle Engine Screen
  | 'ANSWER_RESULT'         // Verification result
  | 'CODE_MEMORY'           // Passcode recall
  | 'LOCK'                  // Keypad Lock Screen
  | 'STORY_EVENT'           // Narrative cinematic event
  | 'LEVEL_COMPLETE'        // Level clear summary
  | 'MISSION_COMPLETE'      // Mission clear summary
  | 'ESCAPE';                // Facility Escape End

export type MissionStatus = 'none' | 'initializing' | 'trapped' | 'challenge' | 'accepted' | 'ready' | 'active' | 'completed' | 'failed';

export type LockStatus = 
  | 'IDLE' 
  | 'READY' 
  | 'ENTERING' 
  | 'VALIDATING' 
  | 'CORRECT' 
  | 'INCORRECT' 
  | 'LOCKED_OUT' 
  | 'UNLOCKED';

export interface LockConfig {
  id: string;
  levelNumber: number;
  difficulty: DifficultyTier;
  title: string;
  subtitle: string;
  securityLabel: string;
  expectedCode: string;
  requiredFragments: string[];
  maxAttempts: number;
  xpReward: number;
  codeLength: number;
}

export interface LockState {
  codeLength: number;
  currentInput: string;
  isUnlocked: boolean;
  isShaking: boolean;
  isError: boolean;
  attemptsRemaining: number;
  maxAttempts: number;
  lastEnteredCode: string | null;
  status: LockStatus;
}

export type AppThemeMode = 'red' | 'navy';

export interface EngineCodesState {
  level1QuestionCode?: string;
  level1EngineCode?: string;
  level1DecodedCode?: string;
  level2QuestionCode?: string;
  level2EngineCode?: string;
  level2DecodedCode?: string;
  level3QuestionCode?: string;
  level3EngineCode?: string;
  level3DecodedCode?: string;
  finalCombinedCode?: string;
  finalDecodedCode?: string;
}

export interface GameState {
  phase: GamePhase;
  player: PlayerProfile;
  selectedDifficulty: DifficultyTier | null;
  currentLevelIndex: number;      // 0 = none, 1..4 = active level
  currentPuzzleIndex: number;
  currentLockIndex: number;
  currentPuzzle: StatisticalPuzzle | null;
  codeFragments: CodeFragmentRecord[];
  levelQuestions: Record<number, StatisticalPuzzle[]>;
  unlockedWeapons: number[];
  missionStartTime: number | null;
  missionAttemptId: string;
  playedCinematics: Record<string, boolean>;
  correctAnswersCount: number;
  wrongAttemptsCount: number;
  currentLockState: LockState;
  engineCodes: EngineCodesState;
  escapesCount: number;
  missionStatus: MissionStatus;
  activeModal: string | null;
  cinematicMessage: string | null;
  recentXPUpdate: { amount: number; reason: string; timestamp: number } | null;
  particleDensity: 'low' | 'medium' | 'high';
  theme: AppThemeMode;
}

export type SciFiSoundName = 
  | 'hover'
  | 'click'
  | 'keypad_press'
  | 'lock_tick'
  | 'access_granted'
  | 'access_denied'
  | 'facility_scan'
  | 'xp_gain'
  | 'alarm';
