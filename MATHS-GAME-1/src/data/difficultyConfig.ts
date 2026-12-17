import { DifficultyConfig } from '../types/game';

export const getDifficultyConfigs = (theme: 'red' | 'navy' = 'red'): Record<string, DifficultyConfig> => {
  const isNavy = theme === 'navy';

  return {
    ROOKIE: {
      id: 'ROOKIE',
      name: 'ROOKIE FACILITY',
      subtitle: 'BEGINNER',
      tagline: 'Descriptive Analysis & Central Tendency',
      description: 'Learn the fundamentals. Solve your first statistical escape.',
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
      statisticalTopics: [
        'Arithmetic Mean & Weighted Mean',
        'Median & Interquartile Range (IQR)',
        'Mode & Frequency Distributions',
        'Basic Empirical Probability'
      ]
    },
    INTERMEDIATE: {
      id: 'INTERMEDIATE',
      name: 'STATISTICAL OPERATIONS FACILITY',
      subtitle: 'DEVELOPING ANALYST',
      tagline: 'Industrial Statistical Operations & Analysis',
      description: 'Analyze deeper statistical systems in an industrial operational facility.',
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
      statisticalTopics: [
        'Sample & Population Variance',
        'Standard Deviation (σ & s)',
        'Z-Score Standard Normal Transformations',
        'Combinatorics & Permutations'
      ]
    },
    ADVANCED: {
      id: 'ADVANCED',
      name: 'STATISTICAL INTELLIGENCE DIVISION',
      subtitle: 'ADVANCED ANALYST',
      tagline: 'Statistical Intelligence & Advanced Analysis',
      description: 'Advanced statistical reasoning, analytical interpretation, and complex decision-making.',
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
      statisticalTopics: [
        'Statistical Intelligence & Advanced Reasoning',
        'Probability Matrix Analysis',
        'Inference Core & Parameter Estimation',
        'Integrated Statistical Analysis'
      ]
    },
    EXPERT: {
      id: 'EXPERT',
      name: 'STATISTICAL OMEGA FACILITY',
      subtitle: 'MASTER ANALYST',
      tagline: 'The final statistical challenge.',
      description: 'This is the final statistical facility. Every answer matters. Every code opens another layer. Reach the Omega Exit.',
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
      statisticalTopics: [
        'Level 01: Omega Statistics — Advanced Statistical Reasoning',
        'Level 02: Probability Singularity — Complex Probability Systems',
        'Level 03: Inference Judgment — High-Level Statistical Inference',
        'Level 04: Omega Override — Final Statistical Intelligence'
      ]
    }
  };
};

export const DIFFICULTY_CONFIGS = getDifficultyConfigs('red');
