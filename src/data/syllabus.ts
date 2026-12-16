export interface ChapterInfo {
  number: number;
  title: string;
  slug: string;
  filename: string;
  unitRoman: string;
  unitName: string;
  unitMarks: number;
  ncertExercises: string;
  coreFocus: string;
  quickTopics: string[];
  starterMarkdown: string;
}

export const CBSE_UNITS = [
  { roman: "I", name: "Number Systems", marks: 6 },
  { roman: "II", name: "Algebra", marks: 20 },
  { roman: "III", name: "Coordinate Geometry", marks: 6 },
  { roman: "IV", name: "Geometry", marks: 15 },
  { roman: "V", name: "Trigonometry", marks: 12 },
  { roman: "VI", name: "Mensuration", marks: 10 },
  { roman: "VII", name: "Statistics & Probability", marks: 11 },
] as const;

export const MATHS_CHAPTERS: ChapterInfo[] = [
  {
    number: 1,
    title: "Real Numbers",
    slug: "real_numbers",
    filename: "chapter_1_real_numbers.md",
    unitRoman: "I",
    unitName: "Number Systems",
    unitMarks: 6,
    ncertExercises: "NCERT Ex 1.1, Ex 1.2 · Theorems 1.1, 1.2, 1.3",
    coreFocus: "Fundamental Theorem of Arithmetic, HCF–LCM relation, irrationality proofs",
    quickTopics: ["Prime Factorisation", "HCF × LCM = a × b", "Irrationality of √p"],
    starterMarkdown: `## Chapter 1: Real Numbers — Unit I (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
- **Exam Weightage:** Unit I (Number Systems) carries **6 marks** cleanly — typically 1–2 MCQs (1M), one 2M/3M proof of irrationality, or a 3M HCF/LCM word problem.
- **Core Idea:** Every composite number breaks down uniquely into primes (Theorem 1.1). That single fact unlocks HCF, LCM, and contradiction proofs for $\\sqrt{2}, \\sqrt{3}, \\sqrt{5}$.
- **2027 Syllabus Alert:** Euclid's Division Lemma and decimal expansion termination theorems are **deleted** — stay strictly inside NCERT Ex 1.1 & 1.2.

### One-Page High-Yield Notes
- **Fundamental Theorem of Arithmetic (NCERT Theorem 1.1):** Every composite number can be expressed as a product of primes, and this factorisation is unique apart from the order in which the prime factors occur.
- **HCF & LCM via Prime Factorisation (NCERT Ex 1.1):**
  - $\\text{HCF}(a, b)$ = Product of the **smallest power** of each **common** prime factor.
  - $\\text{LCM}(a, b)$ = Product of the **greatest power** of **each** prime factor involved.
  - **Two-Number Identity:** For any two positive integers $a$ and $b$:
    $$\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$$
- **Checking $6^n$ or $4^n$ Ending with Digit 0:** A number ends with $0$ iff its prime factorisation contains both $2$ and $5$ (since $10 = 2 \\times 5$). Since $6^n = (2 \\times 3)^n$ lacks $5$, $6^n$ never ends with $0$.
- **Theorem 1.2 & 1.3 (Irrationality Proofs, NCERT Ex 1.2):**
  - If prime $p$ divides $a^2$, then $p$ divides $a$ (where $a > 0$).
  - Standard proof by contradiction: Assume $\\sqrt{p} = \\frac{a}{b}$ with $\\gcd(a,b)=1$, square both sides ($pb^2 = a^2$), prove $p$ divides both $a$ and $b$, contradicting coprime assumption.

### Formula Vault, Theorems & Common Board Traps
| Concept | Formula / Rule | Exam Condition |
|---|---|---|
| Fundamental Theorem | $N = p_1^{e_1} p_2^{e_2} \\cdots p_k^{e_k}$ | Unique up to order |
| 2-Number Identity | $\\text{HCF}(a,b) \\times \\text{LCM}(a,b) = a \\times b$ | Only valid for **2** numbers |
| Composite Test | Express as product $>1$ factors | e.g., $7\\times 11\\times 13 + 13 = 13(78)$ |

**Common Board Traps:**
- **Trap 1:** Applying $\\text{HCF} \\times \\text{LCM} = a \\times b \\times c$ for three numbers! It **fails** for 3 numbers.
- **Trap 2:** Skipping the coprime condition ($\\gcd(a,b) = 1$) in the $\\sqrt{3}$ or $\\sqrt{5}$ proof costs 1 full mark.

### 30-Second Easy Recap
- HCF = smallest power of common primes; LCM = largest power of all primes.
- Ends with 0 $\\iff$ factors contain both $2$ and $5$.
- $\\text{HCF}$ always divides $\\text{LCM}$ completely.
- For $a + b\\sqrt{p}$, isolate $\\sqrt{p}$ on one side and show $\\text{irrational} = \\text{rational}$ contradiction.

### 5-MCQ Board Drill
**Q1.** If two positive integers $a$ and $b$ are written as $a = x^3 y^2$ and $b = x y^3$, where $x, y$ are prime numbers, then $\\text{HCF}(a, b)$ is:
A) $xy$
B) $xy^2$
C) $x^3 y^3$
D) $x^2 y^2$

**Q2.** The ratio of LCM and HCF of the least composite number and the least prime number is:
A) $1 : 2$
B) $2 : 1$
C) $1 : 1$
D) $1 : 3$

**Q3.** Three alarm clocks ring at intervals of $4$, $12$, and $20$ minutes respectively. If they start ringing together at $8{:}00\\text{ AM}$, at what time will they next ring together?
A) $8{:}40\\text{ AM}$
B) $9{:}00\\text{ AM}$
C) $9{:}20\\text{ AM}$
D) $10{:}00\\text{ AM}$

**Q4.** If $\\text{HCF}(306, 657) = 9$, then $\\text{LCM}(306, 657)$ equals:
A) $22338$
B) $23238$
C) $22383$
D) $21338$

**Q5.** Assertion (A): $12^n$ ends with the digit zero for some natural number $n$.
Reason (R): For a number to end with digit $0$, its prime factorisation must contain both $2$ and $5$.
A) Both A and R are true and R is the correct explanation of A.
B) Both A and R are true but R is not the correct explanation of A.
C) A is true but R is false.
D) A is false but R is true.

---

### Answer Key & Step-by-Step Solutions
**Q1.** Correct Answer: **B** — HCF takes the lowest power of common primes: $\\min(3,1)=1$ for $x$ and $\\min(2,3)=2$ for $y$, giving $xy^2$.
**Q2.** Correct Answer: **B** — Least prime is $2$; least composite is $4$. $\\text{LCM}(4,2)=4$ and $\\text{HCF}(4,2)=2$, so ratio $= 4:2 = 2:1$.
**Q3.** Correct Answer: **B** — Next simultaneous ring is $\\text{LCM}(4, 12, 20) = 60\\text{ min} = 1\\text{ hour}$, so $8{:}00 + 1\\text{ hr} = 9{:}00\\text{ AM}$.
**Q4.** Correct Answer: **A** — $\\text{LCM} = \\frac{306 \\times 657}{9} = 34 \\times 657 = 22338$.
**Q5.** Correct Answer: **D** — $12^n = (2^2 \\times 3)^n$ has no factor of $5$, so A is false while R states the exact divisibility rule and is true.`,
  },
  {
    number: 2,
    title: "Polynomials",
    slug: "polynomials",
    filename: "chapter_2_polynomials.md",
    unitRoman: "II",
    unitName: "Algebra",
    unitMarks: 20,
    ncertExercises: "NCERT Ex 2.1, Ex 2.2",
    coreFocus: "Geometrical meaning of zeroes and coefficient-zero relationships",
    quickTopics: ["Parabolic Zeroes", "α + β = -b/a", "αβ = c/a"],
    starterMarkdown: `## Chapter 2: Polynomials — Unit II (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
- **Exam Weightage:** Part of Unit II Algebra (**20 marks**). Usually contributes 1–2 MCQs (1M) on graph intercepts or $\\alpha, \\beta$ expressions and one 2M/3M question.
- **Core Idea:** Zeroes of $p(x)$ are the $x$-coordinates where $y = p(x)$ crosses or touches the $x$-axis; algebraic coefficients encode their sum and product.
- **2027 Syllabus Alert:** Division Algorithm for polynomials (NCERT old Ex 2.3) is **deleted**.

### One-Page High-Yield Notes
- **Geometrical Meaning (NCERT Ex 2.1):** Number of real zeroes of $y = p(x)$ = number of distinct points where the graph intersects the **$x$-axis** (not $y$-axis!).
  - Linear $ax + b$: straight line, at most $1$ zero.
  - Quadratic $ax^2 + bx + c$ ($a \\neq 0$): parabola opening upward ($a > 0$) or downward ($a < 0$), at most $2$ zeroes.
- **Zeroes–Coefficients Relationship (NCERT Ex 2.2):** For $p(x) = ax^2 + bx + c$ with zeroes $\\alpha, \\beta$:
  $$\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}$$
- **Forming a Quadratic Polynomial:** Given sum $S = \\alpha+\\beta$ and product $P = \\alpha\\beta$:
  $$p(x) = k\\left(x^2 - Sx + P\\right), \\quad k \\neq 0$$
- **Symmetric Identities for Board Problems:**
  - $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$
  - $\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha + \\beta}{\\alpha\\beta}$
  - $(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta$

### Formula Vault, Theorems & Common Board Traps
| Identity | Formula | When Used |
|---|---|---|
| Sum of Zeroes | $\\alpha + \\beta = -b/a$ | Coefficient lookup |
| Product of Zeroes | $\\alpha\\beta = c/a$ | Reciprocal zero ($c = a$) |
| Polynomial Builder | $k(x^2 - (\\alpha+\\beta)x + \\alpha\\beta)$ | Forming $p(x)$ from zeroes |

**Common Board Traps:**
- **Trap 1:** Confusing $y$-axis intersection with a zero! Only **$x$-axis** intersections count.
- **Trap 2:** When $p(x) = x^2 - 3$, $b = 0$ and $c = -3$ (students wrongly take $b = -3$).

### 30-Second Easy Recap
- Count $x$-intercepts for number of zeroes.
- Sum $= -b/a$, Product $= c/a$.
- Equal & opposite zeroes $\\implies b = 0$; reciprocal zeroes $\\implies c = a$.

### 5-MCQ Board Drill
**Q1.** If one zero of the quadratic polynomial $x^2 + 3x + k$ is $2$, then the value of $k$ is:
A) $10$
B) $-10$
C) $5$
D) $-5$

**Q2.** If $\\alpha$ and $\\beta$ are the zeroes of $p(x) = 4x^2 - 5x - 1$, then the value of $\\alpha^2\\beta + \\alpha\\beta^2$ is:
A) $\\frac{5}{16}$
B) $-\\frac{5}{16}$
C) $\\frac{1}{4}$
D) $-\\frac{5}{4}$

**Q3.** A quadratic polynomial whose zeroes are $-3$ and $4$ is:
A) $x^2 - x + 12$
B) $x^2 + x + 12$
C) $\\frac{x^2}{2} - \\frac{x}{2} - 6$
D) $2x^2 + 2x - 24$

**Q4.** If the zeroes of $ax^2 + bx + c$ ($c \\neq 0$) are equal, then:
A) $c$ and $a$ have opposite signs
B) $c$ and $b$ have opposite signs
C) $c$ and $a$ have the same sign
D) $c$ and $b$ have the same sign

**Q5.** Assertion (A): The graph of $y = x^2 + 1$ has zero real zeroes.
Reason (R): A quadratic polynomial always has at least one real zero.
A) Both A and R are true and R is the correct explanation of A.
B) Both A and R are true but R is not the correct explanation of A.
C) A is true but R is false.
D) A is false but R is true.

---

### Answer Key & Step-by-Step Solutions
**Q1.** Correct Answer: **B** — Put $x = 2$: $2^2 + 3(2) + k = 0 \\implies 4 + 6 + k = 0 \\implies k = -10$.
**Q2.** Correct Answer: **B** — $\\alpha + \\beta = 5/4$, $\\alpha\\beta = -1/4$. $\\alpha^2\\beta + \\alpha\\beta^2 = \\alpha\\beta(\\alpha+\\beta) = (-1/4)(5/4) = -5/16$.
**Q3.** Correct Answer: **C** — Base polynomial is $x^2 - (-3+4)x + (-3)(4) = x^2 - x - 12$. Dividing by $k = 2$ gives $\\frac{x^2}{2} - \\frac{x}{2} - 6$.
**Q4.** Correct Answer: **C** — Equal zeroes $\\implies b^2 - 4ac = 0 \\implies 4ac = b^2 > 0$ (since $c \\neq 0$), so $a$ and $c$ must share the same sign.
**Q5.** Correct Answer: **C** — $x^2 + 1 \\ge 1 > 0$ never touches the $x$-axis (A is true); quadratic polynomials can have $0, 1,$ or $2$ real zeroes (R is false).`,
  },
  {
    number: 3,
    title: "Pair of Linear Equations in Two Variables",
    slug: "pair_of_linear_equations",
    filename: "chapter_3_pair_of_linear_equations.md",
    unitRoman: "II",
    unitName: "Algebra",
    unitMarks: 20,
    ncertExercises: "NCERT Ex 3.1, Ex 3.2, Ex 3.3",
    coreFocus: "Graphical consistency conditions and algebraic substitution/elimination",
    quickTopics: ["a₁/a₂ vs b₁/b₂ vs c₁/c₂", "Substitution", "Elimination"],
    starterMarkdown: `## Chapter 3: Pair of Linear Equations in Two Variables — Unit II (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
- **Exam Weightage:** High-yield Algebra pillar (Unit II = **20 marks**). Expect 1 MCQ on consistency ratios plus one 3M or 5M graphical/word problem.
- **Core Idea:** Two lines in a plane either intersect (1 solution), coincide (infinite solutions), or stay parallel (no solution), governed completely by coefficient ratios.
- **2027 Syllabus Alert:** Cross-multiplication method and equations reducible to linear form are **deleted**. Focus on Graphing, Substitution (Ex 3.2), and Elimination (Ex 3.3).

### One-Page High-Yield Notes
- **Standard Form:** $a_1 x + b_1 y + c_1 = 0$ and $a_2 x + b_2 y + c_2 = 0$.
- **Ratio Test (NCERT Table 3.1):**
  - $\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2} \\implies$ **Intersecting lines**, **Unique solution**, **Consistent**.
  - $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2} \\implies$ **Coincident lines**, **Infinitely many solutions**, **Consistent (Dependent)**.
  - $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2} \\implies$ **Parallel lines**, **No solution**, **Inconsistent**.
- **Classic Word Problem Templates (NCERT Ex 3.2 & 3.3):**
  - Two-digit number: Number $= 10x + y$, Reversed $= 10y + x$.
  - Fixed + variable charge (taxi/library): $F + d \\cdot r = \\text{Total}$.
  - Ages, Fractions ($\\frac{x}{y}$), Upstream ($u - v$) / Downstream ($u + v$).

### Formula Vault, Theorems & Common Board Traps
| Ratio Condition | Graph | Algebraic Solutions | System Type |
|---|---|---|---|
| $a_1/a_2 \\neq b_1/b_2$ | Intersecting | Exactly 1 | Consistent |
| $a_1/a_2 = b_1/b_2 = c_1/c_2$ | Coincident | Infinitely many | Consistent |
| $a_1/a_2 = b_1/b_2 \\neq c_1/c_2$ | Parallel | None ($0$) | Inconsistent |

**Common Board Traps:**
- **Trap 1:** Mixing signs when $c_1$ is on LHS in Eq 1 and on RHS in Eq 2! Always move both $c_1, c_2$ to the same side first.
- **Trap 2:** Forgetting that "Unique" and "Infinitely many" are **both** called *Consistent*.

### 30-Second Easy Recap
- Same side constants first, then check $\\frac{a_1}{a_2}, \\frac{b_1}{b_2}, \\frac{c_1}{c_2}$.
- In Elimination, multiply equations to match one variable's coefficient magnitude.
- For graph questions, shade the triangle bounded by the two lines and the axis carefully if asked!

### 5-MCQ Board Drill
**Q1.** For what value of $k$ does the pair $3x - y - 5 = 0$ and $6x - 2y - k = 0$ have no solution?
A) $k = 10$
B) $k \\neq 10$
C) $k = -10$
D) $k = 5$

**Q2.** The pair of equations $x = a$ and $y = b$ graphically represents lines which are:
A) Parallel
B) Intersecting at $(b, a)$
C) Coincident
D) Intersecting at $(a, b)$

**Q3.** If $217x + 131y = 913$ and $131x + 217y = 827$, then $x + y$ equals:
A) $5$
B) $6$
C) $7$
D) $8$

**Q4.** The value of $c$ for which the pair $cx - y = 2$ and $6x - 2y = 3$ will have infinitely many solutions is:
A) $3$
B) $-3$
C) $-12$
D) No value

**Q5.** Assertion (A): The lines $2x + 3y = 9$ and $4x + 6y = 18$ are coincident.
Reason (R): For coincident lines, $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$.
A) Both A and R are true and R is the correct explanation of A.
B) Both A and R are true but R is not the correct explanation of A.
C) A is true but R is false.
D) A is false but R is true.

---

### Answer Key & Step-by-Step Solutions
**Q1.** Correct Answer: **B** — No solution requires $\\frac{3}{6} = \\frac{-1}{-2} \\neq \\frac{-5}{-k} \\implies \\frac{1}{2} \\neq \\frac{5}{k} \\implies k \\neq 10$.
**Q2.** Correct Answer: **D** — Vertical line $x=a$ and horizontal line $y=b$ meet orthogonally at $(a, b)$.
**Q3.** Correct Answer: **A** — Add both equations: $348x + 348y = 1740 \\implies x + y = 1740 / 348 = 5$.
**Q4.** Correct Answer: **D** — $\\frac{c}{6} = \\frac{-1}{-2} = \\frac{1}{2} \\implies c = 3$, whereas $\\frac{-2}{-3} = \\frac{2}{3} \\neq \\frac{1}{2}$. So $c=3$ gives parallel lines, hence NO value gives infinite solutions!
**Q5.** Correct Answer: **A** — $\\frac{2}{4} = \\frac{3}{6} = \\frac{9}{18} = \\frac{1}{2}$, directly satisfying R.`,
  },
  {
    number: 4,
    title: "Quadratic Equations",
    slug: "quadratic_equations",
    filename: "chapter_4_quadratic_equations.md",
    unitRoman: "II",
    unitName: "Algebra",
    unitMarks: 20,
    ncertExercises: "NCERT Ex 4.1, Ex 4.2, Ex 4.3",
    coreFocus: "Standard form, quadratic formula, and discriminant nature of roots",
    quickTopics: ["Factorisation", "D = b² - 4ac", "Real vs Equal Roots"],
    starterMarkdown: `## Chapter 4: Quadratic Equations — Unit II (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
- **Exam Weightage:** Staple 5-mark and 3-mark chapter inside Unit II Algebra (**20 marks**). Expect word problems (speed/train, water taps, consecutive integers) and $D = 0$ parameter questions.
- **2027 Syllabus Alert:** Completing the Square Method is **deleted**. Solve via Splitting the Middle Term (Ex 4.2) or Quadratic Formula (Ex 4.3).

### One-Page High-Yield Notes
- **Standard Form:** $ax^2 + bx + c = 0$, $a \\neq 0$.
- **Quadratic Formula:**
  $$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$
- **Discriminant & Nature of Roots (NCERT Ex 4.3):** Let $D = b^2 - 4ac$:
  - $D > 0 \\implies$ Two **distinct real** roots.
  - $D = 0 \\implies$ Two **equal real** roots ($x = -\\frac{b}{2a}$).
  - $D < 0 \\implies$ **No real** roots.
- **High-Frequency Word Problem Setups:**
  - Two water taps together take $T$ hours: $\\frac{1}{x} + \\frac{1}{x - d} = \\frac{1}{T}$.
  - Train/plane speed change: $\\frac{\\text{Distance}}{s} - \\frac{\\text{Distance}}{s + \\Delta s} = \\Delta t$.

### Formula Vault, Theorems & Common Board Traps
| Condition | Value of $D = b^2 - 4ac$ | Root Behavior |
|---|---|---|
| Real & Distinct | $D > 0$ | 2 distinct values |
| Real & Equal | $D = 0$ | Repeated root $-b/2a$ |
| Real Roots (General) | $D \\ge 0$ | Covers both distinct & equal |

**Common Board Traps:**
- **Trap 1:** "Real roots" means $D \\ge 0$, NOT just $D > 0$!
- **Trap 2:** Forgetting to verify $a \\neq 0$ when solving for $k$ in $kx(x-2) + 6 = 0$: if $k=0$, it ceases to be quadratic!

### 30-Second Easy Recap
- Always simplify into $ax^2 + bx + c = 0$ before reading $a, b, c$.
- Equal roots $\\iff b^2 = 4ac$.
- Reject negative speed/time/side-length at the end of word problems.

### 5-MCQ Board Drill
**Q1.** If the quadratic equation $x^2 + 4x + k = 0$ has real and equal roots, then:
A) $k < 4$
B) $k > 4$
C) $k = 4$
D) $k \\ge 4$

**Q2.** The roots of $2x^2 - x + \\frac{1}{8} = 0$ are:
A) $\\frac{1}{4}, \\frac{1}{4}$
B) $\\frac{1}{2}, \\frac{1}{2}$
C) $-\\frac{1}{4}, \\frac{1}{4}$
D) No real roots

**Q3.** Which of the following is NOT a quadratic equation?
A) $(x - 2)^2 + 1 = 2x - 3$
B) $x(x + 1) + 8 = (x + 2)(x - 2)$
C) $x(2x + 3) = x^2 + 1$
D) $(x + 2)^3 = x^3 - 4$

**Q4.** Value(s) of $k$ for which $kx^2 + 2x + 1 = 0$ has real and distinct roots:
A) $k < 1$
B) $k > 1$
C) $k < 1, k \\neq 0$
D) $k = 1$

**Q5.** Assertion (A): $3x^2 - 6x + 3 = 0$ has two equal real roots.
Reason (R): A quadratic equation $ax^2 + bx + c = 0$ has equal roots when $b^2 - 4ac = 0$.
A) Both A and R are true and R is the correct explanation of A.
B) Both A and R are true but R is not the correct explanation of A.
C) A is true but R is false.
D) A is false but R is true.

---

### Answer Key & Step-by-Step Solutions
**Q1.** Correct Answer: **C** — $D = 4^2 - 4(1)(k) = 0 \\implies 16 - 4k = 0 \\implies k = 4$.
**Q2.** Correct Answer: **A** — Multiply by 8: $16x^2 - 8x + 1 = 0 \\implies (4x-1)^2 = 0 \\implies x = 1/4, 1/4$.
**Q3.** Correct Answer: **B** — $x^2 + x + 8 = x^2 - 4 \\implies x + 12 = 0$, which is linear ($x^2$ cancels).
**Q4.** Correct Answer: **C** — $D = 4 - 4k > 0 \\implies k < 1$, and $a = k \\neq 0$ for it to remain quadratic.
**Q5.** Correct Answer: **A** — $D = (-6)^2 - 4(3)(3) = 36 - 36 = 0$, so both A and R are true with R explaining A.`,
  },
  {
    number: 5,
    title: "Arithmetic Progressions",
    slug: "arithmetic_progressions",
    filename: "chapter_5_arithmetic_progressions.md",
    unitRoman: "II",
    unitName: "Algebra",
    unitMarks: 20,
    ncertExercises: "NCERT Ex 5.1, Ex 5.2, Ex 5.3",
    coreFocus: "nth term formula and sum of first n terms in word problems",
    quickTopics: ["aₙ = a + (n-1)d", "Sₙ Formulas", "Common Difference"],
    starterMarkdown: `## Chapter 5: Arithmetic Progressions — Unit II (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
- **Exam Weightage:** Very heavily tested in CBSE 4-mark Case-Study questions and 3M/5M sections inside Unit II Algebra (**20 marks**).
- **Core Idea:** Constant step $d = a_{k+1} - a_k$ controls both position ($a_n$) and cumulative total ($S_n$).

### One-Page High-Yield Notes
- **$n$-th Term from Beginning (NCERT Ex 5.2):** $a_n = a + (n - 1)d$
- **$n$-th Term from the End:** $a'_n = l - (n - 1)d$ (where $l$ is the last term).
- **Sum of First $n$ Terms (NCERT Ex 5.3):**
  $$S_n = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)$$
- **Golden Bridge Formula:** Given $S_n$ directly in terms of $n$, always extract $a_n$ via:
  $$a_n = S_n - S_{n-1} \\quad (n \\ge 2), \\qquad a_1 = S_1$$
- **Three Terms in AP:** Choose $a - d, a, a + d$ when sum is given so $d$ cancels cleanly!

### Formula Vault, Theorems & Common Board Traps
| Formula | Expression | Usage |
|---|---|---|
| Common Difference | $d = a_2 - a_1 = a_3 - a_2$ | Check AP or find $d$ |
| $n$-th Term | $a_n = a + (n-1)d$ | Find term or index $n$ |
| Sum $S_n$ | $\\frac{n}{2}[2a + (n-1)d]$ | Sum of $n$ terms |
| Term from Sum | $a_n = S_n - S_{n-1}$ | Very common 3M question |

**Common Board Traps:**
- **Trap 1:** $n$ must be a **positive integer**. If solving for $n$ gives a fraction or negative value, that term is NOT in the AP!
- **Trap 2:** First negative term: solve $a_n < 0$, not $a_n = 0$.

### 30-Second Easy Recap
- $a_p = q$ and $a_q = p \\implies d = -1$ and $a_r = p + q - r$.
- If $a, b, c$ are in AP, then $2b = a + c$.
- Sum of first $n$ positive integers $= \\frac{n(n+1)}{2}$.

### 5-MCQ Board Drill
**Q1.** The $11^{\\text{th}}$ term of the AP $-5, -\\frac{5}{2}, 0, \\frac{5}{2}, \\dots$ is:
A) $-20$
B) $20$
C) $-30$
D) $30$

**Q2.** If the common difference of an AP is $5$, what is $a_{18} - a_{13}$?
A) $5$
B) $20$
C) $25$
D) $30$

**Q3.** How many two-digit numbers are divisible by $3$?
A) $28$
B) $29$
C) $30$
D) $31$

**Q4.** If the sum of $n$ terms of an AP is $3n^2 + 5n$, then its $n$-th term $a_n$ is:
A) $6n + 2$
B) $6n - 2$
C) $3n + 5$
D) $6n + 8$

**Q5.** Assertion (A): In the AP $21, 18, 15, \\dots$, the $8^{\\text{th}}$ term is $0$.
Reason (R): The $n$-th term of an AP is $a_n = a + (n-1)d$.
A) Both A and R are true and R is the correct explanation of A.
B) Both A and R are true but R is not the correct explanation of A.
C) A is true but R is false.
D) A is false but R is true.

---

### Answer Key & Step-by-Step Solutions
**Q1.** Correct Answer: **B** — $a = -5$, $d = 5/2$. $a_{11} = -5 + 10(5/2) = -5 + 25 = 20$.
**Q2.** Correct Answer: **C** — $a_{18} - a_{13} = (a + 17d) - (a + 12d) = 5d = 5(5) = 25$.
**Q3.** Correct Answer: **C** — AP is $12, 15, \\dots, 99$. $99 = 12 + (n-1)3 \\implies 87/3 = n-1 \\implies n = 30$.
**Q4.** Correct Answer: **A** — $a_n = S_n - S_{n-1} = (3n^2+5n) - [3(n-1)^2 + 5(n-1)] = 6n + 2$.
**Q5.** Correct Answer: **A** — $a_8 = 21 + 7(-3) = 0$; R gives the exact formula used.`,
  },
  {
    number: 6,
    title: "Triangles",
    slug: "triangles",
    filename: "chapter_6_triangles.md",
    unitRoman: "IV",
    unitName: "Geometry",
    unitMarks: 15,
    ncertExercises: "NCERT Ex 6.1, Ex 6.2, Ex 6.3 · Theorems 6.1–6.5",
    coreFocus: "Basic Proportionality Theorem (Thales) and similarity criteria (AAA, SAS, SSS)",
    quickTopics: ["BPT / Thales", "Converse of BPT", "AAA · SAS · SSS Similarity"],
    starterMarkdown: `## Chapter 6: Triangles — Unit IV (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
- **Exam Weightage:** Unit IV Geometry (**15 marks**). Theorem 6.1 (BPT / Thales Theorem) proof is one of the highest-probability 5-mark board questions in the entire syllabus!
- **2027 Syllabus Alert:** Area Ratio Theorem (Ex 6.4) and Pythagoras Theorem proof (Ex 6.5) are **deleted** — focus 100% on BPT, Converse of BPT, and Similarity Criteria (AAA, SAS, SSS).

### One-Page High-Yield Notes
- **Basic Proportionality Theorem (Theorem 6.1 — MUST MEMORIZE PROOF):**
  If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio:
  $$DE \\parallel BC \\implies \\frac{AD}{DB} = \\frac{AE}{EC}$$
  *Corollary shortcuts:* $\\frac{AD}{AB} = \\frac{AE}{AC}$ and $\\frac{DB}{AB} = \\frac{EC}{AC}$.
- **Converse of BPT (Theorem 6.2):** If $\\frac{AD}{DB} = \\frac{AE}{EC}$, then $DE \\parallel BC$.
- **Similarity Criteria (NCERT Theorems 6.3, 6.4, 6.5):**
  1. **AAA / AA:** Two corresponding angles equal $\\implies \\triangle ABC \\sim \\triangle DEF$.
  2. **SSS:** $\\frac{AB}{DE} = \\frac{BC}{EF} = \\frac{CA}{FD} \\implies \\triangle ABC \\sim \\triangle DEF$.
  3. **SAS:** One pair of equal angles AND including sides proportional $\\implies$ similar.
- **Perimeter & Median Rule:** If $\\triangle ABC \\sim \\triangle PQR$, then $\\frac{\\text{Perimeter}(\\triangle ABC)}{\\text{Perimeter}(\\triangle PQR)} = \\frac{AB}{PQ} = \\frac{AM}{PN}$ (corresponding medians/altitudes).

### Formula Vault, Theorems & Common Board Traps
| Theorem / Criterion | Statement / Ratio | Marks Value |
|---|---|---|
| BPT (Thales, Thm 6.1) | $DE \\parallel BC \\implies AD/DB = AE/EC$ | 5M Proof + 2M/3M numericals |
| AA Similarity | $\\angle A = \\angle P, \\angle B = \\angle Q$ | Most used in riders |
| Shadow / Pole Model | $\\frac{\\text{Height}_1}{\\text{Shadow}_1} = \\frac{\\text{Height}_2}{\\text{Shadow}_2}$ | Classic 2M/3M board sum |

**Common Board Traps:**
- **Trap 1:** Writing vertex order arbitrarily! $\\triangle ABC \\sim \\triangle RQP$ is NOT the same as $\\triangle ABC \\sim \\triangle PQR$ — corresponding angles must match position-by-position.
- **Trap 2:** In BPT proof, always state "triangles on the same base $DE$ and between the same parallels $DE$ and $BC$ have equal areas" clearly for full marks.

### 30-Second Easy Recap
- Parallel inside triangle $\\implies$ BPT ($AD/DB = AE/EC$).
- Proving $PA \\cdot PB = PC \\cdot PD$? Rearrange to $\\frac{PA}{PC} = \\frac{PD}{PB}$ and prove two triangles similar!
- Vertex order in $\\triangle ABC \\sim \\triangle DEF$ is sacred.

### 5-MCQ Board Drill
**Q1.** In $\\triangle ABC$, $DE \\parallel BC$. If $AD = x$, $DB = x - 2$, $AE = x + 2$, and $EC = x - 1$, then the value of $x$ is:
A) $3$
B) $4$
C) $5$
D) $6$

**Q2.** If $\\triangle ABC \\sim \\triangle EDF$ and $\\triangle ABC$ is not similar to $\\triangle DEF$, then which of the following is NOT true?
A) $BC \\cdot EF = AC \\cdot FD$
B) $AB \\cdot EF = AC \\cdot DE$
C) $BC \\cdot DE = AB \\cdot EF$
D) $BC \\cdot DE = AB \\cdot FD$

**Q3.** A vertical pole of length $6\\text{ m}$ casts a shadow $4\\text{ m}$ long on the ground, and at the same time a tower casts a shadow $28\\text{ m}$ long. The height of the tower is:
A) $38\\text{ m}$
B) $40\\text{ m}$
C) $42\\text{ m}$
D) $44\\text{ m}$

**Q4.** In $\\triangle ABC$ and $\\triangle DEF$, $\\angle B = \\angle E$, $\\angle F = \\angle C$, and $AB = 3DE$. Then the two triangles are:
A) Congruent but not similar
B) Similar but not congruent
C) Neither congruent nor similar
D) Congruent as well as similar

**Q5.** Assertion (A): If a line divides any two sides of a triangle in the same ratio, then the line is parallel to the third side.
Reason (R): All congruent triangles are similar, and all similar triangles are congruent.
A) Both A and R are true and R is the correct explanation of A.
B) Both A and R are true but R is not the correct explanation of A.
C) A is true but R is false.
D) A is false but R is true.

---

### Answer Key & Step-by-Step Solutions
**Q1.** Correct Answer: **B** — By BPT, $\\frac{x}{x-2} = \\frac{x+2}{x-1} \\implies x(x-1) = x^2 - 4 \\implies -x = -4 \\implies x = 4$.
**Q2.** Correct Answer: **C** — From $\\triangle ABC \\sim \\triangle EDF$, $\\frac{AB}{ED} = \\frac{BC}{DF} = \\frac{AC}{EF}$. Cross-multiplying gives $BC \\cdot DE = AB \\cdot DF$ (D true), $AB \\cdot EF = AC \\cdot DE$ (B true), $BC \\cdot EF = AC \\cdot DF$ (A true), while C mismatches sides.
**Q3.** Correct Answer: **C** — Similar sun-ray triangles give $\\frac{6}{4} = \\frac{h}{28} \\implies h = 6 \\times 7 = 42\\text{ m}$.
**Q4.** Correct Answer: **B** — AA similarity holds ($\\triangle ABC \\sim \\triangle DEF$), but $AB = 3DE \\neq DE$, so not congruent.
**Q5.** Correct Answer: **C** — A is Converse of BPT (true); R is false because similar triangles need not be equal in size.`,
  },
  {
    number: 7,
    title: "Coordinate Geometry",
    slug: "coordinate_geometry",
    filename: "chapter_7_coordinate_geometry.md",
    unitRoman: "III",
    unitName: "Coordinate Geometry",
    unitMarks: 6,
    ncertExercises: "NCERT Ex 7.1, Ex 7.2",
    coreFocus: "Distance formula, midpoint, and internal section ratio formula",
    quickTopics: ["Distance Formula", "Section Formula", "Midpoint & Collinearity"],
    starterMarkdown: `## Chapter 7: Coordinate Geometry — Unit III (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
- **Exam Weightage:** Dedicated **6 marks** (Unit III). Guaranteed 1–2 MCQs + one 3M/4M case-study question using Distance and Section formulas.
- **2027 Syllabus Alert:** Area of a Triangle formula (old Ex 7.3) is **deleted**. Test collinearity using $AB + BC = AC$ via Distance Formula!

### One-Page High-Yield Notes
- **Distance Formula (NCERT Ex 7.1):** Between $P(x_1, y_1)$ and $Q(x_2, y_2)$:
  $$PQ = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$
  Distance from origin $O(0,0)$ to $P(x,y)$ is $\\sqrt{x^2 + y^2}$.
- **Section Formula (Internal Division, NCERT Ex 7.2):** Point $P(x, y)$ dividing join of $A(x_1, y_1)$ and $B(x_2, y_2)$ in ratio $m_1 : m_2$:
  $$P(x, y) = \\left(\\frac{m_1 x_2 + m_2 x_1}{m_1 + m_2}, \\; \\frac{m_1 y_2 + m_2 y_1}{m_1 + m_2}\\right)$$
- **Midpoint & Centroid Shortcuts:**
  - Midpoint: $M = \\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$
  - Parallelogram 4th Vertex Rule: Diagonals bisect each other $\\implies x_A + x_C = x_B + x_D$ and $y_A + y_C = y_B + y_D$!

### Formula Vault, Theorems & Common Board Traps
| Concept | Formula | Board Application |
|---|---|---|
| Point on $x$-axis | $(x, 0)$ | Ratio cut by $x$-axis ($y=0$) |
| Point on $y$-axis | $(0, y)$ | Ratio cut by $y$-axis ($x=0$) |
| $k : 1$ Ratio Trick | $\\frac{k x_2 + x_1}{k + 1}$ | Finding unknown ratio quickly |

**Common Board Traps:**
- **Trap 1:** Distance of $(x, y)$ from $x$-axis is $|y|$ (NOT $x$), and from $y$-axis is $|x|$!
- **Trap 2:** In Section Formula, always cross-multiply $m_1$ with $x_2$ and $m_2$ with $x_1$.

### 30-Second Easy Recap
- Equidistant $PA = PB \\implies$ square both sides immediately ($PA^2 = PB^2$).
- Trisection means two points dividing in ratios $1:2$ and $2:1$.
- Parallelogram fourth vertex: opposite vertex sums are equal!

### 5-MCQ Board Drill
**Q1.** The distance of the point $P(-6, 8)$ from the origin is:
A) $8$
B) $2\\sqrt{7}$
C) $10$
D) $6$

**Q2.** The ratio in which the $x$-axis divides the line segment joining $A(1, -5)$ and $B(-4, 5)$ is:
A) $1 : 1$
B) $1 : 2$
C) $2 : 1$
D) $3 : 2$

**Q3.** If the points $A(1, 2)$, $O(0, 0)$, and $C(a, b)$ are collinear, then:
A) $a = b$
B) $a = 2b$
C) $2a = b$
D) $a = -b$

**Q4.** The fourth vertex $D$ of a parallelogram $ABCD$ whose three vertices are $A(-2, 3)$, $B(6, 7)$, and $C(8, 3)$ is:
A) $(0, 1)$
B) $(0, -1)$
C) $(-1, 0)$
D) $(1, 0)$

**Q5.** Assertion (A): The perpendicular distance of $P(4, -7)$ from the $x$-axis is $7$ units.
Reason (R): The distance of a point $(x, y)$ from the $x$-axis is given by $|y|$.
A) Both A and R are true and R is the correct explanation of A.
B) Both A and R are true but R is not the correct explanation of A.
C) A is true but R is false.
D) A is false but R is true.

---

### Answer Key & Step-by-Step Solutions
**Q1.** Correct Answer: **C** — $\\sqrt{(-6)^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$.
**Q2.** Correct Answer: **A** — At $x$-axis, $y = 0$: $\\frac{5k - 5}{k + 1} = 0 \\implies k = 1$, ratio $1:1$.
**Q3.** Correct Answer: **C** — Line through $(0,0)$ and $(1,2)$ has slope $2$, so $b/a = 2 \\implies b = 2a$.
**Q4.** Correct Answer: **B** — Midpoint of $AC$ = Midpoint of $BD$: $(-2+8, 3+3) = (6+x, 7+y) \\implies x = 0, y = -1$.
**Q5.** Correct Answer: **A** — $|{-7}| = 7$ units; R gives the exact rule.`,
  },
  {
    number: 8,
    title: "Introduction to Trigonometry",
    slug: "introduction_to_trigonometry",
    filename: "chapter_8_introduction_to_trigonometry.md",
    unitRoman: "V",
    unitName: "Trigonometry",
    unitMarks: 12,
    ncertExercises: "NCERT Ex 8.1, Ex 8.2, Ex 8.3",
    coreFocus: "Six trigonometric ratios, standard angles (0°–90°), and Pythagorean identities",
    quickTopics: ["SOH CAH TOA", "Standard Angle Table", "sin²θ + cos²θ = 1"],
    starterMarkdown: `## Chapter 8: Introduction to Trigonometry — Unit V (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
- **Exam Weightage:** Unit V Trigonometry carries **12 marks**! Chapter 8 contributes 2–3 MCQs, a 2M angle-value question, and a guaranteed 3M/5M identity proof from NCERT Ex 8.3.
- **2027 Syllabus Alert:** Complementary angle formulas ($\\sin(90^\\circ - \\theta) = \\cos\\theta$, old Ex 8.3) are **deleted**. Master Ex 8.1, 8.2, and the 3 fundamental identities (current Ex 8.3).

### One-Page High-Yield Notes
- **Ratios (wrt acute $\\theta$):** $\\sin\\theta = \\frac{P}{H}$, $\\cos\\theta = \\frac{B}{H}$, $\\tan\\theta = \\frac{P}{B} = \\frac{\\sin\\theta}{\\cos\\theta}$, and reciprocals $\\csc, \\sec, \\cot$.
- **Standard Angle Table (NCERT Ex 8.2):**
  | Angle $\\theta$ | $0^\\circ$ | $30^\\circ$ | $45^\\circ$ | $60^\\circ$ | $90^\\circ$ |
  |---|---|---|---|---|---|
  | $\\sin\\theta$ | $0$ | $\\frac{1}{2}$ | $\\frac{1}{\\sqrt{2}}$ | $\\frac{\\sqrt{3}}{2}$ | $1$ |
  | $\\cos\\theta$ | $1$ | $\\frac{\\sqrt{3}}{2}$ | $\\frac{1}{\\sqrt{2}}$ | $\\frac{1}{2}$ | $0$ |
  | $\\tan\\theta$ | $0$ | $\\frac{1}{\\sqrt{3}}$ | $1$ | $\\sqrt{3}$ | Not defined |
- **Three Fundamental Identities (NCERT Ex 8.3):**
  1. $\\sin^2\\theta + \\cos^2\\theta = 1$
  2. $1 + \\tan^2\\theta = \\sec^2\\theta \\implies \\sec^2\\theta - \\tan^2\\theta = 1$
  3. $1 + \\cot^2\\theta = \\csc^2\\theta \\implies \\csc^2\\theta - \\cot^2\\theta = 1$

### Formula Vault, Theorems & Common Board Traps
| Identity | Factored Shortcut | Exam Strategy |
|---|---|---|
| $\\sec^2\\theta - \\tan^2\\theta = 1$ | $(\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta) = 1$ | Use when $\\sec\\theta + \\tan\\theta = p$ is given |
| $\\csc^2\\theta - \\cot^2\\theta = 1$ | $(\\csc\\theta - \\cot\\theta)(\\csc\\theta + \\cot\\theta) = 1$ | NCERT Ex 8.3 Q5(v) classic 5M proof |

**Common Board Traps:**
- **Trap 1:** Writing $\\sin(A+B) = \\sin A + \\sin B$ (FALSE!).
- **Trap 2:** Forgetting which side is Opposite ($P$) when angle shifts from $\\angle A$ to $\\angle C$ in a right triangle!

### 30-Second Easy Recap
- Convert unfamiliar LHS/RHS expressions into $\\sin\\theta$ and $\\cos\\theta$ when stuck.
- $\\sin\\theta$ increases $0 \\to 1$, $\\cos\\theta$ decreases $1 \\to 0$ on $[0^\\circ, 90^\\circ]$.
- $\\sec\\theta + \\tan\\theta = p \\implies \\sec\\theta - \\tan\\theta = \\frac{1}{p}$.

### 5-MCQ Board Drill
**Q1.** $9\\sec^2 A - 9\\tan^2 A$ is equal to:
A) $1$
B) $9$
C) $8$
D) $0$

**Q2.** If $\\sin(A - B) = \\frac{1}{2}$ and $\\cos(A + B) = \\frac{1}{2}$ with $0^\\circ < A+B \\le 90^\\circ$, $A > B$, then $A$ and $B$ are:
A) $45^\\circ, 15^\\circ$
B) $30^\\circ, 15^\\circ$
C) $60^\\circ, 30^\\circ$
D) $45^\\circ, 30^\\circ$

**Q3.** $(1 + \\tan\\theta + \\sec\\theta)(1 + \\cot\\theta - \\csc\\theta)$ equals:
A) $0$
B) $1$
C) $2$
D) $-1$

**Q4.** If $\\cos A = \\frac{4}{5}$, then the value of $\\tan A$ is:
A) $\\frac{3}{5}$
B) $\\frac{3}{4}$
C) $\\frac{4}{3}$
D) $\\frac{5}{3}$

**Q5.** Assertion (A): The value of $\\sin\\theta$ increases as $\\theta$ increases from $0^\\circ$ to $90^\\circ$.
Reason (R): $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2} > \\sin 30^\\circ = \\frac{1}{2}$.
A) Both A and R are true and R is the correct explanation of A.
B) Both A and R are true but R is not the correct explanation of A.
C) A is true but R is false.
D) A is false but R is true.

---

### Answer Key & Step-by-Step Solutions
**Q1.** Correct Answer: **B** — $9(\\sec^2 A - \\tan^2 A) = 9(1) = 9$.
**Q2.** Correct Answer: **A** — $A - B = 30^\\circ$ and $A + B = 60^\\circ \\implies 2A = 90^\\circ \\implies A = 45^\\circ, B = 15^\\circ$.
**Q3.** Correct Answer: **C** — Convert to $\\sin, \\cos$ or test $\\theta = 45^\\circ$: $(1 + 1 + \\sqrt{2})(1 + 1 - \\sqrt{2}) = (2+\\sqrt{2})(2-\\sqrt{2}) = 4 - 2 = 2$.
**Q4.** Correct Answer: **B** — $3$-$4$-$5$ Pythagorean triple gives $P = 3, B = 4 \\implies \\tan A = 3/4$.
**Q5.** Correct Answer: **B** — Both statements are true, though a single pair of values in R illustrates rather than proves monotonicity across the interval.`,
  },
  {
    number: 9,
    title: "Some Applications of Trigonometry",
    slug: "applications_of_trigonometry",
    filename: "chapter_9_applications_of_trigonometry.md",
    unitRoman: "V",
    unitName: "Trigonometry",
    unitMarks: 12,
    ncertExercises: "NCERT Ex 9.1",
    coreFocus: "Line of sight, angle of elevation, and angle of depression height-distance models",
    quickTopics: ["Angle of Elevation", "Angle of Depression", "Two-Triangle Heights"],
    starterMarkdown: `## Chapter 9: Some Applications of Trigonometry — Unit V (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
- **Exam Weightage:** Guarantees at least one **4-mark Case Study** or **5-mark Long Answer** (part of 12-mark Unit V).
- **Core Idea:** Draw a crisp labeled right-triangle diagram first (carries 1 full mark in CBSE!) and apply $\\tan\\theta$, $\\sin\\theta$, or $\\cos\\theta$.

### One-Page High-Yield Notes
- **Line of Sight:** Straight line from observer's eye to the viewed point.
- **Angle of Elevation:** Looking **up** above the horizontal level.
- **Angle of Depression:** Looking **down** below the horizontal level. By alternate interior angles, $\\text{Angle of Depression} = \\text{Angle of Elevation}$ from target!
- **Two-Triangle Distance Template:** Moving toward a tower from angle $30^\\circ$ to $60^\\circ$ by distance $d$:
  $$d = h(\\cot 30^\\circ - \\cot 60^\\circ) = h\\left(\\sqrt{3} - \\frac{1}{\\sqrt{3}}\\right) = \\frac{2h}{\\sqrt{3}}$$

### Formula Vault, Theorems & Common Board Traps
| Angle | $\\tan\\theta$ | $\\cot\\theta$ | Quick Approximation |
|---|---|---|---|
| $30^\\circ$ | $1/\\sqrt{3}$ | $\\sqrt{3}$ | $\\sqrt{3} \\approx 1.732$ |
| $45^\\circ$ | $1$ | $1$ | Height $=$ Distance |
| $60^\\circ$ | $\\sqrt{3}$ | $1/\\sqrt{3}$ | Steep angle |

**Common Board Traps:**
- **Trap 1:** Marking Angle of Depression between the line of sight and the **vertical** wall instead of the **horizontal** ray!
- **Trap 2:** Forgetting to add observer's eye height ($1.5\\text{ m}$ / $1.6\\text{ m}$) when given in the question.

### 30-Second Easy Recap
- Always draw the figure with horizontal reference line for Angle of Depression.
- Use $\\sqrt{3} = 1.732$ only if stated in the question, otherwise keep exact $\\sqrt{3}$ form.
- Check units ($\\text{m}$ or $\\text{km/h}$) in the final line!

### 5-MCQ Board Drill
**Q1.** If the length of the shadow of a tower is $\\sqrt{3}$ times its height, then the angle of elevation of the Sun is:
A) $30^\\circ$
B) $45^\\circ$
C) $60^\\circ$
D) $90^\\circ$

**Q2.** A ladder $15\\text{ m}$ long just reaches the top of a vertical wall. If the ladder makes an angle of $60^\\circ$ with the wall, then the height of the wall is:
A) $15\\sqrt{3}\\text{ m}$
B) $\\frac{15\\sqrt{3}}{2}\\text{ m}$
C) $\\frac{15}{2}\\text{ m}$
D) $15\\text{ m}$

**Q3.** The angle of depression of a car parked on the road from the top of a $150\\text{ m}$ high tower is $30^\\circ$. The distance of the car from the tower is:
A) $50\\sqrt{3}\\text{ m}$
B) $150\\sqrt{3}\\text{ m}$
C) $150\\sqrt{2}\\text{ m}$
D) $75\\text{ m}$

**Q4.** From a point on the ground, the angles of elevation of the bottom and top of a transmission tower fixed at the top of a $20\\text{ m}$ high building are $45^\\circ$ and $60^\\circ$. Height of the tower is:
A) $20(\\sqrt{3}-1)\\text{ m}$
B) $20(\\sqrt{3}+1)\\text{ m}$
C) $20\\sqrt{3}\\text{ m}$
D) $40\\text{ m}$

**Q5.** Assertion (A): If a pole $6\\text{ m}$ high casts a shadow $2\\sqrt{3}\\text{ m}$ long on the ground, then the Sun's elevation is $60^\\circ$.
Reason (R): $\\tan 60^\\circ = \\sqrt{3}$.
A) Both A and R are true and R is the correct explanation of A.
B) Both A and R are true but R is not the correct explanation of A.
C) A is true but R is false.
D) A is false but R is true.

---

### Answer Key & Step-by-Step Solutions
**Q1.** Correct Answer: **A** — $\\tan\\theta = \\frac{h}{\\sqrt{3}h} = \\frac{1}{\\sqrt{3}} \\implies \\theta = 30^\\circ$.
**Q2.** Correct Answer: **C** — Trap check! $60^\\circ$ is with the **wall**, so wall is adjacent: $h = 15\\cos 60^\\circ = 15/2\\text{ m}$.
**Q3.** Correct Answer: **B** — $\\tan 30^\\circ = \\frac{150}{d} \\implies d = 150\\sqrt{3}\\text{ m}$.
**Q4.** Correct Answer: **A** — Distance $= 20\\cot 45^\\circ = 20\\text{ m}$. Total height $= 20\\tan 60^\\circ = 20\\sqrt{3}\\text{ m}$. Tower $= 20(\\sqrt{3}-1)\\text{ m}$.
**Q5.** Correct Answer: **A** — $\\tan\\theta = \\frac{6}{2\\sqrt{3}} = \\sqrt{3} \\implies \\theta = 60^\\circ$.`,
  },
  {
    number: 10,
    title: "Circles",
    slug: "circles",
    filename: "chapter_10_circles.md",
    unitRoman: "IV",
    unitName: "Geometry",
    unitMarks: 15,
    ncertExercises: "NCERT Ex 10.1, Ex 10.2 · Theorems 10.1 & 10.2",
    coreFocus: "Tangent perpendicularity to radius and equal tangents from an external point",
    quickTopics: ["OP ⊥ Tangent", "PA = PB Theorem", "Cyclic Quadrilateral Links"],
    starterMarkdown: `## Chapter 10: Circles — Unit IV (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
- **Exam Weightage:** Core Geometry unit (Unit IV = **15 marks**). Theorem 10.2 ($PA = PB$) proof and NCERT Ex 10.2 riders (quadrilateral circumscribing a circle, opposite sides subtending supplementary angles) appear nearly every year.

### One-Page High-Yield Notes
- **Theorem 10.1 (NCERT):** The tangent at any point of a circle is perpendicular to the radius through the point of contact ($OP \\perp XY$).
- **Theorem 10.2 (NCERT — MUST MEMORIZE PROOF):** The lengths of tangents drawn from an external point to a circle are equal ($PA = PB$).
  - Also: $\\angle OPA = \\angle OPB$, $\\angle AOP = \\angle BOP$, and $\\angle AOB + \\angle APB = 180^\\circ$.
- **Circumscribed Quadrilateral (Ex 10.2 Q8 & Q13):** If quadrilateral $ABCD$ touches a circle at $P, Q, R, S$:
  $$AB + CD = AD + BC$$
  and opposite sides subtend supplementary angles at the centre ($\\angle AOB + \\angle COD = 180^\\circ$).

### Formula Vault, Theorems & Common Board Traps
| Result | Formula / Property | Frequency |
|---|---|---|
| Tangent Length | $PA = \\sqrt{OP^2 - r^2}$ | Almost every 1M MCQ |
| Supplementary Angle | $\\angle AOB + \\angle APB = 180^\\circ$ | High-yield 1M / 2M |
| Tangential Quad | $AB + CD = BC + AD$ | Classic 3M proof |

**Common Board Traps:**
- **Trap 1:** Confusing a **secant** (intersects at 2 points) with a **tangent** (touches at exactly 1 point).
- **Trap 2:** In concentric circle chord problems, forgetting to double half-chord $AM$ to get full chord $AB = 2\\sqrt{R^2 - r^2}$!

### 30-Second Easy Recap
- Radius $\\perp$ Tangent at point of contact $\\implies$ Pythagoras right there!
- External tangents equal $\\implies$ label equal segments $x, y, z, w$ around any polygon!
- Parallel tangents exist at endpoints of a diameter (max 2 parallel tangents).

### 5-MCQ Board Drill
**Q1.** From a point $Q$, the length of the tangent to a circle is $24\\text{ cm}$ and the distance of $Q$ from the centre is $25\\text{ cm}$. The radius of the circle is:
A) $7\\text{ cm}$
B) $12\\text{ cm}$
C) $15\\text{ cm}$
D) $24.5\\text{ cm}$

**Q2.** If tangents $PA$ and $PB$ from point $P$ to a circle with centre $O$ are inclined to each other at angle of $80^\\circ$, then $\\angle POA$ is equal to:
A) $50^\\circ$
B) $60^\\circ$
C) $70^\\circ$
D) $80^\\circ$

**Q3.** A quadrilateral $ABCD$ is drawn to circumscribe a circle. If $AB = 6\\text{ cm}$, $BC = 7\\text{ cm}$, and $CD = 4\\text{ cm}$, then $AD$ equals:
A) $3\\text{ cm}$
B) $4\\text{ cm}$
C) $5\\text{ cm}$
D) $6\\text{ cm}$

**Q4.** In two concentric circles of radii $5\\text{ cm}$ and $3\\text{ cm}$, the length of the chord of the larger circle which touches the smaller circle is:
A) $4\\text{ cm}$
B) $6\\text{ cm}$
C) $8\\text{ cm}$
D) $10\\text{ cm}$

**Q5.** Assertion (A): A circle can have at most two parallel tangents.
Reason (R): The chord joining the points of contact of two parallel tangents passes through the centre of the circle.
A) Both A and R are true and R is the correct explanation of A.
B) Both A and R are true but R is not the correct explanation of A.
C) A is true but R is false.
D) A is false but R is true.

---

### Answer Key & Step-by-Step Solutions
**Q1.** Correct Answer: **A** — $r = \\sqrt{25^2 - 24^2} = \\sqrt{625 - 576} = \\sqrt{49} = 7\\text{ cm}$.
**Q2.** Correct Answer: **A** — $\\angle AOB = 180^\\circ - 80^\\circ = 100^\\circ$. Since $OP$ bisects $\\angle AOB$, $\\angle POA = 50^\\circ$.
**Q3.** Correct Answer: **A** — $AB + CD = AD + BC \\implies 6 + 4 = AD + 7 \\implies AD = 3\\text{ cm}$.
**Q4.** Correct Answer: **C** — Half-chord $= \\sqrt{5^2 - 3^2} = 4\\text{ cm} \\implies$ Full chord $= 8\\text{ cm}$.
**Q5.** Correct Answer: **A** — Parallel tangents must touch endpoints of a diameter, so at most 2 parallel tangents exist.`,
  },
  {
    number: 11,
    title: "Areas Related to Circles",
    slug: "areas_related_to_circles",
    filename: "chapter_11_areas_related_to_circles.md",
    unitRoman: "VI",
    unitName: "Mensuration",
    unitMarks: 10,
    ncertExercises: "NCERT Ex 11.1",
    coreFocus: "Arc length, minor/major sector area, and segment area using central angle θ",
    quickTopics: ["Sector Area (θ/360)πr²", "Arc Length", "Segment = Sector - Δ"],
    starterMarkdown: `## Chapter 11: Areas Related to Circles — Unit VI (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
- **Exam Weightage:** Part of Unit VI Mensuration (**10 marks**). Clean formula-application chapter: clock-hand swept area, wiper blades, and chord segment area dominate 2M/3M questions.
- **2027 Syllabus Alert:** Shaded composite figures exercise (old Ex 12.3) is trimmed—focus strictly on NCERT Ex 11.1 (Sector, Arc Length, and Segment).

### One-Page High-Yield Notes
- **Length of an Arc of Sector ($\\theta$):** $l = \\frac{\\theta}{360^\\circ} \\times 2\\pi r$
- **Area of Minor Sector:** $A_{\\text{sector}} = \\frac{\\theta}{360^\\circ} \\times \\pi r^2 = \\frac{1}{2} l r$
- **Area of Major Sector:** $\\pi r^2 - A_{\\text{minor sector}} = \\frac{360^\\circ - \\theta}{360^\\circ} \\pi r^2$
- **Area of Minor Segment:**
  $$A_{\\text{segment}} = \\frac{\\theta}{360^\\circ}\\pi r^2 - \\frac{1}{2} r^2 \\sin\\theta$$
  *(Special $\\theta = 60^\\circ$: equilateral triangle area $= \\frac{\\sqrt{3}}{4}r^2$; $\\theta = 90^\\circ$: $\\frac{1}{2}r^2$; $\\theta = 120^\\circ$: $\\frac{\\sqrt{3}}{4}r^2$)*

### Formula Vault, Theorems & Common Board Traps
| Context | Angle / Trick | Formula |
|---|---|---|
| Minute hand of clock | $6^\\circ$ per minute | $1\\text{ min} = 360^\\circ/60 = 6^\\circ$ |
| Hour hand of clock | $0.5^\\circ$ per minute | $360^\\circ / 12 = 30^\\circ$ per hour |
| Segment Area | Sector $-$ Triangle | $\\frac{\\theta}{360}\\pi r^2 - \\frac{1}{2}r^2\\sin\\theta$ |

**Common Board Traps:**
- **Trap 1:** Using $\\pi = 22/7$ when the problem specifies $\\pi = 3.14$ (leads to rounding error).
- **Trap 2:** Mixing up Perimeter of Sector ($l + 2r$) with Arc Length ($l$)!

### 30-Second Easy Recap
- Minute hand sweeps $6^\\circ$/min; $5\\text{ min} = 30^\\circ$.
- Perimeter of sector = $\\text{Arc } l + 2r$.
- Major segment = Circle $-$ Minor segment.

### 5-MCQ Board Drill
**Q1.** Area of a sector of angle $p^\\circ$ of a circle with radius $R$ is:
A) $\\frac{p}{180} \\times 2\\pi R$
B) $\\frac{p}{180} \\times \\pi R^2$
C) $\\frac{p}{360} \\times 2\\pi R$
D) $\\frac{p}{720} \\times 2\\pi R^2$

**Q2.** The area swept by a $14\\text{ cm}$ long minute hand of a clock in $5$ minutes is:
A) $\\frac{154}{3}\\text{ cm}^2$
B) $154\\text{ cm}^2$
C) $\\frac{77}{3}\\text{ cm}^2$
D) $51.5\\text{ cm}^2$

**Q3.** If the perimeter of a semicircular protractor is $36\\text{ cm}$, then its diameter is:
A) $10\\text{ cm}$
B) $12\\text{ cm}$
C) $14\\text{ cm}$
D) $16\\text{ cm}$

**Q4.** If the sum of circumferences of two circles with radii $R_1$ and $R_2$ equals the circumference of a circle of radius $R$, then:
A) $R_1 + R_2 = R$
B) $R_1 + R_2 > R$
C) $R_1 + R_2 < R$
D) $R_1^2 + R_2^2 = R^2$

**Q5.** Assertion (A): The area of a quadrant of a circle with circumference $22\\text{ cm}$ is $\\frac{77}{8}\\text{ cm}^2$.
Reason (R): A quadrant has central angle $\\theta = 90^\\circ$, so its area is $\\frac{1}{4}\\pi r^2$.
A) Both A and R are true and R is the correct explanation of A.
B) Both A and R are true but R is not the correct explanation of A.
C) A is true but R is false.
D) A is false but R is true.

---

### Answer Key & Step-by-Step Solutions
**Q1.** Correct Answer: **D** — $\\frac{p}{720} \\times 2\\pi R^2$ simplifies directly to $\\frac{p}{360}\\pi R^2$.
**Q2.** Correct Answer: **A** — $\\theta = 5 \\times 6^\\circ = 30^\\circ$. Area $= \\frac{30}{360} \\times \\frac{22}{7} \\times 14 \\times 14 = \\frac{154}{3}\\text{ cm}^2$.
**Q3.** Correct Answer: **C** — $\\pi r + 2r = 36 \\implies r(\\frac{22}{7} + 2) = 36 \\implies r \\cdot \\frac{36}{7} = 36 \\implies r = 7 \\implies d = 14\\text{ cm}$.
**Q4.** Correct Answer: **A** — $2\\pi R_1 + 2\\pi R_2 = 2\\pi R \\implies R_1 + R_2 = R$.
**Q5.** Correct Answer: **A** — $2\\pi r = 22 \\implies r = 7/2$. Quadrant area $= \\frac{1}{4} \\cdot \\frac{22}{7} \\cdot \\frac{7}{2} \\cdot \\frac{7}{2} = \\frac{77}{8}\\text{ cm}^2$.`,
  },
  {
    number: 12,
    title: "Surface Areas and Volumes",
    slug: "surface_areas_and_volumes",
    filename: "chapter_12_surface_areas_and_volumes.md",
    unitRoman: "VI",
    unitName: "Mensuration",
    unitMarks: 10,
    ncertExercises: "NCERT Ex 12.1, Ex 12.2",
    coreFocus: "Combined solids (hemisphere, cone, cylinder, sphere) surface area and capacity",
    quickTopics: ["Combined CSA", "Slant Height l²=r²+h²", "Volume Addition"],
    starterMarkdown: `## Chapter 12: Surface Areas and Volumes — Unit VI (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
- **Exam Weightage:** Guaranteed **5-mark Long Answer** or **4-mark Case Study** inside Unit VI Mensuration (**10 marks**).
- **2027 Syllabus Alert:** Conversion of one solid to another (old Ex 13.3) and Frustum of a Cone (old Ex 13.4) are **deleted**. Focus strictly on Surface Area of Combinations (Ex 12.1) and Volume of Combinations (Ex 12.2).

### One-Page High-Yield Notes
- **Core Formulas:**
  - Cylinder: $\\text{CSA} = 2\\pi rh$, $\\text{TSA} = 2\\pi r(r+h)$, $V = \\pi r^2 h$
  - Cone: $l = \\sqrt{r^2+h^2}$, $\\text{CSA} = \\pi rl$, $V = \\frac{1}{3}\\pi r^2 h$
  - Sphere: $\\text{SA} = 4\\pi r^2$, $V = \\frac{4}{3}\\pi r^3$
  - Hemisphere: $\\text{CSA} = 2\\pi r^2$, $\\text{TSA} = 3\\pi r^2$, $V = \\frac{2}{3}\\pi r^3$
- **Golden Rule for Combined Surface Area (Ex 12.1):** Add ONLY the **visible exposed outer surfaces**! When a hemisphere is scooped out or mounted on a cylinder/cube, the hidden join disappears, while a scooped cavity *adds* its inner curved surface area!
  - Cube (side $a$) with hemisphere hollowed out ($d=a$): $\\text{TSA} = 6a^2 - \\pi r^2 + 2\\pi r^2 = 6a^2 + \\pi r^2$.

### Formula Vault, Theorems & Common Board Traps
| Combination Model | Total Surface Area | Total Volume |
|---|---|---|
| Cone on Hemisphere | $\\pi rl + 2\\pi r^2$ | $\\frac{1}{3}\\pi r^2 h + \\frac{2}{3}\\pi r^3$ |
| Cylinder + 2 Hemispheres (Capsule) | $2\\pi rh + 4\\pi r^2$ | $\\pi r^2 h + \\frac{4}{3}\\pi r^3$ |
| Tent (Cylinder + Cone) | $2\\pi rh_{\\text{cyl}} + \\pi rl$ | $\\pi r^2 h_{\\text{cyl}} + \\frac{1}{3}\\pi r^2 h_{\\text{cone}}$ |

**Common Board Traps:**
- **Trap 1:** Using TSA of cone ($\\pi r(l+r)$) + TSA of hemisphere ($3\\pi r^2$) double-counts the hidden circular base!
- **Trap 2:** Forgetting to subtract displaced volume of cones/hemispheres when finding remaining water/wood volume (e.g., pen stand problem).

### 30-Second Easy Recap
- Factor $\\pi r$ out BEFORE multiplying decimals — keeps arithmetic fast and error-free!
- For tent canvas area, exclude the floor base unless specified.
- Slant height $l = \\sqrt{r^2 + h^2}$ always uses cone's height, not total height!

### 5-MCQ Board Drill
**Q1.** If a cone and a cylinder have the same base radius and same height, the ratio of their volumes (Cone : Cylinder) is:
A) $3 : 1$
B) $1 : 3$
C) $1 : 2$
D) $2 : 3$

**Q2.** A solid is in the shape of a cone standing on a hemisphere with both radii equal to $1\\text{ cm}$ and the height of the cone equal to its radius. Volume in terms of $\\pi$ is:
A) $\\pi\\text{ cm}^3$
B) $2\\pi\\text{ cm}^3$
C) $3\\pi\\text{ cm}^3$
D) $\\frac{2}{3}\\pi\\text{ cm}^3$

**Q3.** Two cubes each of volume $64\\text{ cm}^3$ are joined end to end. The surface area of the resulting cuboid is:
A) $128\\text{ cm}^2$
B) $160\\text{ cm}^2$
C) $192\\text{ cm}^2$
D) $256\\text{ cm}^2$

**Q4.** A cylindrical pencil sharpened at one edge is the combination of:
A) A cone and a cylinder
B) Frustum of a cone and a cylinder
C) A hemisphere and a cylinder
D) Two cylinders

**Q5.** Assertion (A): Total surface area of a toy made of a cone mounted on a hemisphere of same radius $r$ is $\\pi r(l + 2r)$.
Reason (R): The common circular base of the cone and hemisphere is internal and not exposed.
A) Both A and R are true and R is the correct explanation of A.
B) Both A and R are true but R is not the correct explanation of A.
C) A is true but R is false.
D) A is false but R is true.

---

### Answer Key & Step-by-Step Solutions
**Q1.** Correct Answer: **B** — $\\frac{\\frac{1}{3}\\pi r^2 h}{\\pi r^2 h} = 1 : 3$.
**Q2.** Correct Answer: **A** — $r = h = 1$. $V = \\frac{1}{3}\\pi(1)^3 + \\frac{2}{3}\\pi(1)^3 = \\pi\\text{ cm}^3$.
**Q3.** Correct Answer: **B** — Side $a = \\sqrt[3]{64} = 4\\text{ cm}$. Cuboid is $8 \\times 4 \\times 4$: $\\text{SA} = 2(32 + 16 + 32) = 160\\text{ cm}^2$.
**Q4.** Correct Answer: **A** — Sharpened tip forms a right circular cone on a cylinder.
**Q5.** Correct Answer: **A** — $\\pi rl + 2\\pi r^2 = \\pi r(l + 2r)$ precisely because the common base is hidden.`,
  },
  {
    number: 13,
    title: "Statistics",
    slug: "statistics",
    filename: "chapter_13_statistics.md",
    unitRoman: "VII",
    unitName: "Statistics & Probability",
    unitMarks: 11,
    ncertExercises: "NCERT Ex 13.1, Ex 13.2, Ex 13.3",
    coreFocus: "Grouped data Mean (Direct/Assumed/Step), Mode, Median, and empirical relation",
    quickTopics: ["Grouped Mean", "Modal Class Formula", "3 Median = Mode + 2 Mean"],
    starterMarkdown: `## Chapter 13: Statistics — Unit VII (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
- **Exam Weightage:** Unit VII carries **11 marks**! Statistics almost always delivers a **5-mark** missing-frequency Mean/Median question plus a 1M Empirical Relation MCQ.
- **2027 Syllabus Alert:** Cumulative frequency graphs (**Ogives**, old Ex 14.4) are **deleted**.

### One-Page High-Yield Notes
- **Grouped Mean ($\\bar{x}$):** Let $x_i = \\frac{\\text{Lower} + \\text{Upper}}{2}$ (class mark):
  - Direct: $\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i}$
  - Assumed Mean: $\\bar{x} = a + \\frac{\\sum f_i d_i}{\\sum f_i}$ ($d_i = x_i - a$)
  - Step-Deviation: $\\bar{x} = a + \\left(\\frac{\\sum f_i u_i}{\\sum f_i}\\right) h$ ($u_i = \\frac{x_i - a}{h}$)
- **Grouped Mode:** Modal class = class with **highest frequency** $f_1$:
  $$\\text{Mode} = l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right) \\times h$$
- **Grouped Median:** Median class = first class where $cf \\ge \\frac{N}{2}$:
  $$\\text{Median} = l + \\left(\\frac{\\frac{N}{2} - cf}{f}\\right) \\times h$$
  *(Here $cf$ is cumulative frequency of the **preceding** class!)*
- **Empirical Relation:** $3\\text{ Median} = \\text{Mode} + 2\\text{ Mean}$

### Formula Vault, Theorems & Common Board Traps
| Measure | Key Symbol Watch | Frequent Board Question |
|---|---|---|
| Mean | $x_i = \\text{class midpoint}$ | Find missing $f$ given $\\bar{x}$ |
| Mode | $f_0$ before, $f_1$ modal, $f_2$ after | Ensure continuous classes first! |
| Median | $cf =$ **preceding** class CF | Two missing frequencies ($x, y$) |

**Common Board Traps:**
- **Trap 1:** Discontinuous intervals like $10\\text{–}19, 20\\text{–}29$ MUST be converted to $9.5\\text{–}19.5, 19.5\\text{–}29.5$ before finding Mode or Median!
- **Trap 2:** Forgetting to convert "Less than 20, Less than 30..." cumulative frequencies back to ordinary frequencies $f_i$ before applying formulas.

### 30-Second Easy Recap
- Continuous intervals first ($-0.5$ lower, $+0.5$ upper) for Mode & Median.
- $3\\text{ Median} = \\text{Mode} + 2\\text{ Mean}$ is a guaranteed 1-mark score.
- Verify missing-frequency values satisfy $x + y + \\sum f_{\\text{known}} = N$.

### 5-MCQ Board Drill
**Q1.** For the distribution: Below 10 (3), Below 20 (12), Below 30 (27), Below 40 (57), Below 50 (75), Below 60 (80), the modal class is:
A) $10\\text{–}20$
B) $20\\text{–}30$
C) $30\\text{–}40$
D) $50\\text{–}60$

**Q2.** If the Mean and Median of a data set are $24$ and $26$ respectively, then its Mode is:
A) $28$
B) $30$
C) $22$
D) $25$

**Q3.** Construction of a cumulative frequency table is useful in determining the:
A) Mean
B) Median
C) Mode
D) All three

**Q4.** While computing Mean using Step-Deviation $\\bar{x} = a + h \\frac{\\sum f_i u_i}{\\sum f_i}$, $u_i$ equals:
A) $\\frac{x_i - a}{h}$
B) $\\frac{a - x_i}{h}$
C) $h(x_i - a)$
D) $x_i - a$

**Q5.** Assertion (A): For a continuous grouped frequency distribution, if $\\text{Mode} = 24$ and $\\text{Mean} = 21$, then $\\text{Median} = 22$.
Reason (R): The empirical relationship is $3\\text{ Median} = \\text{Mode} + 2\\text{ Mean}$.
A) Both A and R are true and R is the correct explanation of A.
B) Both A and R are true but R is not the correct explanation of A.
C) A is true but R is false.
D) A is false but R is true.

---

### Answer Key & Step-by-Step Solutions
**Q1.** Correct Answer: **C** — Ordinary frequencies: $0\\text{–}10: 3$, $10\\text{–}20: 9$, $20\\text{–}30: 15$, $30\\text{–}40: 30$, $40\\text{–}50: 18$, $50\\text{–}60: 5$. Highest is $30$ in $30\\text{–}40$.
**Q2.** Correct Answer: **B** — $\\text{Mode} = 3(26) - 2(24) = 78 - 48 = 30$.
**Q3.** Correct Answer: **B** — Cumulative frequency is specifically required to locate the Median class and $cf$.
**Q4.** Correct Answer: **A** — Standard definition $u_i = (x_i - a)/h$.
**Q5.** Correct Answer: **A** — $3\\text{ Median} = 24 + 2(21) = 66 \\implies \\text{Median} = 22$.`,
  },
  {
    number: 14,
    title: "Probability",
    slug: "probability",
    filename: "chapter_14_probability.md",
    unitRoman: "VII",
    unitName: "Statistics & Probability",
    unitMarks: 11,
    ncertExercises: "NCERT Ex 14.1",
    coreFocus: "Theoretical probability, complementary events, coins, dice, and 52-card decks",
    quickTopics: ["0 ≤ P(E) ≤ 1", "P(E) + P(Ē) = 1", "Coins · Dice · 52 Cards"],
    starterMarkdown: `## Chapter 14: Probability — Unit VII (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
- **Exam Weightage:** Easiest high-scoring chapter inside Unit VII (**11 marks**). Expect 1–2 MCQs plus one 3M or 4M case-study question on cards, dice, or leap-year/bag balls.

### One-Page High-Yield Notes
- **Theoretical Probability (NCERT Ex 14.1):**
  $$P(E) = \\frac{\\text{Number of outcomes favourable to } E}{\\text{Total number of equally likely outcomes}}$$
- **Core Rules:**
  - $0 \\le P(E) \\le 1$ (never negative, never $> 1$).
  - Sure event: $P = 1$; Impossible event: $P = 0$.
  - Complementary event: $P(E) + P(\\bar{E}) = 1$.
- **Must-Know Sample Spaces:**
  - **2 Coins:** $\{HH, HT, TH, TT\}$ ($4$); **3 Coins:** $8$ outcomes.
  - **2 Dice:** $36$ ordered pairs $(d_1, d_2)$. Doublets $= 6$ pairs.
  - **52 Playing Cards:** $26$ Red ($13$ Hearts, $13$ Diamonds), $26$ Black ($13$ Spades, $13$ Clubs). **12 Face Cards** (J, Q, K of 4 suits). Aces are NOT face cards!

### Formula Vault, Theorems & Common Board Traps
| Sample Space | Total Outcomes | Classic Board Trap |
|---|---|---|
| Two Coins | $4$ | "At least one head" = $3/4$, NOT $2/4$ |
| Leap Year (366 days) | $52$ weeks $+ 2$ extra days | 53 Sundays $= 2/7$ (Non-leap $= 1/7$) |
| 52-Card Deck | $52$ ($12$ face cards) | King/Queen/Jack are face cards; Ace is NOT |

**Common Board Traps:**
- **Trap 1:** Thinking Ace is a face card! Only **Jack, Queen, King** are face cards ($3 \\times 4 = 12$).
- **Trap 2:** Forgetting $1$ is neither prime nor composite when asked for prime numbers on a die ($2, 3, 5 \\implies 3/6 = 1/2$).

### 30-Second Easy Recap
- Always list the full sample space or count cleanly before simplifying the fraction.
- "At least" $\\implies \\ge$; "At most" $\\implies \\le$.
- Use $P(\\text{at least one}) = 1 - P(\\text{none})$ for fast accuracy.

### 5-MCQ Board Drill
**Q1.** Which of the following cannot be the probability of an event?
A) $\\frac{2}{3}$
B) $-1.5$
C) $15\\%$
D) $0.7$

**Q2.** The probability of getting $53$ Sundays in a leap year is:
A) $\\frac{1}{7}$
B) $\\frac{2}{7}$
C) $\\frac{53}{366}$
D) $\\frac{1}{366}$

**Q3.** One card is drawn from a well-shuffled deck of $52$ cards. The probability of getting a red face card is:
A) $\\frac{3}{26}$
B) $\\frac{3}{13}$
C) $\\frac{6}{13}$
D) $\\frac{1}{26}$

**Q4.** Two dice are thrown simultaneously. The probability of getting a sum of $9$ is:
A) $\\frac{1}{12}$
B) $\\frac{1}{9}$
C) $\\frac{1}{6}$
D) $\\frac{5}{36}$

**Q5.** Assertion (A): If $P(E) = 0.05$, then the probability of "not $E$" is $0.95$.
Reason (R): For any event $E$, $P(E) + P(\\bar{E}) = 1$.
A) Both A and R are true and R is the correct explanation of A.
B) Both A and R are true but R is not the correct explanation of A.
C) A is true but R is false.
D) A is false but R is true.

---

### Answer Key & Step-by-Step Solutions
**Q1.** Correct Answer: **B** — Probability lies in $[0, 1]$ and can never be negative.
**Q2.** Correct Answer: **B** — Leap year has $52$ full weeks + $2$ extra days: $(S,M), (M,T), (T,W), (W,Th), (Th,F), (F,Sa), (Sa,S)$. Two pairs include Sunday $\\implies 2/7$.
**Q3.** Correct Answer: **A** — Red face cards = J, Q, K of Hearts & Diamonds = $6$ cards. $6/52 = 3/26$.
**Q4.** Correct Answer: **B** — Sum $9$: $(3,6), (4,5), (5,4), (6,3)$ = $4$ outcomes. $4/36 = 1/9$.
**Q5.** Correct Answer: **A** — $P(\\bar{E}) = 1 - 0.05 = 0.95$, directly from R.`,
  },
];
