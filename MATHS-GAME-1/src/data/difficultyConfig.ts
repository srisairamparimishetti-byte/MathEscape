import { DifficultyConfig } from '../types/game';
import { OFFICIAL_LEVEL_TOPICS } from './levelConfig';

const SHARED_TOPICS_LIST = [
  `Level 01: ${OFFICIAL_LEVEL_TOPICS[1].titleCase}`,
  `Level 02: ${OFFICIAL_LEVEL_TOPICS[2].titleCase}`,
  `Level 03: ${OFFICIAL_LEVEL_TOPICS[3].titleCase}`,
  `Level 04: ${OFFICIAL_LEVEL_TOPICS[4].titleCase}`,
];

export const getDifficultyConfigs = (theme: 'red' | 'navy' = 'red'): Record<string, DifficultyConfig> => {
  const isNavy = theme === 'navy';

  return {
    ROOKIE: {
      id: 'ROOKIE',
      name: 'ROOKIE FACILITY',
      subtitle: 'BEGINNER',
      tagline: 'Vectors, Matrices, Eigenvalues & Roots',
      description: 'Learn the fundamentals. Solve your first Linear Algebra MathRift escape.',
      badgeColor: isNavy ? 'border-emerald-400 text-emerald-400 bg-emerald-950/40' : 'border-red-500/60 text-red-400 bg-red-950/50',
      glowColor: isNavy ? '#22C55E' : '#FF3333',
      difficultyNumber: '01',
      securityLabel: 'SECURITY: LOW',
      totalLevels: 4,
      locksCount: 5,
      status: 'AVAILABLE',
      unlockedByDefault: true,
      requiredXP: 0,
      colorTheme: isNavy ? 'green' : 'red',
      statisticalTopics: SHARED_TOPICS_LIST
    },
    INTERMEDIATE: {
      id: 'INTERMEDIATE',
      name: 'MATHRIFT OPERATIONS FACILITY',
      subtitle: 'DEVELOPING ANALYST',
      tagline: 'Industrial Matrix Operations & Analysis',
      description: 'Analyze deeper linear algebra systems in an industrial operational facility.',
      badgeColor: isNavy ? 'border-blue-400 text-blue-400 bg-blue-950/40' : 'border-red-500/70 text-red-400 bg-red-950/60',
      glowColor: isNavy ? '#3B82F6' : '#FF1A1A',
      difficultyNumber: '02',
      securityLabel: 'SECURITY: MODERATE',
      totalLevels: 4,
      locksCount: 5,
      status: 'AVAILABLE',
      unlockedByDefault: true,
      requiredXP: 0,
      colorTheme: isNavy ? 'blue' : 'red',
      statisticalTopics: SHARED_TOPICS_LIST
    },
    ADVANCED: {
      id: 'ADVANCED',
      name: 'MATHRIFT INTELLIGENCE DIVISION',
      subtitle: 'ADVANCED ANALYST',
      tagline: 'Linear Algebra Intelligence & Spectral Analysis',
      description: 'Advanced linear algebra reasoning, eigenvalue decomposition, and matrix analysis.',
      badgeColor: isNavy ? 'border-violet-400 text-violet-400 bg-violet-950/40' : 'border-red-600 text-red-300 bg-red-950/70',
      glowColor: isNavy ? '#8B5CF6' : '#DC2626',
      difficultyNumber: '03',
      securityLabel: 'SECURITY: HIGH',
      totalLevels: 4,
      locksCount: 5,
      status: 'AVAILABLE',
      unlockedByDefault: true,
      requiredXP: 0,
      colorTheme: isNavy ? 'violet' : 'red',
      statisticalTopics: SHARED_TOPICS_LIST
    },
    EXPERT: {
      id: 'EXPERT',
      name: 'MATHRIFT OMEGA FACILITY',
      subtitle: 'MASTER ANALYST',
      tagline: 'The final Linear Algebra MathRift challenge.',
      description: 'This is the final MathRift facility. Every answer matters. Every code opens another layer. Reach the Omega Exit.',
      badgeColor: isNavy ? 'border-red-500 text-red-400 bg-red-950/50' : 'border-red-500 text-red-400 bg-red-950/80',
      glowColor: isNavy ? '#DC2626' : '#EF4444',
      difficultyNumber: '04',
      securityLabel: 'SECURITY: OMEGA RESTRICTED',
      totalLevels: 4,
      locksCount: 5,
      status: 'AVAILABLE',
      unlockedByDefault: true,
      requiredXP: 0,
      colorTheme: 'red',
      statisticalTopics: SHARED_TOPICS_LIST
    }
  };
};

export const DIFFICULTY_CONFIGS = getDifficultyConfigs('red');
