import { LockConfig, CodeFragmentRecord } from '../types/game';
import { OFFICIAL_LEVEL_TOPICS } from './levelConfig';

// ============================================================================
// 1. ROOKIE LOCK CONFIGURATIONS (FROM ESCAPE-ROOM-QUESTIONS-SET.docx)
// ============================================================================

export const LOCK_01_CONFIG: LockConfig = {
  id: 'lock-01',
  levelNumber: 1,
  difficulty: 'ROOKIE',
  title: `LOCK 01 — ${OFFICIAL_LEVEL_TOPICS[1].name}`,
  subtitle: 'LOWER FACILITY LEVEL ACCESS ZONE 01',
  securityLabel: 'SECURITY LEVEL: ROOKIE',
  expectedCode: '1518',
  requiredFragments: ['15', '18'],
  maxAttempts: 2,
  xpReward: 100,
  codeLength: 4,
};

export const LOCK_02_CONFIG: LockConfig = {
  id: 'lock-02',
  levelNumber: 2,
  difficulty: 'ROOKIE',
  title: `LOCK 02 — ${OFFICIAL_LEVEL_TOPICS[2].name}`,
  subtitle: 'LOWER FACILITY LEVEL ACCESS ZONE 02',
  securityLabel: 'SECURITY LEVEL: ROOKIE',
  expectedCode: '31014',
  requiredFragments: ['310', '14'],
  maxAttempts: 2,
  xpReward: 150,
  codeLength: 5,
};

export const LOCK_03_CONFIG: LockConfig = {
  id: 'lock-03',
  levelNumber: 3,
  difficulty: 'ROOKIE',
  title: `LOCK 03 — ${OFFICIAL_LEVEL_TOPICS[3].name}`,
  subtitle: 'DEEP ANALYTICAL SECURITY CHAMBER ZONE 03',
  securityLabel: 'SECURITY LEVEL: ROOKIE',
  expectedCode: 'Cb',
  requiredFragments: ['C', 'b'],
  maxAttempts: 2,
  xpReward: 200,
  codeLength: 2,
};

export const LOCK_04_CONFIG: LockConfig = {
  id: 'lock-04',
  levelNumber: 4,
  difficulty: 'ROOKIE',
  title: `LOCK 04 — ${OFFICIAL_LEVEL_TOPICS[4].name}`,
  subtitle: 'LOWER FACILITY LEVEL ACCESS ZONE 04',
  securityLabel: 'SECURITY LEVEL: ROOKIE',
  expectedCode: '5050A',
  requiredFragments: ['5050A'],
  maxAttempts: 2,
  xpReward: 100,
  codeLength: 5,
};

export const LOCK_05_CONFIG: LockConfig = {
  id: 'lock-05',
  levelNumber: 4,
  difficulty: 'ROOKIE',
  title: `LOCK 05 — ${OFFICIAL_LEVEL_TOPICS[4].name}`,
  subtitle: 'FACILITY MAIN ESCAPE SECTOR',
  securityLabel: 'SECURITY LEVEL: ROOKIE FINAL',
  expectedCode: '5050A',
  requiredFragments: ['5050A'],
  maxAttempts: 2,
  xpReward: 250,
  codeLength: 5,
};

// ============================================================================
// 2. INTERMEDIATE LOCK CONFIGURATIONS (FROM ESCAPE-ROOM-QUESTIONS-SET.docx)
// ============================================================================

export const INTERMEDIATE_LOCK_01_CONFIG: LockConfig = {
  id: 'intermediate-lock-01',
  levelNumber: 1,
  difficulty: 'INTERMEDIATE',
  title: `LOCK 01 — ${OFFICIAL_LEVEL_TOPICS[1].name}`,
  subtitle: 'INDUSTRIAL OPERATIONS FACILITY ACCESS ZONE 01',
  securityLabel: 'SECURITY LEVEL: ANALYST II',
  expectedCode: 'C35',
  requiredFragments: ['C3', '5'],
  maxAttempts: 2,
  xpReward: 150,
  codeLength: 3,
};

export const INTERMEDIATE_LOCK_02_CONFIG: LockConfig = {
  id: 'intermediate-lock-02',
  levelNumber: 2,
  difficulty: 'INTERMEDIATE',
  title: `LOCK 02 — ${OFFICIAL_LEVEL_TOPICS[2].name}`,
  subtitle: 'INDUSTRIAL OPERATIONS FACILITY ACCESS ZONE 02',
  securityLabel: 'SECURITY LEVEL: ANALYST II',
  expectedCode: '512QqJj',
  requiredFragments: ['512', 'QqJj'],
  maxAttempts: 2,
  xpReward: 175,
  codeLength: 7,
};

export const INTERMEDIATE_LOCK_03_CONFIG: LockConfig = {
  id: 'intermediate-lock-03',
  levelNumber: 3,
  difficulty: 'INTERMEDIATE',
  title: `LOCK 03 — ${OFFICIAL_LEVEL_TOPICS[3].name}`,
  subtitle: 'INFERENCE DIVISION SECURITY MATRIX ZONE 03',
  securityLabel: 'SECURITY LEVEL: ANALYST II',
  expectedCode: 'NOA',
  requiredFragments: ['NO', 'A'],
  maxAttempts: 2,
  xpReward: 200,
  codeLength: 3,
};

export const INTERMEDIATE_LOCK_04_CONFIG: LockConfig = {
  id: 'intermediate-lock-04',
  levelNumber: 4,
  difficulty: 'INTERMEDIATE',
  title: `LOCK 04 — ${OFFICIAL_LEVEL_TOPICS[4].name}`,
  subtitle: 'ADVANCED ANALYSIS CORE SECURITY GATE',
  securityLabel: 'SECURITY LEVEL: ANALYST II',
  expectedCode: '2',
  requiredFragments: ['2'],
  maxAttempts: 2,
  xpReward: 200,
  codeLength: 1,
};

export const INTERMEDIATE_LOCK_05_CONFIG: LockConfig = {
  id: 'intermediate-lock-05',
  levelNumber: 4,
  difficulty: 'INTERMEDIATE',
  title: `LOCK 05 — ${OFFICIAL_LEVEL_TOPICS[4].name}`,
  subtitle: 'FACILITY MAIN INTERMEDIATE ESCAPE SECTOR',
  securityLabel: 'SECURITY LEVEL: ANALYST II FINAL',
  expectedCode: '2',
  requiredFragments: ['2'],
  maxAttempts: 2,
  xpReward: 250,
  codeLength: 1,
};

// ============================================================================
// 3. ADVANCED LOCK CONFIGURATIONS (FROM ESCAPE-ROOM-QUESTIONS-SET.docx)
// ============================================================================

export const ADVANCED_LOCK_01_CONFIG: LockConfig = {
  id: 'advanced-lock-01',
  levelNumber: 1,
  difficulty: 'ADVANCED',
  title: `LOCK 01 — ${OFFICIAL_LEVEL_TOPICS[1].name}`,
  subtitle: 'STATISTICAL INTELLIGENCE SECURITY MATRIX',
  securityLabel: 'SECURITY LEVEL: ANALYST III',
  expectedCode: '2459',
  requiredFragments: ['24', '59'],
  maxAttempts: 2,
  xpReward: 200,
  codeLength: 4,
};

export const ADVANCED_LOCK_02_CONFIG: LockConfig = {
  id: 'advanced-lock-02',
  levelNumber: 2,
  difficulty: 'ADVANCED',
  title: `LOCK 02 — ${OFFICIAL_LEVEL_TOPICS[2].name}`,
  subtitle: 'PROBABILITY MATRIX SECURITY GATE',
  securityLabel: 'SECURITY LEVEL: ANALYST III',
  expectedCode: 'C6250',
  requiredFragments: ['C', '6250'],
  maxAttempts: 2,
  xpReward: 225,
  codeLength: 5,
};

export const ADVANCED_LOCK_03_CONFIG: LockConfig = {
  id: 'advanced-lock-03',
  levelNumber: 3,
  difficulty: 'ADVANCED',
  title: `LOCK 03 — ${OFFICIAL_LEVEL_TOPICS[3].name}`,
  subtitle: 'INFERENCE CORE SECURITY GATE',
  securityLabel: 'SECURITY LEVEL: ANALYST III',
  expectedCode: 'AoB',
  requiredFragments: ['Ao', 'B'],
  maxAttempts: 2,
  xpReward: 250,
  codeLength: 3,
};

export const ADVANCED_LOCK_04_CONFIG: LockConfig = {
  id: 'advanced-lock-04',
  levelNumber: 4,
  difficulty: 'ADVANCED',
  title: `LOCK 04 — ${OFFICIAL_LEVEL_TOPICS[4].name}`,
  subtitle: 'INTELLIGENCE OVERRIDE SECURITY GATE',
  securityLabel: 'SECURITY LEVEL: ANALYST III',
  expectedCode: 'B',
  requiredFragments: ['B'],
  maxAttempts: 2,
  xpReward: 275,
  codeLength: 1,
};

export const ADVANCED_LOCK_05_CONFIG: LockConfig = {
  id: 'advanced-lock-05',
  levelNumber: 4,
  difficulty: 'ADVANCED',
  title: `LOCK 05 — ${OFFICIAL_LEVEL_TOPICS[4].name}`,
  subtitle: 'ADVANCED FACILITY MAIN ESCAPE SECTOR',
  securityLabel: 'SECURITY LEVEL: ANALYST III FINAL',
  expectedCode: 'B',
  requiredFragments: ['B'],
  maxAttempts: 2,
  xpReward: 300,
  codeLength: 1,
};

// ============================================================================
// 4. EXPERT LOCK CONFIGURATIONS (REUSES ADVANCED QUESTIONS & LOCK CODES)
// ============================================================================

export const EXPERT_LOCK_01_CONFIG: LockConfig = {
  id: 'expert-lock-01',
  levelNumber: 1,
  difficulty: 'EXPERT',
  title: `LOCK 01 — ${OFFICIAL_LEVEL_TOPICS[1].name}`,
  subtitle: 'STATISTICAL REASONING GATE',
  securityLabel: 'SECURITY LEVEL: OMEGA RESTRICTED',
  expectedCode: '2459',
  requiredFragments: ['24', '59'],
  maxAttempts: 2,
  xpReward: 250,
  codeLength: 4,
};

export const EXPERT_LOCK_02_CONFIG: LockConfig = {
  id: 'expert-lock-02',
  levelNumber: 2,
  difficulty: 'EXPERT',
  title: `LOCK 02 — ${OFFICIAL_LEVEL_TOPICS[2].name}`,
  subtitle: 'PROBABILITY SINGULARITY GATE',
  securityLabel: 'SECURITY LEVEL: OMEGA RESTRICTED',
  expectedCode: 'C6250',
  requiredFragments: ['C', '6250'],
  maxAttempts: 2,
  xpReward: 275,
  codeLength: 5,
};

export const EXPERT_LOCK_03_CONFIG: LockConfig = {
  id: 'expert-lock-03',
  levelNumber: 3,
  difficulty: 'EXPERT',
  title: `LOCK 03 — ${OFFICIAL_LEVEL_TOPICS[3].name}`,
  subtitle: 'INFERENCE JUDGMENT GATE',
  securityLabel: 'SECURITY LEVEL: OMEGA RESTRICTED',
  expectedCode: 'AoB',
  requiredFragments: ['Ao', 'B'],
  maxAttempts: 2,
  xpReward: 300,
  codeLength: 3,
};

export const EXPERT_LOCK_04_CONFIG: LockConfig = {
  id: 'expert-lock-04',
  levelNumber: 4,
  difficulty: 'EXPERT',
  title: `LOCK 04 — ${OFFICIAL_LEVEL_TOPICS[4].name}`,
  subtitle: 'FINAL CORE ACCESS GATE',
  securityLabel: 'SECURITY LEVEL: OMEGA CRITICAL',
  expectedCode: 'B',
  requiredFragments: ['B'],
  maxAttempts: 2,
  xpReward: 350,
  codeLength: 1,
};

export const EXPERT_LOCK_05_CONFIG: LockConfig = {
  id: 'expert-lock-05',
  levelNumber: 4,
  difficulty: 'EXPERT',
  title: `LOCK 05 — ${OFFICIAL_LEVEL_TOPICS[4].name}`,
  subtitle: 'FINAL ESCAPE GATE',
  securityLabel: 'SECURITY LEVEL: OMEGA MASTER FINAL',
  expectedCode: 'B',
  requiredFragments: ['B'],
  maxAttempts: 2,
  xpReward: 400,
  codeLength: 1,
};

export const ALL_LOCK_CONFIGS: Record<string, LockConfig> = {
  'lock-01': LOCK_01_CONFIG,
  'lock-02': LOCK_02_CONFIG,
  'lock-03': LOCK_03_CONFIG,
  'lock-04': LOCK_04_CONFIG,
  'lock-05': LOCK_05_CONFIG,
  'intermediate-lock-01': INTERMEDIATE_LOCK_01_CONFIG,
  'intermediate-lock-02': INTERMEDIATE_LOCK_02_CONFIG,
  'intermediate-lock-03': INTERMEDIATE_LOCK_03_CONFIG,
  'intermediate-lock-04': INTERMEDIATE_LOCK_04_CONFIG,
  'intermediate-lock-05': INTERMEDIATE_LOCK_05_CONFIG,
  'advanced-lock-01': ADVANCED_LOCK_01_CONFIG,
  'advanced-lock-02': ADVANCED_LOCK_02_CONFIG,
  'advanced-lock-03': ADVANCED_LOCK_03_CONFIG,
  'advanced-lock-04': ADVANCED_LOCK_04_CONFIG,
  'advanced-lock-05': ADVANCED_LOCK_05_CONFIG,
  'expert-lock-01': EXPERT_LOCK_01_CONFIG,
  'expert-lock-02': EXPERT_LOCK_02_CONFIG,
  'expert-lock-03': EXPERT_LOCK_03_CONFIG,
  'expert-lock-04': EXPERT_LOCK_04_CONFIG,
  'expert-lock-05': EXPERT_LOCK_05_CONFIG,
};

export function getLockConfig(lockId: string): LockConfig {
  return ALL_LOCK_CONFIGS[lockId] || LOCK_01_CONFIG;
}

/**
 * Deterministically combines collected puzzle code fragments into a lock access code.
 */
export function composeLockCode(fragments: CodeFragmentRecord[]): string {
  if (!fragments || fragments.length === 0) {
    return '';
  }
  const sorted = [...fragments].sort((a, b) => a.order - b.order);
  return sorted.map((f) => f.fragment).join('');
}
