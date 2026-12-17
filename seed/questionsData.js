'use strict';

const { getDb } = require('../db/database');

function mat(rows) {
  const cols = rows[0].length;
  const cells = rows.flat().map((val) => `<span>${val}</span>`).join('');
  return `<span class="matrix-inline cols-${cols}">${cells}</span>`;
}

function m(text) {
  return `<span class="math-inline">${text}</span>`;
}

const QUESTIONS_SEED = [
  // ================= LEVEL 1: VECTORS & VECTOR SPACES =================
  {
    questionId: 'L1-Q01',
    level: 1,
    mode: 'level',
    order: 1,
    topic: 'SCALARS & VECTORS',
    question: `Let vector ${m('u = [3, −2, 6]')} and scalar ${m('k = −4')}. What is the scaled vector ${m('ku')}?`,
    options: ['[−12, −8, −24]', '[−12, 8, −24]', '[12, −8, 24]', '[−1, −6, 2]'],
    correctAnswer: 1,
    explanation:
      'Multiplying a vector by scalar k = −4 scales each component individually: (−4)(3) = −12, (−4)(−2) = 8, and (−4)(6) = −24.',
    xpPoints: 100
  },
  {
    questionId: 'L1-Q02',
    level: 1,
    mode: 'level',
    order: 2,
    topic: 'SCALARS & VECTORS',
    question: `A Hawkins tracking beacon emits signal vector ${m('v = [3, −4, 12]')}. What is its Euclidean magnitude ${m('||v||')}?`,
    options: ['11', '13', '19', '169'],
    correctAnswer: 1,
    explanation:
      'The Euclidean norm is ||v|| = √(3² + (−4)² + 12²) = √(9 + 16 + 144) = √169 = 13.',
    xpPoints: 100
  },
  {
    questionId: 'L1-Q03',
    level: 1,
    mode: 'level',
    order: 3,
    topic: 'VECTOR ADDITION & SUBTRACTION',
    question: `Given ${m('a = [5, −3, 2]')} and ${m('b = [−2, 7, 4]')}, compute the difference ${m('a − b')}.`,
    options: ['[3, 4, 6]', '[7, 4, −2]', '[7, −10, −2]', '[−7, 10, 2]'],
    correctAnswer: 2,
    explanation:
      'Subtract component-wise: [5 − (−2), −3 − 7, 2 − 4] = [7, −10, −2].',
    xpPoints: 100
  },
  {
    questionId: 'L1-Q04',
    level: 1,
    mode: 'level',
    order: 4,
    topic: 'VECTOR ADDITION & SUBTRACTION',
    question: `If ${m('p = [2, 1, −5]')} and ${m('q = [−1, 4, 3]')}, calculate ${m('2p + 3q')}.`,
    options: ['[1, 14, −1]', '[1, 10, −19]', '[7, 14, 1]', '[3, 5, −2]'],
    correctAnswer: 0,
    explanation:
      'First scale: 2p = [4, 2, −10] and 3q = [−3, 12, 9]. Adding component-wise gives [4 − 3, 2 + 12, −10 + 9] = [1, 14, −1].',
    xpPoints: 100
  },
  {
    questionId: 'L1-Q05',
    level: 1,
    mode: 'level',
    order: 5,
    topic: 'LINEAR COMBINATIONS',
    question: `Express ${m('w = [7, −1]')} as ${m('c₁v₁ + c₂v₂')} where ${m('v₁ = [2, 1]')} and ${m('v₂ = [1, −1]')}. What are ${m('(c₁, c₂)')}?`,
    options: ['c₁ = 3, c₂ = 1', 'c₁ = 2, c₂ = 3', 'c₁ = 4, c₂ = −1', 'c₁ = −2, c₂ = 3'],
    correctAnswer: 1,
    explanation:
      'Solving 2c₁ + c₂ = 7 and c₁ − c₂ = −1 by adding the equations gives 3c₁ = 6 ⇒ c₁ = 2, and substituting back yields c₂ = 3.',
    xpPoints: 100
  },
  {
    questionId: 'L1-Q06',
    level: 1,
    mode: 'level',
    order: 6,
    topic: 'LINEAR COMBINATIONS',
    question: `Which vector does NOT lie in ${m('Span({ [1, 2, 0], [0, 1, 3] })')}?`,
    options: ['[2, 7, 9]', '[1, 0, −6]', '[1, 5, 3]', '[3, 7, 3]'],
    correctAnswer: 2,
    explanation:
      'Any combination a[1, 2, 0] + b[0, 1, 3] equals [a, 2a + b, 3b]. For [1, 5, 3], a = 1 and 3b = 3 ⇒ b = 1, which forces the second entry to be 2(1) + 1 = 3 ≠ 5.',
    xpPoints: 100
  },
  {
    questionId: 'L1-Q07',
    level: 1,
    mode: 'level',
    order: 7,
    topic: 'LINEAR INDEPENDENCE',
    question: `For what value of ${m('k')} are ${m('u = [2, 6]')} and ${m('v = [5, k]')} linearly dependent?`,
    options: ['k = 10', 'k = 12', 'k = 15', 'k = −15'],
    correctAnswer: 2,
    explanation:
      'Two vectors in ℝ² are linearly dependent when one is a scalar multiple of the other, meaning 2k − 6(5) = 0 ⇒ 2k = 30 ⇒ k = 15.',
    xpPoints: 100
  },
  {
    questionId: 'L1-Q08',
    level: 1,
    mode: 'level',
    order: 8,
    topic: 'LINEAR INDEPENDENCE',
    question: `Which set of vectors in ${m('ℝ³')} is guaranteed to be linearly dependent?`,
    options: [
      '{ [1, 0, 0], [0, 1, 0], [0, 0, 1] }',
      '{ [1, 1, 0], [0, 1, 1], [1, 0, 1] }',
      '{ [1, 0, 2], [0, 3, 1], [2, 1, 0], [4, −1, 5] }',
      '{ [2, 0, 0], [0, −3, 0] }'
    ],
    correctAnswer: 2,
    explanation:
      'Because dim(ℝ³) = 3, any collection containing more than 3 vectors in ℝ³ (here 4 vectors) must be linearly dependent.',
    xpPoints: 100
  },
  {
    questionId: 'L1-Q09',
    level: 1,
    mode: 'level',
    order: 9,
    topic: 'BASIS & DIMENSION',
    question: `What is the dimension of the subspace ${m('W = { [x, y, z, w] ∈ ℝ⁴ | x + y − z = 0, w = 2x }')}?`,
    options: ['1', '2', '3', '4'],
    correctAnswer: 1,
    explanation:
      'There are 4 variables constrained by 2 independent linear equations (z = x + y and w = 2x), leaving 2 free parameters (x and y), so dim(W) = 2.',
    xpPoints: 100
  },
  {
    questionId: 'L1-Q10',
    level: 1,
    mode: 'level',
    order: 10,
    topic: 'BASIS & DIMENSION',
    question: `Which set forms a valid basis for ${m('ℝ²')}?`,
    options: [
      '{ [1, 2], [2, 4] }',
      '{ [1, 0], [0, 1], [1, 1] }',
      '{ [2, 1], [1, 3] }',
      '{ [0, 0], [1, 5] }'
    ],
    correctAnswer: 2,
    explanation:
      'A basis for ℝ² needs exactly 2 linearly independent vectors. For {[2, 1], [1, 3]}, 2(3) − 1(1) = 5 ≠ 0, so they are independent and span ℝ².',
    xpPoints: 100
  },

  // ================= LEVEL 2: MATRICES & DETERMINANTS =================
  {
    questionId: 'L2-Q01',
    level: 2,
    mode: 'level',
    order: 1,
    topic: 'MATRIX OPERATIONS',
    question: `Let ${m('A =')}${mat([[3, -1], [4, 2]])} and ${m('B =')}${mat([[1, 5], [-2, 6]])}. Compute ${m('2A − B')}.`,
    options: [
      '[[5, −7], [10, −2]]',
      '[[5, 3], [6, 10]]',
      '[[7, −7], [10, 14]]',
      '[[2, −6], [6, −4]]'
    ],
    correctAnswer: 0,
    explanation:
      'First compute 2A = [[6, −2], [8, 4]]. Subtracting B entry-wise gives [[6−1, −2−5], [8−(−2), 4−6]] = [[5, −7], [10, −2]].',
    xpPoints: 100
  },
  {
    questionId: 'L2-Q02',
    level: 2,
    mode: 'level',
    order: 2,
    topic: 'MATRIX OPERATIONS',
    question: `If ${m('A')} is a ${m('3 × 2')} matrix and ${m('B')} is a ${m('2 × 4')} matrix, what are the dimensions of ${m('(AB)ᵀ')}?`,
    options: ['3 × 4', '4 × 3', '2 × 2', 'Undefined'],
    correctAnswer: 1,
    explanation:
      'The product AB has size 3 × 4. Taking the transpose swaps rows and columns, giving a 4 × 3 matrix.',
    xpPoints: 100
  },
  {
    questionId: 'L2-Q03',
    level: 2,
    mode: 'level',
    order: 3,
    topic: 'MATRIX MULTIPLICATION',
    question: `Compute the product ${m('AB')} for ${m('A =')}${mat([[2, 3], [-1, 4]])} and ${m('B =')}${mat([[5, -2], [1, 6]])}.`,
    options: [
      '[[10, −6], [−1, 24]]',
      '[[13, 14], [−1, 26]]',
      '[[13, −1], [14, 26]]',
      '[[7, 1], [0, 10]]'
    ],
    correctAnswer: 1,
    explanation:
      'Row 1 of A dot columns of B: [2(5)+3(1), 2(−2)+3(6)] = [13, 14]. Row 2: [−1(5)+4(1), −1(−2)+4(6)] = [−1, 26].',
    xpPoints: 100
  },
  {
    questionId: 'L2-Q04',
    level: 2,
    mode: 'level',
    order: 4,
    topic: 'MATRIX MULTIPLICATION',
    question: `What is the ${m('(2, 1)')} entry of ${m('M²')} if ${m('M =')}${mat([[1, 2], [3, -1]])}?`,
    options: ['0', '3', '7', '−1'],
    correctAnswer: 0,
    explanation:
      'The (2, 1) entry of M² is the dot product of row 2 of M and column 1 of M: (3)(1) + (−1)(3) = 3 − 3 = 0.',
    xpPoints: 100
  },
  {
    questionId: 'L2-Q05',
    level: 2,
    mode: 'level',
    order: 5,
    topic: 'DETERMINANTS',
    question: `Calculate the determinant of ${m('A =')}${mat([[6, -3], [4, 5]])}.`,
    options: ['18', '30', '42', '−42'],
    correctAnswer: 2,
    explanation:
      'For a 2 × 2 matrix, det(A) = ad − bc = (6)(5) − (−3)(4) = 30 + 12 = 42.',
    xpPoints: 100
  },
  {
    questionId: 'L2-Q06',
    level: 2,
    mode: 'level',
    order: 6,
    topic: 'DETERMINANTS',
    question: `Compute ${m('det(C)')} where ${m('C =')}${mat([[2, 0, 1], [1, 3, -2], [0, 4, 1]])}.`,
    options: ['14', '22', '26', '18'],
    correctAnswer: 2,
    explanation:
      'Expanding along row 1: 2((3)(1) − (−2)(4)) − 0 + 1((1)(4) − (3)(0)) = 2(11) + 4 = 26.',
    xpPoints: 100
  },
  {
    questionId: 'L2-Q07',
    level: 2,
    mode: 'level',
    order: 7,
    topic: 'MATRIX INVERSE',
    question: `Find the inverse ${m('A⁻¹')} of ${m('A =')}${mat([[5, 2], [7, 3]])}.`,
    options: [
      '[[3, −2], [−7, 5]]',
      '[[3, 2], [7, 5]]',
      '[[−5, 2], [7, −3]]',
      '[[5, −7], [−2, 3]]'
    ],
    correctAnswer: 0,
    explanation:
      'Since det(A) = (5)(3) − (2)(7) = 1, the inverse is (1/1)[[3, −2], [−7, 5]] = [[3, −2], [−7, 5]].',
    xpPoints: 100
  },
  {
    questionId: 'L2-Q08',
    level: 2,
    mode: 'level',
    order: 8,
    topic: 'MATRIX INVERSE',
    question: `For what value of ${m('x')} does ${m('M =')}${mat([['x', 6], [4, 8]])} fail to have an inverse?`,
    options: ['x = 2', 'x = 3', 'x = 4', 'x = 12'],
    correctAnswer: 1,
    explanation:
      'A square matrix is non-invertible (singular) when its determinant equals 0. Solving 8x − 24 = 0 gives x = 3.',
    xpPoints: 100
  },
  {
    questionId: 'L2-Q09',
    level: 2,
    mode: 'level',
    order: 9,
    topic: 'MATRIX PROPERTIES',
    question: `Let ${m('A')} be a ${m('3 × 3')} matrix with ${m('det(A) = 5')}. What is ${m('det(2A)')}?`,
    options: ['10', '15', '40', '125'],
    correctAnswer: 2,
    explanation:
      'For an n × n matrix, det(kA) = kⁿ det(A). With n = 3 and k = 2, det(2A) = 2³ · 5 = 8 · 5 = 40.',
    xpPoints: 100
  },
  {
    questionId: 'L2-Q10',
    level: 2,
    mode: 'level',
    order: 10,
    topic: 'MATRIX PROPERTIES',
    question: `Which identity is ALWAYS true for invertible matrices ${m('A')} and ${m('B')} of the same size?`,
    options: [
      '(AB)⁻¹ = A⁻¹ B⁻¹',
      '(AB)⁻¹ = B⁻¹ A⁻¹',
      '(A + B)⁻¹ = A⁻¹ + B⁻¹',
      'det(A + B) = det(A) + det(B)'
    ],
    correctAnswer: 1,
    explanation:
      'Inverting a product reverses the order: (AB)(B⁻¹A⁻¹) = A(BB⁻¹)A⁻¹ = I, so (AB)⁻¹ = B⁻¹A⁻¹.',
    xpPoints: 100
  },

  // ================= LEVEL 3: EIGENVALUES & EIGENVECTORS =================
  {
    questionId: 'L3-Q01',
    level: 3,
    mode: 'level',
    order: 1,
    topic: 'CHARACTERISTIC EQUATIONS',
    question: `What is the characteristic polynomial ${m('det(A − λI)')} of ${m('A =')}${mat([[4, 1], [2, 3]])}?`,
    options: ['λ² − 7λ + 10', 'λ² + 7λ + 10', 'λ² − 7λ + 14', 'λ² − 5λ + 10'],
    correctAnswer: 0,
    explanation:
      'det([[4 − λ, 1], [2, 3 − λ]]) = (4 − λ)(3 − λ) − 2 = λ² − 7λ + 12 − 2 = λ² − 7λ + 10.',
    xpPoints: 100
  },
  {
    questionId: 'L3-Q02',
    level: 3,
    mode: 'level',
    order: 2,
    topic: 'EIGENVALUES',
    question: `Find the eigenvalues of ${m('A =')}${mat([[5, 2], [2, 2]])}.`,
    options: ['λ = 5, 2', 'λ = 6, 1', 'λ = 4, 3', 'λ = −6, 1'],
    correctAnswer: 1,
    explanation:
      'The characteristic equation is λ² − 7λ + 6 = (λ − 6)(λ − 1) = 0, giving eigenvalues λ = 6 and λ = 1.',
    xpPoints: 100
  },
  {
    questionId: 'L3-Q03',
    level: 3,
    mode: 'level',
    order: 3,
    topic: 'EIGENVALUES',
    question: `A ${m('2 × 2')} matrix has trace ${m('9')} and determinant ${m('14')}. What are its eigenvalues?`,
    options: ['7 and 2', '14 and −5', '6 and 3', '9 and 14'],
    correctAnswer: 0,
    explanation:
      'For a 2 × 2 matrix, λ₁ + λ₂ = tr(A) = 9 and λ₁λ₂ = det(A) = 14. The numbers summing to 9 with product 14 are 7 and 2.',
    xpPoints: 100
  },
  {
    questionId: 'L3-Q04',
    level: 3,
    mode: 'level',
    order: 4,
    topic: 'EIGENVALUES',
    question: `What are the eigenvalues of the upper triangular matrix ${m('T =')}${mat([[-3, 7, 4], [0, 5, -2], [0, 0, 2]])}?`,
    options: ['7, −2, 4', '−3, 5, 2', '3, −5, −2', '0, 5, 2'],
    correctAnswer: 1,
    explanation:
      'For any triangular matrix, det(T − λI) = (−3 − λ)(5 − λ)(2 − λ), so the eigenvalues are simply the diagonal entries: −3, 5, 2.',
    xpPoints: 100
  },
  {
    questionId: 'L3-Q05',
    level: 3,
    mode: 'level',
    order: 5,
    topic: 'EIGENVECTORS',
    question: `For ${m('A =')}${mat([[3, 1], [0, 2]])}, which vector is an eigenvector corresponding to ${m('λ = 3')}?`,
    options: ['[0, 1]', '[1, 1]', '[1, 0]', '[1, −1]'],
    correctAnswer: 2,
    explanation:
      'Solving (A − 3I)v = 0 gives [[0, 1], [0, −1]][x, y]ᵀ = 0 ⇒ y = 0 with x free, so [1, 0] is an eigenvector for λ = 3.',
    xpPoints: 100
  },
  {
    questionId: 'L3-Q06',
    level: 3,
    mode: 'level',
    order: 6,
    topic: 'EIGENVECTORS',
    question: `Given ${m('A =')}${mat([[1, 4], [2, 3]])} and eigenvector ${m('v = [1, 1]')}, what eigenvalue ${m('λ')} satisfies ${m('Av = λv')}?`,
    options: ['λ = 3', 'λ = 4', 'λ = 5', 'λ = −1'],
    correctAnswer: 2,
    explanation:
      'Computing Av = [1(1) + 4(1), 2(1) + 3(1)]ᵀ = [5, 5]ᵀ = 5[1, 1]ᵀ reveals λ = 5.',
    xpPoints: 100
  },
  {
    questionId: 'L3-Q07',
    level: 3,
    mode: 'level',
    order: 7,
    topic: 'EIGENSPACES',
    question: `Let ${m('A =')}${mat([[2, 1], [2, 3]])}. Which vector spans the eigenspace ${m('E₄')} for ${m('λ = 4')}?`,
    options: ['[2, 1]', '[1, 2]', '[1, −2]', '[−1, 1]'],
    correctAnswer: 1,
    explanation:
      'E₄ = ker(A − 4I) solves −2x + y = 0, so y = 2x. Thus E₄ = Span({ [1, 2] }).',
    xpPoints: 100
  },
  {
    questionId: 'L3-Q08',
    level: 3,
    mode: 'level',
    order: 8,
    topic: 'EIGENSPACES',
    question: `What is the dimension of the eigenspace ${m('E₅')} (geometric multiplicity) for ${m('A =')}${mat([[5, 1], [0, 5]])}?`,
    options: ['0', '1', '2', '5'],
    correctAnswer: 1,
    explanation:
      'A − 5I = [[0, 1], [0, 0]] has rank 1, so dim(E₅) = nullity(A − 5I) = 2 − 1 = 1.',
    xpPoints: 100
  },
  {
    questionId: 'L3-Q09',
    level: 3,
    mode: 'level',
    order: 9,
    topic: 'DIAGONALIZATION',
    question: `When is an ${m('n × n')} matrix ${m('A')} diagonalizable as ${m('A = P D P⁻¹')}?`,
    options: [
      'Only when det(A) ≠ 0',
      'When A has n linearly independent eigenvectors',
      'Whenever all entries of A are positive',
      'Only when A is upper triangular'
    ],
    correctAnswer: 1,
    explanation:
      'P is formed by using eigenvectors as columns; P is invertible if and only if A possesses n linearly independent eigenvectors.',
    xpPoints: 100
  },
  {
    questionId: 'L3-Q10',
    level: 3,
    mode: 'level',
    order: 10,
    topic: 'DIAGONALIZATION',
    question: `If ${m('A = P D P⁻¹')} with ${m('D =')}${mat([[2, 0], [0, -1]])}, what is ${m('D⁴')} in ${m('A⁴ = P D⁴ P⁻¹')}?`,
    options: [
      '[[8, 0], [0, −4]]',
      '[[16, 0], [0, −1]]',
      '[[16, 0], [0, 1]]',
      '[[4, 0], [0, 1]]'
    ],
    correctAnswer: 2,
    explanation:
      'Raising a diagonal matrix to power 4 raises each diagonal entry to power 4: 2⁴ = 16 and (−1)⁴ = 1.',
    xpPoints: 100
  },

  // ================= LEVEL 4: SINGULAR VALUE DECOMPOSITION =================
  {
    questionId: 'L4-Q01',
    level: 4,
    mode: 'level',
    order: 1,
    topic: 'SVD DEFINITION',
    question: `In Singular Value Decomposition ${m('A = U Σ Vᵀ')} of a real ${m('m × n')} matrix ${m('A')}, what does SVD guarantee?`,
    options: [
      'A must be square and symmetric',
      'Any real m × n matrix factors into orthogonal U, diagonal Σ, and orthogonal Vᵀ',
      'All entries of Σ are strictly negative',
      'U and V must have identical dimensions even when m ≠ n'
    ],
    correctAnswer: 1,
    explanation:
      'Unlike eigendecomposition, SVD exists for every real m × n matrix, decomposing it into orthogonal U, non-negative diagonal Σ, and orthogonal Vᵀ.',
    xpPoints: 100
  },
  {
    questionId: 'L4-Q02',
    level: 4,
    mode: 'level',
    order: 2,
    topic: 'U, SIGMA & V MATRICES',
    question: `Suppose ${m('A')} is a ${m('5 × 3')} matrix. In full SVD ${m('A = U Σ Vᵀ')}, what are the dimensions of ${m('U')}, ${m('Σ')}, and ${m('Vᵀ')}?`,
    options: [
      'U: 5×5, Σ: 5×3, Vᵀ: 3×3',
      'U: 3×3, Σ: 3×5, Vᵀ: 5×5',
      'U: 5×3, Σ: 5×3, Vᵀ: 5×3',
      'U: 5×5, Σ: 3×3, Vᵀ: 5×3'
    ],
    correctAnswer: 0,
    explanation:
      'For an m × n (5 × 3) matrix A, U is m × m (5 × 5), Σ shares A’s shape (5 × 3), and Vᵀ is n × n (3 × 3).',
    xpPoints: 100
  },
  {
    questionId: 'L4-Q03',
    level: 4,
    mode: 'level',
    order: 3,
    topic: 'U, SIGMA & V MATRICES',
    question: `Which property holds for the singular vector matrices ${m('U')} and ${m('V')} in real SVD?`,
    options: [
      'UᵀU = I and VᵀV = I',
      'U + V = I',
      'U² = 0 and V² = 0',
      'det(U) = 0'
    ],
    correctAnswer: 0,
    explanation:
      'Both U and V are orthogonal matrices whose columns are orthonormal unit vectors, meaning Uᵀ = U⁻¹ and Vᵀ = V⁻¹.',
    xpPoints: 100
  },
  {
    questionId: 'L4-Q04',
    level: 4,
    mode: 'level',
    order: 4,
    topic: 'SINGULAR VALUES',
    question: `What are the singular values of ${m('A =')}${mat([[3, 0], [0, -7]])} in standard descending order?`,
    options: ['3 and −7', '7 and 3', '49 and 9', '√7 and √3'],
    correctAnswer: 1,
    explanation:
      'Singular values are non-negative square roots of eigenvalues of AᵀA ordered σ₁ ≥ σ₂ ≥ 0. Here AᵀA = diag(9, 49), so σ₁ = 7 and σ₂ = 3.',
    xpPoints: 100
  },
  {
    questionId: 'L4-Q05',
    level: 4,
    mode: 'level',
    order: 5,
    topic: 'SINGULAR VALUES',
    question: `Let ${m('A =')}${mat([[3, 0], [4, 0]])}. Compute its nonzero singular value ${m('σ₁')}.`,
    options: ['3', '4', '5', '25'],
    correctAnswer: 2,
    explanation:
      'Compute AᵀA = [[25, 0], [0, 0]], whose eigenvalues are 25 and 0. Therefore σ₁ = √25 = 5.',
    xpPoints: 100
  },
  {
    questionId: 'L4-Q06',
    level: 4,
    mode: 'level',
    order: 6,
    topic: 'SINGULAR VALUES',
    question: `If a ${m('4 × 4')} matrix ${m('A')} has singular values ${m('σ₁ = 9, σ₂ = 4, σ₃ = 0, σ₄ = 0')}, what is ${m('rank(A)')}?`,
    options: ['1', '2', '3', '4'],
    correctAnswer: 1,
    explanation:
      'The rank of any matrix equals the number of its strictly positive singular values. Two values (9 and 4) are positive, so rank(A) = 2.',
    xpPoints: 100
  },
  {
    questionId: 'L4-Q07',
    level: 4,
    mode: 'level',
    order: 7,
    topic: 'MATRIX DECOMPOSITION',
    question: `How is a rank-${m('r')} matrix ${m('A = U Σ Vᵀ')} expressed as a sum of rank-1 outer products?`,
    options: [
      'A = Σᵢ₌₁ʳ σᵢ uᵢ vᵢᵀ',
      'A = Σᵢ₌₁ʳ σᵢ² (uᵢ + vᵢ)',
      'A = Σᵢ₌₁ʳ (uᵢᵀ vᵢ) / σᵢ',
      'A = σ₁ u₁ + σ₂ v₂'
    ],
    correctAnswer: 0,
    explanation:
      'Expanding UΣVᵀ writes A as the weighted sum of rank-1 layers σᵢ uᵢ vᵢᵀ ordered from strongest to weakest singular value.',
    xpPoints: 100
  },
  {
    questionId: 'L4-Q08',
    level: 4,
    mode: 'level',
    order: 8,
    topic: 'MATRIX DECOMPOSITION',
    question: `A rank-1 reconstruction has ${m('σ₁ = 10')}, ${m('u₁ = [0.6, 0.8]ᵀ')}, and ${m('v₁ = [1, 0]ᵀ')}. Compute ${m('A₁ = σ₁ u₁ v₁ᵀ')}.`,
    options: [
      '[[6, 8], [0, 0]]',
      '[[6, 0], [8, 0]]',
      '[[0.6, 0], [0.8, 0]]',
      '[[10, 0], [10, 0]]'
    ],
    correctAnswer: 1,
    explanation:
      'Multiplying 10 · [0.6, 0.8]ᵀ · [1, 0] gives row 1 = [6, 0] and row 2 = [8, 0], i.e. [[6, 0], [8, 0]].',
    xpPoints: 100
  },
  {
    questionId: 'L4-Q09',
    level: 4,
    mode: 'level',
    order: 9,
    topic: 'IMAGE COMPRESSION',
    question: `A ${m('100 × 100')} grayscale image (${m('10,000')} pixels) is compressed with rank-${m('k = 10')} SVD. How many numbers must be stored?`,
    options: ['1,000 numbers', '2,010 numbers', '5,000 numbers', '10,000 numbers'],
    correctAnswer: 1,
    explanation:
      'Each of the k = 10 rank-1 terms stores uᵢ (100), vᵢ (100), and σᵢ (1), totaling 10 × (100 + 100 + 1) = 2,010 stored values (~80% reduction).',
    xpPoints: 100
  },
  {
    questionId: 'L4-Q10',
    level: 4,
    mode: 'level',
    order: 10,
    topic: 'IMAGE COMPRESSION',
    question: `Why does keeping the top ${m('k')} singular values ${m('σ₁ ≥ … ≥ σₖ')} yield the best rank-${m('k')} compressed image?`,
    options: [
      'Largest singular values capture the highest structural energy in Frobenius norm',
      'Smaller singular values store colors while larger ones store brightness',
      'Dropping small singular values turns the image into an identity matrix',
      'Top singular values always equal the corner pixel intensities'
    ],
    correctAnswer: 0,
    explanation:
      'By the Eckart–Young–Mirsky theorem, retaining the k largest singular values minimizes ||A − Aₖ||_F by preserving the dominant visual energy.',
    xpPoints: 100
  },

  // ================= SPECIAL MISSIONS (5 MIXED QUESTIONS EACH) =================
  {
    questionId: 'SM1-Q01',
    level: 1,
    mode: 'special',
    order: 1,
    topic: 'SPECIAL // DOT PRODUCT',
    question: `Compute the dot product ${m('u · v')} for ${m('u = [2, −3, 4]')} and ${m('v = [5, 2, −1]')}.`,
    options: ['0 (orthogonal)', '12', '−8', '20'],
    correctAnswer: 0,
    explanation:
      'u · v = 2(5) + (−3)(2) + 4(−1) = 10 − 6 − 4 = 0, so the vectors are orthogonal.',
    xpPoints: 100
  },
  {
    questionId: 'SM1-Q02',
    level: 1,
    mode: 'special',
    order: 2,
    topic: 'SPECIAL // VECTOR NORM',
    question: `If ${m('a = [1, −2, 3]')} and ${m('b = [4, 1, −2]')}, compute ${m('||2a − b||²')}.`,
    options: ['65', '93', '81', '104'],
    correctAnswer: 1,
    explanation:
      '2a − b = [2−4, −4−1, 6−(−2)] = [−2, −5, 8]. Its squared norm is (−2)² + (−5)² + 8² = 4 + 25 + 64 = 93.',
    xpPoints: 100
  },
  {
    questionId: 'SM1-Q03',
    level: 1,
    mode: 'special',
    order: 3,
    topic: 'SPECIAL // LINEAR COMBINATIONS',
    question: `For what value of ${m('c')} can ${m('w = [4, c]')} be written as a linear combination of ${m('[1, 2]')} and ${m('[−2, −4]')}?`,
    options: ['c = 2', 'c = 4', 'c = 8', 'c = −8'],
    correctAnswer: 2,
    explanation:
      'Because [−2, −4] = −2[1, 2], their span is the line y = 2x. When x = 4, we must have c = 2(4) = 8.',
    xpPoints: 100
  },
  {
    questionId: 'SM1-Q04',
    level: 1,
    mode: 'special',
    order: 4,
    topic: 'SPECIAL // LINEAR INDEPENDENCE',
    question: `Are the vectors ${m('[1, 2, 1]')}, ${m('[2, 4, 2]')}, and ${m('[0, 1, 3]')} linearly independent?`,
    options: [
      'Yes — none of them is the zero vector',
      'No — the second vector equals 2 times the first',
      'Yes — they form a basis of ℝ³',
      'No — because three vectors cannot be independent in ℝ³'
    ],
    correctAnswer: 1,
    explanation:
      'Since [2, 4, 2] = 2[1, 2, 1], there is a nontrivial linear relation 2v₁ − v₂ + 0v₃ = 0, so the set is linearly dependent.',
    xpPoints: 100
  },
  {
    questionId: 'SM1-Q05',
    level: 1,
    mode: 'special',
    order: 5,
    topic: 'SPECIAL // DIMENSION',
    question: `What is the dimension of ${m('Span({ [1, 0, 2], [0, 1, −1], [2, 1, 3] })')} in ${m('ℝ³')}?`,
    options: ['1', '2', '3', '4'],
    correctAnswer: 1,
    explanation:
      'Notice [2, 1, 3] = 2[1, 0, 2] + [0, 1, −1], while the first two vectors are independent. Thus the span has dimension 2.',
    xpPoints: 100
  },
  {
    questionId: 'SM2-Q01',
    level: 2,
    mode: 'special',
    order: 1,
    topic: 'SPECIAL // DETERMINANT PRODUCT',
    question: `Let ${m('A =')}${mat([[1, 2], [3, 4]])} and ${m('B =')}${mat([[2, 0], [-1, 5]])}. Compute ${m('det(AB)')}.`,
    options: ['−20', '20', '−12', '8'],
    correctAnswer: 0,
    explanation:
      'Using det(AB) = det(A)det(B): det(A) = 4 − 6 = −2 and det(B) = 10, so det(AB) = (−2)(10) = −20.',
    xpPoints: 100
  },
  {
    questionId: 'SM2-Q02',
    level: 2,
    mode: 'special',
    order: 2,
    topic: 'SPECIAL // MATRIX OPERATIONS',
    question: `If ${m('A =')}${mat([[2, -1], [5, 3]])}, what is the trace of ${m('Aᵀ + 2I')}?`,
    options: ['5', '7', '9', '11'],
    correctAnswer: 2,
    explanation:
      'tr(Aᵀ) = tr(A) = 2 + 3 = 5. Adding 2I adds 2 to each of the two diagonal entries, yielding 5 + 4 = 9.',
    xpPoints: 100
  },
  {
    questionId: 'SM2-Q03',
    level: 2,
    mode: 'special',
    order: 3,
    topic: 'SPECIAL // MATRIX INVERSE',
    question: `Compute the ${m('(1, 2)')} entry of ${m('A⁻¹')} for ${m('A =')}${mat([[4, 3], [2, 2]])}.`,
    options: ['−1.5', '1.5', '−3', '2'],
    correctAnswer: 0,
    explanation:
      'det(A) = 8 − 6 = 2, and A⁻¹ = (1/2)[[2, −3], [−2, 4]]. Thus the (1, 2) entry is −3/2 = −1.5.',
    xpPoints: 100
  },
  {
    questionId: 'SM2-Q04',
    level: 2,
    mode: 'special',
    order: 4,
    topic: 'SPECIAL // ORTHOGONAL MATRICES',
    question: `For an orthogonal ${m('3 × 3')} matrix ${m('Q')} (${m('QᵀQ = I')}), what are the only possible values of ${m('det(Q)')}?`,
    options: ['0 or 1', '1 or −1', '3 or −3', 'Any real number'],
    correctAnswer: 1,
    explanation:
      'Taking determinants of QᵀQ = I gives det(Q)² = 1, so det(Q) = ±1.',
    xpPoints: 100
  },
  {
    questionId: 'SM2-Q05',
    level: 2,
    mode: 'special',
    order: 5,
    topic: 'SPECIAL // MATRIX PROPERTIES',
    question: `If ${m('A')} is an invertible ${m('4 × 4')} matrix with ${m('det(A) = 3')}, what is ${m('det(A⁻¹ Aᵀ)')}?`,
    options: ['1/3', '1', '3', '9'],
    correctAnswer: 1,
    explanation:
      'det(A⁻¹ Aᵀ) = det(A)⁻¹ · det(Aᵀ) = (1/3) · 3 = 1.',
    xpPoints: 100
  },
  {
    questionId: 'SM3-Q01',
    level: 3,
    mode: 'special',
    order: 1,
    topic: 'SPECIAL // TRACE & EIGENVALUES',
    question: `Find the sum of all eigenvalues of ${m('A =')}${mat([[7, -4, 2], [1, -2, 5], [0, 3, 6]])}.`,
    options: ['9', '11', '13', '15'],
    correctAnswer: 1,
    explanation:
      'The sum of eigenvalues of any square matrix equals its trace: 7 + (−2) + 6 = 11.',
    xpPoints: 100
  },
  {
    questionId: 'SM3-Q02',
    level: 3,
    mode: 'special',
    order: 2,
    topic: 'SPECIAL // MATRIX POWERS',
    question: `Matrix ${m('A')} has eigenvalue ${m('λ = 3')} with eigenvector ${m('v = [2, −1]ᵀ')}. What is ${m('A²v')}?`,
    options: ['[6, −3]', '[12, −6]', '[18, −9]', '[9, −9]'],
    correctAnswer: 2,
    explanation:
      'Since Av = λv, applying A again gives A²v = λ²v = 3²[2, −1]ᵀ = 9[2, −1]ᵀ = [18, −9]ᵀ.',
    xpPoints: 100
  },
  {
    questionId: 'SM3-Q03',
    level: 3,
    mode: 'special',
    order: 3,
    topic: 'SPECIAL // EIGENVALUES',
    question: `What are the eigenvalues of the projection matrix ${m('P =')}${mat([[1, 0], [0, 0]])}?`,
    options: ['1 and 0', '1 and −1', '0 and 0', '1 and 1'],
    correctAnswer: 0,
    explanation:
      'P is diagonal, so its eigenvalues are its diagonal entries: 1 and 0.',
    xpPoints: 100
  },
  {
    questionId: 'SM3-Q04',
    level: 3,
    mode: 'special',
    order: 4,
    topic: 'SPECIAL // INVERSE EIGENVALUES',
    question: `If ${m('A')} is invertible and ${m('λ = 4')} is an eigenvalue of ${m('A')}, what is the corresponding eigenvalue of ${m('A⁻¹')}?`,
    options: ['−4', '4', '1/4 (0.25)', '1/16'],
    correctAnswer: 2,
    explanation:
      'Multiplying Av = 4v by (1/4)A⁻¹ gives A⁻¹v = (1/4)v, so 1/4 is an eigenvalue of A⁻¹.',
    xpPoints: 100
  },
  {
    questionId: 'SM3-Q05',
    level: 3,
    mode: 'special',
    order: 5,
    topic: 'SPECIAL // EIGEN-SYSTEM',
    question: `For symmetric matrix ${m('A =')}${mat([[2, 3], [3, 2]])}, find the positive eigenvalue and a matching eigenvector.`,
    options: [
      'λ = 5, v = [1, 1]',
      'λ = 5, v = [1, −1]',
      'λ = 3, v = [1, 1]',
      'λ = 4, v = [3, 2]'
    ],
    correctAnswer: 0,
    explanation:
      'Checking Av = [[2,3],[3,2]][1,1]ᵀ = [5,5]ᵀ = 5[1,1]ᵀ confirms λ = 5 with eigenvector [1, 1].',
    xpPoints: 100
  },
  {
    questionId: 'SM4-Q01',
    level: 4,
    mode: 'special',
    order: 1,
    topic: 'SPECIAL // SPECTRAL NORM',
    question: `A matrix ${m('A')} has singular values ${m('σ₁ = 8, σ₂ = 3, σ₃ = 0')}. What is its spectral norm ${m('||A||₂')}?`,
    options: ['3', '8', '11', '√73'],
    correctAnswer: 1,
    explanation:
      'The spectral norm ||A||₂ equals the largest singular value σ₁, which here is 8.',
    xpPoints: 100
  },
  {
    questionId: 'SM4-Q02',
    level: 4,
    mode: 'special',
    order: 2,
    topic: 'SPECIAL // SINGULAR VALUE',
    question: `Compute the nonzero singular value ${m('σ₁')} of ${m('A =')}${mat([[0, 6], [0, 0]])}.`,
    options: ['0', '3', '6', '36'],
    correctAnswer: 2,
    explanation:
      'AᵀA = [[0, 0], [0, 36]] has eigenvalues 36 and 0, so σ₁ = √36 = 6.',
    xpPoints: 100
  },
  {
    questionId: 'SM4-Q03',
    level: 4,
    mode: 'special',
    order: 3,
    topic: 'SPECIAL // FROBENIUS NORM',
    question: `What is ${m('||A||_F²')} (Frobenius norm squared) for a matrix with singular values ${m('4, 3, 1')}?`,
    options: ['8', '16', '26', '64'],
    correctAnswer: 2,
    explanation:
      'The squared Frobenius norm equals the sum of squared singular values: 4² + 3² + 1² = 16 + 9 + 1 = 26.',
    xpPoints: 100
  },
  {
    questionId: 'SM4-Q04',
    level: 4,
    mode: 'special',
    order: 4,
    topic: 'SPECIAL // IMAGE COMPRESSION',
    question: `A ${m('200 × 100')} image (${m('20,000')} values) is stored as a rank-${m('5')} SVD approximation. How many numbers are stored?`,
    options: ['1,000 numbers', '1,505 numbers', '3,000 numbers', '5,000 numbers'],
    correctAnswer: 1,
    explanation:
      'Each of the 5 modes stores uᵢ (200), vᵢ (100), and σᵢ (1), totaling 5 × (200 + 100 + 1) = 1,505 numbers.',
    xpPoints: 100
  },
  {
    questionId: 'SM4-Q05',
    level: 4,
    mode: 'special',
    order: 5,
    topic: 'SPECIAL // RIGHT SINGULAR VECTORS',
    question: `In ${m('A = U Σ Vᵀ')}, the columns of ${m('V')} are orthonormal eigenvectors of which matrix?`,
    options: ['AAᵀ', 'AᵀA', 'A + Aᵀ', 'U − Σ'],
    correctAnswer: 1,
    explanation:
      'Right singular vectors (columns of V) diagonalize AᵀA = V(ΣᵀΣ)Vᵀ, while columns of U diagonalize AAᵀ.',
    xpPoints: 100
  }
];

function seedQuestionsIfNeeded() {
  const db = getDb();
  const upsertStmt = db.prepare(`
    INSERT INTO questions (
      question_id, level, mode, sort_order, topic, question,
      options_json, correct_answer, explanation, xp_points
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(question_id) DO UPDATE SET
      level = excluded.level,
      mode = excluded.mode,
      sort_order = excluded.sort_order,
      topic = excluded.topic,
      question = excluded.question,
      options_json = excluded.options_json,
      correct_answer = excluded.correct_answer,
      explanation = excluded.explanation,
      xp_points = excluded.xp_points
  `);

  db.exec('BEGIN');
  try {
    for (const q of QUESTIONS_SEED) {
      upsertStmt.run(
        q.questionId,
        q.level,
        q.mode,
        q.order,
        q.topic,
        q.question,
        JSON.stringify(q.options),
        q.correctAnswer,
        q.explanation,
        q.xpPoints
      );
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  return QUESTIONS_SEED.length;
}

module.exports = {
  QUESTIONS_SEED,
  seedQuestionsIfNeeded
};
