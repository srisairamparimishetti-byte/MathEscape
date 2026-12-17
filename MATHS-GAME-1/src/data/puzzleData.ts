import { StatisticalPuzzle } from '../types/game';

// ============================================================================
// 1. ROOKIE MODE PUZZLES (FROM ESCAPE-ROOM-QUESTIONS-SET.docx)
// ============================================================================

export const ROOKIE_LEVEL_1_PUZZLES: StatisticalPuzzle[] = [
  {
    id: 'rookie-l1-p1',
    levelId: 'rookie-lvl-1',
    difficulty: 'ROOKIE',
    levelNumber: 1,
    concept: 'MEAN',
    title: '1ST PUZZLE — MEAN LOCK',
    statisticalTopic: 'Arithmetic Mean (x̄)',
    conceptDescription: 'Find the arithmetic mean of the captured sensor dataset to generate the first section of the airlock exit code.',
    formulaTex: '\\bar{x} = \\frac{\\sum x_i}{N} = \\frac{12 + 18 + 20 + 10 + 15}{5} = 15',
    questionText: 'Find the arithmetic mean of:\n12, 18, 20, 10, 15',
    questionType: 'numeric',
    dataPoints: [12, 18, 20, 10, 15],
    correctAnswer: 15,
    answerFormat: 'number',
    codeFragment: '15',
    codeMode: 'custom',
    hint: 'Sum all 5 numbers: 12 + 18 + 20 + 10 + 15 = 75. Divide by 5: 75 / 5 = 15.',
    calculationExplanation: 'Mean (\\bar{x}) = \\frac{12 + 18 + 20 + 10 + 15}{5} = \\frac{75}{5} = 15.',
    pointsXP: 50,
    order: 1,
    nextPuzzleId: 'rookie-l1-p2',
  },
  {
    id: 'rookie-l1-p2',
    levelId: 'rookie-lvl-1',
    difficulty: 'ROOKIE',
    levelNumber: 1,
    concept: 'MEDIAN',
    title: '2ND PUZZLE — MEDIAN LOCK',
    statisticalTopic: 'Median (Middle Value)',
    conceptDescription: 'Find the median of the ordered telemetry dataset to generate the second section of the airlock exit code.',
    formulaTex: '\\text{Median} = \\text{Middle value of ordered set } X',
    questionText: 'Find the median of:\n10, 14, 18, 22, 27',
    questionType: 'numeric',
    dataPoints: [10, 14, 18, 22, 27],
    correctAnswer: 18,
    answerFormat: 'number',
    codeFragment: '18',
    codeMode: 'custom',
    hint: 'The numbers are ordered: [10, 14, 18, 22, 27]. Since N = 5, the median is the 3rd value: 18.',
    calculationExplanation: 'For N = 5 ordered values, the median is the 3rd value, which is 18.',
    pointsXP: 50,
    order: 2,
    nextPuzzleId: null,
  }
];

export const ROOKIE_LEVEL_2_PUZZLES: StatisticalPuzzle[] = [
  {
    id: 'rookie-l2-p1',
    levelId: 'rookie-lvl-2',
    difficulty: 'ROOKIE',
    levelNumber: 2,
    concept: 'PROBABILITY (SINGLE EVENT)',
    title: 'PUZZLE-3 — COLORED BALLS',
    statisticalTopic: 'Basic Empirical Probability P(A)',
    conceptDescription: 'Calculate the probability of randomly drawing a Blue ball from a sealed box.',
    formulaTex: 'P(\\text{Blue}) = \\frac{\\text{Favorable outcomes}}{\\text{Total outcomes}} = \\frac{3}{10}',
    questionText: 'A box contains:\n5 Red balls\n3 Blue balls\n2 Green balls\nA ball is selected randomly.\nWhat is the probability of selecting a Blue ball?',
    questionType: 'option',
    options: [
      { key: 'A', text: '5/10' },
      { key: 'B', text: '3/10' },
      { key: 'C', text: '2/10' },
      { key: 'D', text: '1/2' }
    ],
    correctAnswer: 'B',
    answerFormat: 'option',
    codeFragment: '310',
    codeMode: 'custom',
    hint: 'Total balls = 5 + 3 + 2 = 10. Favorable blue balls = 3. P(Blue) = 3/10 (Option B). Code fragment = 310.',
    calculationExplanation: 'Total outcomes = 10. Blue outcomes = 3. P(Blue) = 3/10 (Option B). Code fragment = 310.',
    pointsXP: 75,
    order: 1,
    nextPuzzleId: 'rookie-l2-p2',
  },
  {
    id: 'rookie-l2-p2',
    levelId: 'rookie-lvl-2',
    difficulty: 'ROOKIE',
    levelNumber: 2,
    concept: 'INDEPENDENT PROBABILITY',
    title: '4TH PUZZLE — FAIR DIE ROLLS',
    statisticalTopic: 'Independent Probability P(A ∩ B)',
    conceptDescription: 'Calculate the joint probability of rolling two even numbers on successive rolls of a fair die.',
    formulaTex: 'P(\\text{Both Even}) = P(\\text{Even}_1) \\times P(\\text{Even}_2) = \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}',
    questionText: 'A fair die is rolled twice.\nWhat is the probability that both results are even numbers?',
    questionType: 'option',
    options: [
      { key: 'A', text: '1/4' },
      { key: 'B', text: '1/2' },
      { key: 'C', text: '1/3' },
      { key: 'D', text: '2/3' }
    ],
    correctAnswer: 'A',
    answerFormat: 'option',
    codeFragment: '14',
    codeMode: 'custom',
    hint: 'Even faces on 1 die = {2, 4, 6} (3/6 = 1/2). For 2 rolls: 1/2 × 1/2 = 1/4 (Option A). Code fragment = 14.',
    calculationExplanation: 'P(Even roll 1) = 1/2. P(Even roll 2) = 1/2. P(Both Even) = 1/4 (Option A). Code fragment = 14.',
    pointsXP: 75,
    order: 2,
    nextPuzzleId: null,
  }
];

export const ROOKIE_LEVEL_3_PUZZLES: StatisticalPuzzle[] = [
  {
    id: 'rookie-l3-p1',
    levelId: 'rookie-lvl-3',
    difficulty: 'ROOKIE',
    levelNumber: 3,
    concept: 'HYPOTHESIS TESTING',
    title: 'QUESTION 1 — NULL & ALTERNATIVE HYPOTHESIS',
    statisticalTopic: 'Test Direction Classification',
    conceptDescription: 'Determine whether non-directional hypotheses H₀: μ = 50 vs H₁: μ ≠ 50 specify a one-tailed or two-tailed test.',
    formulaTex: 'H_0: \\mu = 50 \\quad \\text{vs} \\quad H_1: \\mu \\neq 50',
    questionText: 'A researcher wants to test whether the average score is different from 50.\nWhich hypotheses are correct?\nH₀: μ = 50\nH₁: μ ≠ 50\nThis is a:',
    questionType: 'option',
    options: [
      { key: 'A', text: 'Left-tailed test' },
      { key: 'B', text: 'Right-tailed test' },
      { key: 'C', text: 'Two-tailed test' },
      { key: 'D', text: 'No-tailed test' }
    ],
    correctAnswer: 'C',
    answerFormat: 'option',
    codeFragment: 'C',
    codeMode: 'custom',
    hint: 'H₁: μ ≠ 50 specifies a non-directional difference, requiring a two-tailed test (Option C).',
    calculationExplanation: 'The alternative hypothesis specifies "≠", which tests both upper and lower tails. Option C -> Code fragment = C.',
    pointsXP: 100,
    order: 1,
    nextPuzzleId: 'rookie-l3-p2',
  },
  {
    id: 'rookie-l3-p2',
    levelId: 'rookie-lvl-3',
    difficulty: 'ROOKIE',
    levelNumber: 3,
    concept: 'P-VALUE DECISION',
    title: 'QUESTION 2 — P-VALUE DECISION',
    statisticalTopic: 'Significance Decision Rule (p vs α)',
    conceptDescription: 'Evaluate calculated p-value against significance threshold α to determine hypothesis conclusion.',
    formulaTex: 'p = 0.03 < \\alpha = 0.05 \\implies \\text{Reject } H_0',
    questionText: 'A hypothesis test gives:\np-value = 0.03\nα = 0.05\nWhat should we conclude?',
    questionType: 'option',
    options: [
      { key: 'A', text: 'Accept H₀' },
      { key: 'b', text: 'Reject H₀' },
      { key: 'C', text: 'Increase α' },
      { key: 'd', text: 'No conclusion' }
    ],
    correctAnswer: 'b',
    answerFormat: 'option',
    codeFragment: 'b',
    codeMode: 'custom',
    hint: 'Decision rule: If p-value ≤ α, Reject H₀. Since 0.03 < 0.05, Reject H₀ (Option b).',
    calculationExplanation: 'p-value (0.03) < α (0.05). Conclude Reject H₀ (Option b). Code fragment = b.',
    pointsXP: 100,
    order: 2,
    nextPuzzleId: null,
  }
];

export const ROOKIE_LEVEL_4_PUZZLES: StatisticalPuzzle[] = [
  {
    id: 'rookie-l4-p1',
    levelId: 'rookie-lvl-4',
    difficulty: 'ROOKIE',
    levelNumber: 4,
    concept: 'STATISTICAL LAB SYNTHESIS',
    title: '7TH PUZZLE — LABORATORY WEIGHT ANALYSIS',
    statisticalTopic: 'Mean, Mode & Hypothesis Decision Synthesis',
    conceptDescription: 'Calculate Mean and Mode for lab weights [45, 50, 55, 50, 60, 40, 50], and determine hypothesis decision for p = 0.03 and α = 0.05.',
    formulaTex: '\\bar{x} = \\frac{350}{7} = 50, \\quad \\text{Mode} = 50, \\quad p (0.03) < \\alpha (0.05) \\implies A) \\text{Reject } H_0',
    questionText: 'A laboratory records the following weights:\n45, 50, 55, 50, 60, 40, 50\nFind:\nMean\nMode\nDecision for p = 0.03 and α = 0.05, Choose from below:\nA) Reject H₀\nB) Accept H₀\nC) Increase α',
    questionType: 'option',
    dataPoints: [45, 50, 55, 50, 60, 40, 50],
    options: [
      { key: 'A', text: 'Mean = 50, Mode = 50, Decision: A) Reject H₀' },
      { key: 'B', text: 'Mean = 50, Mode = 50, Decision: B) Accept H₀' },
      { key: 'C', text: 'Mean = 50, Mode = 55, Decision: C) Increase α' }
    ],
    correctAnswer: 'A',
    answerFormat: 'option',
    codeFragment: '5050A',
    codeMode: 'custom',
    hint: 'Mean = 350/7 = 50. Mode = 50 (occurs 3 times). p (0.03) < α (0.05) -> Reject H₀ (Option A). Code = 5050A.',
    calculationExplanation: 'Mean = 50. Mode = 50. Decision = A (Reject H₀). Code Fragment = 5050A.',
    pointsXP: 150,
    order: 1,
    nextPuzzleId: null,
  }
];

// ============================================================================
// 2. INTERMEDIATE MODE PUZZLES (FROM ESCAPE-ROOM-QUESTIONS-SET.docx)
// ============================================================================

export const INTERMEDIATE_LEVEL_1_PUZZLES: StatisticalPuzzle[] = [
  {
    id: 'inter-l1-p1',
    levelId: 'inter-lvl-1',
    difficulty: 'INTERMEDIATE',
    levelNumber: 1,
    concept: 'DISTRIBUTION SHAPE',
    title: 'QUESTION 1 — DISTRIBUTION SHAPE',
    statisticalTopic: 'Distribution Symmetry & Skewness',
    conceptDescription: 'Determine the distribution shape implied when Mean ≈ Median ≈ Mode.',
    formulaTex: '\\text{Mean} \\approx \\text{Median} \\approx \\text{Mode}',
    questionText: 'If:\nMean ≈ Median ≈ Mode\nWhat does this suggest?',
    questionType: 'option',
    options: [
      { key: 'A1', text: 'Strong positive skew' },
      { key: '2B', text: 'Strong negative skew' },
      { key: 'C3', text: 'Approximately symmetric distribution' },
      { key: '4D', text: 'No distribution' }
    ],
    correctAnswer: 'C3',
    answerFormat: 'option',
    codeFragment: 'C3',
    codeMode: 'custom',
    hint: 'When mean, median, and mode coincide, the distribution is approximately symmetric (Option C3).',
    calculationExplanation: 'Mean ≈ Median ≈ Mode indicates an approximately symmetric distribution. Option C3 -> Code fragment = C3.',
    pointsXP: 100,
    order: 1,
    nextPuzzleId: 'inter-l1-p2',
  },
  {
    id: 'inter-l1-p2',
    levelId: 'inter-lvl-1',
    difficulty: 'INTERMEDIATE',
    levelNumber: 1,
    concept: 'POPULATION VARIANCE',
    title: 'QUESTION 2 — POPULATION VARIANCE',
    statisticalTopic: 'Population Variance (σ²)',
    conceptDescription: 'Find the population variance for dataset [2, 4, 6, 8] designed around a mean of 5.',
    formulaTex: '\\sigma^2 = \\frac{\\sum (x_i - \\mu)^2}{N} = \\frac{9 + 1 + 1 + 9}{4} = 5',
    questionText: 'Find the population variance for a dataset designed around a mean of 5:\nDataset: 2, 4, 6, 8',
    questionType: 'option',
    options: [
      { key: 'A', text: '4' },
      { key: 'B', text: '5' },
      { key: 'C', text: '6' },
      { key: 'D', text: '8' }
    ],
    correctAnswer: 'B',
    answerFormat: 'option',
    codeFragment: '5',
    codeMode: 'custom',
    hint: 'Mean μ = 5. Squared deviations: 9, 1, 1, 9. Sum = 20. Variance = 20 / 4 = 5 (Option B). Code fragment = 5.',
    calculationExplanation: 'Mean = 5. Sum of squared deviations = 20. Population variance σ² = 20 / 4 = 5. Option B -> Code fragment = 5.',
    pointsXP: 100,
    order: 2,
    nextPuzzleId: null,
  }
];

export const INTERMEDIATE_LEVEL_2_PUZZLES: StatisticalPuzzle[] = [
  {
    id: 'inter-l2-p1',
    levelId: 'inter-lvl-2',
    difficulty: 'INTERMEDIATE',
    levelNumber: 2,
    concept: 'CONDITIONAL PROBABILITY',
    title: 'QUESTION 1 — CONDITIONAL PROBABILITY',
    statisticalTopic: 'Conditional Probability P(Football|Cricket)',
    conceptDescription: 'Calculate P(Football|Cricket) given 12 cricket players and 5 playing both.',
    formulaTex: 'P(\\text{Football}|\\text{Cricket}) = \\frac{5}{12}',
    questionText: 'In a class:\n12 students play cricket\n5 of them also play football\nWhat is: P(Football|Cricket)?',
    questionType: 'option',
    options: [
      { key: 'A', text: '5/20' },
      { key: 'B', text: '5/12' },
      { key: 'C', text: '8/20' },
      { key: 'D', text: '12/20' }
    ],
    correctAnswer: 'B',
    answerFormat: 'option',
    codeFragment: '512',
    codeMode: 'custom',
    hint: 'Favorable = 5 (both), Total Cricket = 12. P(Football|Cricket) = 5/12 (Option B). Code fragment = 512.',
    calculationExplanation: 'P(Football|Cricket) = 5 / 12. Option B -> Code fragment = 512.',
    pointsXP: 125,
    order: 1,
    nextPuzzleId: 'inter-l2-p2',
  },
  {
    id: 'inter-l2-p2',
    levelId: 'inter-lvl-2',
    difficulty: 'INTERMEDIATE',
    levelNumber: 2,
    concept: 'TWO COINS PROBABILITY',
    title: 'QUESTION 2 — TWO COINS',
    statisticalTopic: 'Joint Probability of Two Coin Flips',
    conceptDescription: 'Calculate probability of getting two heads when two fair coins are tossed.',
    formulaTex: 'P(H \\cap H) = \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}',
    questionText: 'Two fair coins are tossed.\nProbability of getting two heads?',
    questionType: 'option',
    options: [
      { key: 'Qq', text: '1/4' },
      { key: 'yy', text: '1/2' },
      { key: 'Cc', text: '3/4' },
      { key: 'Jj', text: '1/4' }
    ],
    correctAnswer: 'Qq',
    answerFormat: 'option',
    codeFragment: 'QqJj',
    codeMode: 'custom',
    hint: 'P(HH) = 1/2 × 1/2 = 1/4. Option Qq (or Jj). Code fragment = QqJj.',
    calculationExplanation: 'P(HH) = 1/4. Option Qq selected -> Code fragment = QqJj.',
    pointsXP: 125,
    order: 2,
    nextPuzzleId: null,
  }
];

export const INTERMEDIATE_LEVEL_3_PUZZLES: StatisticalPuzzle[] = [
  {
    id: 'inter-l3-p1',
    levelId: 'inter-lvl-3',
    difficulty: 'INTERMEDIATE',
    levelNumber: 3,
    concept: 'CRITICAL VALUE REJECTION',
    title: 'QUESTION 1 — CRITICAL VALUE',
    statisticalTopic: 'Z-Test Rejection Region Evaluation',
    conceptDescription: 'Evaluate whether calculated z = 1.50 falls in rejection region ±1.96 at α = 0.05.',
    formulaTex: '|z_{\\text{calc}}| = 1.50 < z_{\\text{crit}} = 1.96 \\implies \\text{Do NOT Reject } H_0',
    questionText: 'For a two-tailed z-test at the 5% significance level:\nCritical values = ±1.96\nIf the calculated z-value is: z = 1.50\nShould H₀ be rejected?',
    questionType: 'option',
    options: [
      { key: 'YES', text: 'YES' },
      { key: 'NO', text: 'NO' }
    ],
    correctAnswer: 'NO',
    answerFormat: 'option',
    codeFragment: 'NO',
    codeMode: 'custom',
    hint: 'Calculated z (1.50) is inside non-rejection range (-1.96 to +1.96). Answer: NO.',
    calculationExplanation: 'Since 1.50 < 1.96, H₀ is not rejected. Option NO -> Code fragment = NO.',
    pointsXP: 125,
    order: 1,
    nextPuzzleId: 'inter-l3-p2',
  },
  {
    id: 'inter-l3-p2',
    levelId: 'inter-lvl-3',
    difficulty: 'INTERMEDIATE',
    levelNumber: 3,
    concept: 'HYPOTHESIS SPECIFICATION',
    title: 'QUESTION 2 — NULL & ALTERNATIVE HYPOTHESIS',
    statisticalTopic: 'Formulating H₀ and H₁ for Battery Life',
    conceptDescription: 'Determine correct pair of hypotheses for testing whether average battery life is different from 10 hours.',
    formulaTex: 'H_0: \\mu = 10 \\quad \\text{vs} \\quad H_1: \\mu \\neq 10',
    questionText: 'A researcher wants to determine whether the average battery life of a phone is different from 10 hours.\nWhich pair of hypotheses is correct?',
    questionType: 'option',
    options: [
      { key: 'A', text: 'H₀: μ = 10, H₁: μ ≠ 10' },
      { key: 'B', text: 'H₀: μ ≠ 10, H₁: μ = 10' },
      { key: 'C', text: 'H₀: μ > 10, H₁: μ < 10' },
      { key: 'D', text: 'H₀: μ < 10, H₁: μ > 10' }
    ],
    correctAnswer: 'A',
    answerFormat: 'option',
    codeFragment: 'A',
    codeMode: 'custom',
    hint: 'Testing for "different from 10" means H₀: μ = 10 and H₁: μ ≠ 10 (Option A).',
    calculationExplanation: 'H₀: μ = 10, H₁: μ ≠ 10 correctly specifies a two-tailed difference test. Option A -> Code fragment = A.',
    pointsXP: 125,
    order: 2,
    nextPuzzleId: null,
  }
];

export const INTERMEDIATE_LEVEL_4_PUZZLES: StatisticalPuzzle[] = [
  {
    id: 'inter-l4-p1',
    levelId: 'inter-lvl-4',
    difficulty: 'INTERMEDIATE',
    levelNumber: 4,
    concept: 'Z-TEST STATISTIC CALCULATION',
    title: 'QUESTION 1 — CALCULATE THE Z-TEST STATISTIC',
    statisticalTopic: 'Z-Score Calculation for Sample Means',
    conceptDescription: 'Calculate z = (x̄ - μ) / (σ / √n) for μ = 50, n = 64, x̄ = 52, σ = 8.',
    formulaTex: 'z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}} = \\frac{52 - 50}{8 / \\sqrt{64}} = \\frac{2}{1} = 2.0',
    questionText: 'A manufacturer claims that the mean battery life of its batteries is 50 hours.\nA sample of 64 batteries has:\nSample mean = 52 hours\nPopulation standard deviation = 8 hours\nSignificance level = 5%\nCalculate the z-test statistic.',
    questionType: 'option',
    options: [
      { key: 'A', text: '1.5' },
      { key: 'B', text: '2.0' },
      { key: 'C', text: '2.5' },
      { key: 'D', text: '3.0' }
    ],
    correctAnswer: 'B',
    answerFormat: 'option',
    codeFragment: '2',
    codeMode: 'custom',
    hint: 'SE = 8 / √64 = 8 / 8 = 1. z = (52 - 50) / 1 = 2 (Option B). Code fragment = 2.',
    calculationExplanation: 'z = (52 - 50) / 1 = 2. Option B -> Code fragment = 2.',
    pointsXP: 125,
    order: 1,
    nextPuzzleId: null,
  }
];

// ============================================================================
// 3. ADVANCED MODE PUZZLES (FROM ESCAPE-ROOM-QUESTIONS-SET.docx)
// ============================================================================

export const ADVANCED_LEVEL_1_PUZZLES: StatisticalPuzzle[] = [
  {
    id: 'adv-l1-p1',
    levelId: 'adv-lvl-1',
    difficulty: 'ADVANCED',
    levelNumber: 1,
    concept: 'MEDIAN WITH UNKNOWN X',
    title: '🔐 Q1 — MEDIAN + UNKNOWN VALUES',
    statisticalTopic: 'Finding Unknown Entry from Given Median',
    conceptDescription: 'Given ordered dataset [12, 17, 21, x, 30, 35, 41, 48] with Median = 27, solve for x.',
    formulaTex: '\\text{Median} = \\frac{x + 30}{2} = 27 \\implies x + 30 = 54 \\implies x = 24',
    questionText: 'The following data is arranged in ascending order:\n12, 17, 21, x, 30, 35, 41, 48\nIf the median is 27, what is the value of x?',
    questionType: 'option',
    options: [
      { key: 'A', text: '24' },
      { key: 'B', text: '25' },
      { key: 'C', text: '26' },
      { key: 'D', text: '27' }
    ],
    correctAnswer: 'A',
    answerFormat: 'option',
    codeFragment: '24',
    codeMode: 'custom',
    hint: 'For 8 values, Median = (4th + 5th)/2 = (x + 30)/2 = 27 -> x = 24 (Option A). Code fragment = 24.',
    calculationExplanation: '(x + 30) / 2 = 27 => x + 30 = 54 => x = 24. Option A -> Code fragment = 24.',
    pointsXP: 150,
    order: 1,
    nextPuzzleId: 'adv-l1-p2',
  },
  {
    id: 'adv-l1-p2',
    levelId: 'adv-lvl-1',
    difficulty: 'ADVANCED',
    levelNumber: 1,
    concept: 'MEAN TRANSFORMATION',
    title: '🔥 Q2 — MEAN TRANSFORMATION',
    statisticalTopic: 'Effect of Linear Transformation on Mean',
    conceptDescription: 'Given initial mean of 18 for 6 numbers, find new mean after multiplying each by 3 and adding 5.',
    formulaTex: '\\bar{x}_{\\text{new}} = 3 \\bar{x}_{\\text{old}} + 5 = 3(18) + 5 = 54 + 5 = 59',
    questionText: 'The mean of 6 numbers is 18. If each number is multiplied by 3 and then 5 is added to each resulting value, what will be the new mean?',
    questionType: 'option',
    options: [
      { key: 'A', text: '54' },
      { key: 'B', text: '59' },
      { key: 'C', text: '60' },
      { key: 'D', text: '64' }
    ],
    correctAnswer: 'B',
    answerFormat: 'option',
    codeFragment: '59',
    codeMode: 'custom',
    hint: 'Linear transformation of mean: New Mean = 18 × 3 + 5 = 54 + 5 = 59 (Option B). Code fragment = 59.',
    calculationExplanation: 'New Mean = 18 * 3 + 5 = 59. Option B -> Code fragment = 59.',
    pointsXP: 150,
    order: 2,
    nextPuzzleId: null,
  }
];

export const ADVANCED_LEVEL_2_PUZZLES: StatisticalPuzzle[] = [
  {
    id: 'adv-l2-p1',
    levelId: 'adv-lvl-2',
    difficulty: 'ADVANCED',
    levelNumber: 2,
    concept: 'CONDITIONAL PROBABILITY',
    title: 'Q1 — CONDITIONAL PROBABILITY',
    statisticalTopic: 'P(Java|Python) Subgroup Selection',
    conceptDescription: 'Find P(Java|Python) in a class of 100 students (60 Python, 40 Java, 20 Both).',
    formulaTex: 'P(\\text{Java}|\\text{Python}) = \\frac{20}{60} = \\frac{1}{3} \\approx 33.33\\%',
    questionText: 'In a class:\n60 students study Python\n40 students study Java\n20 students study both\nTotal students = 100\nIf a student is selected from those who study Python, what is the probability that they also study Java?',
    questionType: 'option',
    options: [
      { key: 'A', text: '20%' },
      { key: 'B', text: '25%' },
      { key: 'C', text: '33.33%' },
      { key: 'D', text: '50%' }
    ],
    correctAnswer: 'C',
    answerFormat: 'option',
    codeFragment: 'C',
    codeMode: 'custom',
    hint: 'Python students = 60. Both Python & Java = 20. P(Java|Python) = 20 / 60 = 33.33% (Option C).',
    calculationExplanation: 'P(Java|Python) = 20 / 60 = 33.33%. Option C -> Code fragment = C.',
    pointsXP: 175,
    order: 1,
    nextPuzzleId: 'adv-l2-p2',
  },
  {
    id: 'adv-l2-p2',
    levelId: 'adv-lvl-2',
    difficulty: 'ADVANCED',
    levelNumber: 2,
    concept: 'BAYES THEOREM',
    title: 'Q2 — BAYES\' THEOREM',
    statisticalTopic: 'Bayes Theorem Posterior Defect Analysis',
    conceptDescription: 'Compute P(Machine B | Defective) given Machine A (60%, 2% defect) and Machine B (40%, 5% defect).',
    formulaTex: 'P(B|D) = \\frac{0.05 \\times 0.40}{(0.02 \\times 0.60) + (0.05 \\times 0.40)} = \\frac{0.020}{0.032} = 62.50\\%',
    questionText: 'A factory has two machines:\nMachine A produces 60% of the products and has a defect rate of 2%\nMachine B produces 40% of the products and has a defect rate of 5%\nIf a randomly selected product is defective, what is the probability that it was produced by Machine B?',
    questionType: 'option',
    options: [
      { key: 'A', text: '40.00%' },
      { key: 'B', text: '50.00%' },
      { key: 'C', text: '62.50%' },
      { key: 'D', text: '75.00%' }
    ],
    correctAnswer: 'C',
    answerFormat: 'option',
    codeFragment: '6250',
    codeMode: 'custom',
    hint: 'P(B|D) = (0.05 × 0.40) / [(0.02 × 0.60) + (0.05 × 0.40)] = 0.020 / 0.032 = 62.50% (Option C). Code fragment = 6250.',
    calculationExplanation: 'Bayes Theorem: P(B|Defective) = 0.020 / 0.032 = 62.50%. Option C -> Code fragment = 6250.',
    pointsXP: 175,
    order: 2,
    nextPuzzleId: null,
  }
];

export const ADVANCED_LEVEL_3_PUZZLES: StatisticalPuzzle[] = [
  {
    id: 'adv-l3-p1',
    levelId: 'adv-lvl-3',
    difficulty: 'ADVANCED',
    levelNumber: 3,
    concept: 'TYPE I ERROR',
    title: '🔥 Q1 — TYPE I ERROR',
    statisticalTopic: 'Classification of False Rejection Error',
    conceptDescription: 'Identify error type when researcher rejects H₀ even though H₀ is actually true.',
    formulaTex: '\\text{Reject } H_0 \\text{ when } H_0 \\text{ is True} \\implies \\text{Type I Error}',
    questionText: 'A researcher tests:\nH₀: A new teaching method has no effect.\nThe researcher rejects H₀ even though H₀ is actually true.\nWhat type of error has occurred?',
    questionType: 'option',
    options: [
      { key: 'Ao', text: 'Type I Error' },
      { key: 'B0', text: 'Type II Error' },
      { key: 'CO', text: 'Sampling Error' },
      { key: 'DQ', text: 'Measurement Error' }
    ],
    correctAnswer: 'Ao',
    answerFormat: 'option',
    codeFragment: 'Ao',
    codeMode: 'custom',
    hint: 'Rejecting a true null hypothesis is a Type I Error (Option Ao). Code fragment = Ao.',
    calculationExplanation: 'Rejecting a true null hypothesis is by definition a Type I Error. Option Ao -> Code fragment = Ao.',
    pointsXP: 200,
    order: 1,
    nextPuzzleId: 'adv-l3-p2',
  },
  {
    id: 'adv-l3-p2',
    levelId: 'adv-lvl-3',
    difficulty: 'ADVANCED',
    levelNumber: 3,
    concept: 'ADVANCED DECISION',
    title: 'Q2 — ADVANCED DECISION',
    statisticalTopic: 'Two-Tailed Z-Test Decision',
    conceptDescription: 'Compute z = (105 - 100) / 2 = 2.5 and evaluate against critical z = ±1.96 at α = 0.05.',
    formulaTex: 'z = \\frac{105 - 100}{2} = 2.5 > 1.96 \\implies \\text{Reject } H_0',
    questionText: 'A two-tailed hypothesis test gives:\nSample mean = 105\nHypothesized mean = 100\nStandard error = 2\nα = 0.05\nCritical z-values = ±1.96\nCalculate the z-statistic and determine the conclusion.',
    questionType: 'option',
    options: [
      { key: 'A', text: 'z = 1.5 → Fail to reject H₀' },
      { key: 'B', text: 'z = 2.5 → Reject H₀' },
      { key: 'C', text: 'z = −2.5 → Fail to reject H₀' },
      { key: 'D', text: 'z = 5 → Accept H₀' }
    ],
    correctAnswer: 'B',
    answerFormat: 'option',
    codeFragment: 'B',
    codeMode: 'custom',
    hint: 'z = (105 - 100) / 2 = 2.5. Since 2.5 > 1.96, Reject H₀ (Option B). Code fragment = B.',
    calculationExplanation: 'z = 5 / 2 = 2.5. Since |2.5| > 1.96, we Reject H₀. Option B -> Code fragment = B.',
    pointsXP: 200,
    order: 2,
    nextPuzzleId: null,
  }
];

export const ADVANCED_LEVEL_4_PUZZLES: StatisticalPuzzle[] = [
  {
    id: 'adv-l4-p1',
    levelId: 'adv-lvl-4',
    difficulty: 'ADVANCED',
    levelNumber: 4,
    concept: 'EXTREME HYPOTHESIS TRIAL',
    title: 'Q1 — EXTREME HYPOTHESIS TRIAL',
    statisticalTopic: 'Z-Test Decision at Significance α = 0.01',
    conceptDescription: 'Calculate z = (83 - 80) / (15 / √100) = 3 / 1.5 = 2.00. Compare with critical z = ±2.576 at α = 0.01.',
    formulaTex: 'z = \\frac{83 - 80}{15 / \\sqrt{100}} = \\frac{3}{1.5} = 2.00 < z_{0.01} = 2.576 \\implies \\text{Fail to reject } H_0',
    questionText: 'A company claims μ = 80. A sample of 100 has x̄ = 83 and σ = 15. At α = 0.01, what is the correct decision for a two-tailed test?',
    questionType: 'option',
    options: [
      { key: 'A', text: 'z = 1.50, fail to reject H₀' },
      { key: 'B', text: 'z = 2.00, fail to reject H₀' },
      { key: 'C', text: 'z = 2.00, reject H₀' },
      { key: 'D', text: 'z = 3.00, reject H₀' }
    ],
    correctAnswer: 'B',
    answerFormat: 'option',
    codeFragment: 'B',
    codeMode: 'custom',
    hint: 'SE = 15 / 10 = 1.5. z = (83 - 80) / 1.5 = 2.00. For α = 0.01 (z_crit = 2.576), 2.00 < 2.576 -> Fail to reject H₀ (Option B). Code fragment = B.',
    calculationExplanation: 'Calculated z = 2.00. At α = 0.01, critical value is ±2.576. Since 2.00 < 2.576, Fail to reject H₀. Option B -> Code fragment = B.',
    pointsXP: 225,
    order: 1,
    nextPuzzleId: null,
  }
];

// ============================================================================
// 4. EXPERT MODE PUZZLES (REUSES ADVANCED QUESTIONS AS REQUESTED)
// ============================================================================

export const EXPERT_LEVEL_1_PUZZLES: StatisticalPuzzle[] = ADVANCED_LEVEL_1_PUZZLES.map(p => ({
  ...p,
  id: p.id.replace('adv-', 'exp-'),
  levelId: 'exp-lvl-1',
  difficulty: 'EXPERT',
}));

export const EXPERT_LEVEL_2_PUZZLES: StatisticalPuzzle[] = ADVANCED_LEVEL_2_PUZZLES.map(p => ({
  ...p,
  id: p.id.replace('adv-', 'exp-'),
  levelId: 'exp-lvl-2',
  difficulty: 'EXPERT',
}));

export const EXPERT_LEVEL_3_PUZZLES: StatisticalPuzzle[] = ADVANCED_LEVEL_3_PUZZLES.map(p => ({
  ...p,
  id: p.id.replace('adv-', 'exp-'),
  levelId: 'exp-lvl-3',
  difficulty: 'EXPERT',
}));

export const EXPERT_LEVEL_4_PUZZLES: StatisticalPuzzle[] = ADVANCED_LEVEL_4_PUZZLES.map(p => ({
  ...p,
  id: p.id.replace('adv-', 'exp-'),
  levelId: 'exp-lvl-4',
  difficulty: 'EXPERT',
}));

// ============================================================================
// 5. MASTER QUESTION DATASET REGISTRY
// ============================================================================

export const ALL_PUZZLES: Record<string, StatisticalPuzzle[]> = {
  'rookie-lvl-1': ROOKIE_LEVEL_1_PUZZLES,
  'rookie-lvl-2': ROOKIE_LEVEL_2_PUZZLES,
  'rookie-lvl-3': ROOKIE_LEVEL_3_PUZZLES,
  'rookie-lvl-4': ROOKIE_LEVEL_4_PUZZLES,
  'inter-lvl-1': INTERMEDIATE_LEVEL_1_PUZZLES,
  'inter-lvl-2': INTERMEDIATE_LEVEL_2_PUZZLES,
  'inter-lvl-3': INTERMEDIATE_LEVEL_3_PUZZLES,
  'inter-lvl-4': INTERMEDIATE_LEVEL_4_PUZZLES,
  'adv-lvl-1': ADVANCED_LEVEL_1_PUZZLES,
  'adv-lvl-2': ADVANCED_LEVEL_2_PUZZLES,
  'adv-lvl-3': ADVANCED_LEVEL_3_PUZZLES,
  'adv-lvl-4': ADVANCED_LEVEL_4_PUZZLES,
  'exp-lvl-1': EXPERT_LEVEL_1_PUZZLES,
  'exp-lvl-2': EXPERT_LEVEL_2_PUZZLES,
  'exp-lvl-3': EXPERT_LEVEL_3_PUZZLES,
  'exp-lvl-4': EXPERT_LEVEL_4_PUZZLES,
};

export function getPuzzlesForLevel(levelId: string): StatisticalPuzzle[] {
  if (ALL_PUZZLES[levelId]) {
    return ALL_PUZZLES[levelId];
  }

  // Controlled fallback message if question data is unavailable
  return [
    {
      id: 'unavailable-puzzle',
      levelId: levelId,
      difficulty: 'ROOKIE',
      levelNumber: 1,
      concept: 'DATA UNAVAILABLE',
      title: 'QUESTION DATA UNAVAILABLE',
      statisticalTopic: 'Question Data Unavailable',
      conceptDescription: 'No question data exists in the authoritative source for this level.',
      formulaTex: 'N/A',
      questionText: 'QUESTION DATA UNAVAILABLE',
      questionType: 'text',
      correctAnswer: 'N/A',
      answerFormat: 'text',
      codeFragment: 'N/A',
      codeMode: 'custom',
      hint: 'Question data unavailable.',
      calculationExplanation: 'Question data is not available in the authoritative source file.',
      pointsXP: 0,
      order: 1,
      nextPuzzleId: null,
    }
  ];
}
