export interface PyqItem {
  id: string;
  year: number;
  chapterNumber: number;
  chapterName: string;
  marks: 1 | 2 | 3 | 4 | 5;
  frequencyCount: number; // out of last 10 years
  category: "Board PYQ" | "Most Repeated" | "Indirect / Competitive" | "Predicted 2027";
  ncertSource: string;
  question: string;
  solution: string;
}

export interface YearPaperSummary {
  year: number;
  examTitle: string;
  patternNote: string;
  keyHighlight: string;
}

export const BOARD_YEARS_SUMMARY: YearPaperSummary[] = [
  {
    year: 2026,
    examTitle: "CBSE Class 10 Maths (041) Board Paper 2026",
    patternNote: "50% Competency & Case-Based · Rationalized NCERT",
    keyHighlight: "Featured BPT proof, missing-frequency Median, and Quadratic train speed.",
  },
  {
    year: 2025,
    examTitle: "CBSE Class 10 Maths (041) Board Paper 2025",
    patternNote: "80 Marks · Sections A–E",
    keyHighlight: "Heavy focus on Circles tangent riders and Two-Triangle Heights.",
  },
  {
    year: 2024,
    examTitle: "CBSE Class 10 Maths (041) Board Paper 2024",
    patternNote: "80 Marks · Competency Shift",
    keyHighlight: "Repeated √5 irrationality, cone+hemisphere surface area, and AP case study.",
  },
  {
    year: 2023,
    examTitle: "CBSE Class 10 Maths (041) Board Paper 2023",
    patternNote: "First full post-rationalization 80-mark paper",
    keyHighlight: "NCERT Ex 8.3 identity proof and Section Formula ratio problems.",
  },
  {
    year: 2022,
    examTitle: "CBSE Class 10 Maths Term-2 Paper 2022",
    patternNote: "40 Marks Descriptive",
    keyHighlight: "Quadratic discriminant equal-roots and Statistics Modal/Median class.",
  },
  {
    year: 2021,
    examTitle: "CBSE Class 10 Maths Sample & Compartment 2021",
    patternNote: "Case-Study Introduction Year",
    keyHighlight: "Introduced 4-mark real-life Coordinate Geometry & AP case studies.",
  },
  {
    year: 2020,
    examTitle: "CBSE Class 10 Maths Standard Paper 2020",
    patternNote: "First Standard vs Basic split",
    keyHighlight: "Classic BPT proof + trigonometric identity + two-dice probability.",
  },
  {
    year: 2019,
    examTitle: "CBSE Class 10 Maths Board Paper 2019",
    patternNote: "80 Marks Pattern",
    keyHighlight: "Tapped √2 irrationality, 3-digit AP divisibility, and tangent angle proofs.",
  },
  {
    year: 2018,
    examTitle: "CBSE Class 10 Maths Board Paper 2018",
    patternNote: "Full NCERT Integration",
    keyHighlight: "Two water taps quadratic equation & wooden article scooped hemispheres.",
  },
  {
    year: 2017,
    examTitle: "CBSE Class 10 Maths Board Paper 2017",
    patternNote: "80 Marks Classic Paper",
    keyHighlight: "Altitude/angle of elevation aeroplane problem & parallelogram vertices.",
  },
];

export const PYQ_ARCHIVE: PyqItem[] = [
  // 2026 & Most Repeated
  {
    id: "pyq-2026-1",
    year: 2026,
    chapterNumber: 6,
    chapterName: "Triangles",
    marks: 5,
    frequencyCount: 8,
    category: "Most Repeated",
    ncertSource: "NCERT Ch. 6, Theorem 6.1 & Ex 6.2",
    question:
      "State and prove Basic Proportionality Theorem (Thales Theorem). Using it, if in $\\triangle ABC$, $DE \\parallel BC$ with $AD = 2.4\\text{ cm}$, $DB = 3.6\\text{ cm}$, and $AE = 3.2\\text{ cm}$, find $AC$.",
    solution:
      "**Theorem Statement (1M):** If a line is drawn parallel to one side of a triangle intersecting the other two sides in distinct points, it divides those sides in the same ratio.\n\n**Proof (3M):** Join $BE, CD$; draw $EN \\perp AB$ and $DM \\perp AC$. Compute $\\frac{\\text{ar}(\\triangle ADE)}{\\text{ar}(\\triangle BDE)} = \\frac{AD}{DB}$ and $\\frac{\\text{ar}(\\triangle ADE)}{\\text{ar}(\\triangle CDE)} = \\frac{AE}{EC}$. Since $\\triangle BDE$ and $\\triangle CDE$ lie on the same base $DE$ between parallels $DE \\parallel BC$, their areas are equal, giving $\\frac{AD}{DB} = \\frac{AE}{EC}$.\n\n**Numerical (1M):** $\\frac{2.4}{3.6} = \\frac{3.2}{EC} \\implies EC = 4.8\\text{ cm}$. Hence $AC = 3.2 + 4.8 = 8.0\\text{ cm}$.",
  },
  {
    id: "pyq-2026-2",
    year: 2026,
    chapterNumber: 1,
    chapterName: "Real Numbers",
    marks: 3,
    frequencyCount: 9,
    category: "Most Repeated",
    ncertSource: "NCERT Ch. 1, Theorem 1.3 & Ex 1.2",
    question:
      "Prove that $\\sqrt{5}$ is irrational, and hence show that $3 + 2\\sqrt{5}$ is an irrational number.",
    solution:
      "**Part 1 (2M):** Suppose $\\sqrt{5} = \\frac{a}{b}$ where $a, b$ are coprime integers ($b \\neq 0$). Squaring gives $5b^2 = a^2$, so $5$ divides $a^2$ and hence $5$ divides $a$. Write $a = 5c$, then $5b^2 = 25c^2 \\implies b^2 = 5c^2$, so $5$ divides $b$. This contradicts $\\gcd(a,b)=1$. Thus $\\sqrt{5}$ is irrational.\n\n**Part 2 (1M):** Assume $3 + 2\\sqrt{5} = r$ (rational). Then $\\sqrt{5} = \\frac{r - 3}{2}$, which is rational since $r, 3, 2$ are integers/rationals—contradicting Part 1.",
  },
  {
    id: "pyq-2026-3",
    year: 2026,
    chapterNumber: 13,
    chapterName: "Statistics",
    marks: 5,
    frequencyCount: 7,
    category: "Board PYQ",
    ncertSource: "NCERT Ch. 13, Ex 13.3 Q2",
    question:
      "If the median of the following distribution is $28.5$ and total frequency $N = 60$, find the missing frequencies $x$ and $y$: $0\\text{–}10: 5$, $10\\text{–}20: x$, $20\\text{–}30: 20$, $30\\text{–}40: 15$, $40\\text{–}50: y$, $50\\text{–}60: 5$.",
    solution:
      "**Step 1 (1M):** Total $5 + x + 20 + 15 + y + 5 = 60 \\implies x + y = 15$.\n\n**Step 2 (2M):** Median $28.5$ lies in class $20\\text{–}30$, so $l = 20, h = 10, f = 20, cf = 5 + x, N/2 = 30$.\n\n**Step 3 (2M):** $28.5 = 20 + \\frac{30 - (5 + x)}{20} \\times 10 \\implies 8.5 = \\frac{25 - x}{2} \\implies 17 = 25 - x \\implies x = 8$. Hence $y = 15 - 8 = 7$.",
  },
  {
    id: "pyq-2025-1",
    year: 2025,
    chapterNumber: 10,
    chapterName: "Circles",
    marks: 3,
    frequencyCount: 8,
    category: "Most Repeated",
    ncertSource: "NCERT Ch. 10, Theorem 10.2 & Ex 10.2 Q9",
    question:
      "Prove that the lengths of tangents drawn from an external point to a circle are equal. Also prove that the angle between two tangents from an external point is supplementary to the angle subtended by the line segment joining points of contact at the centre.",
    solution:
      "**Proof (2M):** In $\\triangle OAP$ and $\\triangle OBP$, $\\angle OAP = \\angle OBP = 90^\\circ$ (Theorem 10.1), $OA = OB$ (radii), $OP = OP$ (common). By RHS, $\\triangle OAP \\cong \\triangle OBP \\implies PA = PB$.\n\n**Supplementary Proof (1M):** In quadrilateral $OAPB$, $\\angle OAP + \\angle APB + \\angle OBP + \\angle AOB = 360^\\circ$. Since $\\angle OAP = \\angle OBP = 90^\\circ$, $\\angle APB + \\angle AOB = 180^\\circ$.",
  },
  {
    id: "pyq-2025-2",
    year: 2025,
    chapterNumber: 8,
    chapterName: "Introduction to Trigonometry",
    marks: 3,
    frequencyCount: 7,
    category: "Most Repeated",
    ncertSource: "NCERT Ch. 8, Ex 8.3 Q4(v)",
    question:
      "Prove that: $\\frac{\\cos A - \\sin A + 1}{\\cos A + \\sin A - 1} = \\csc A + \\cot A$, using the identity $\\csc^2 A = 1 + \\cot^2 A$.",
    solution:
      "**Step 1 (1M):** Divide numerator and denominator of LHS by $\\sin A$: $\\frac{\\cot A - 1 + \\csc A}{\\cot A + 1 - \\csc A}$.\n\n**Step 2 (1M):** Replace $1$ in the numerator with $(\\csc^2 A - \\cot^2 A) = (\\csc A - \\cot A)(\\csc A + \\cot A)$.\n\n**Step 3 (1M):** Factor out $(\\cot A + \\csc A)$: $\\frac{(\\cot A + \\csc A)(1 - \\csc A + \\cot A)}{\\cot A + 1 - \\csc A} = \\csc A + \\cot A = \\text{RHS}$.",
  },
  {
    id: "pyq-2024-1",
    year: 2024,
    chapterNumber: 4,
    chapterName: "Quadratic Equations",
    marks: 5,
    frequencyCount: 6,
    category: "Board PYQ",
    ncertSource: "NCERT Ch. 4, Ex 4.3 Word Problem",
    question:
      "A train travels $360\\text{ km}$ at a uniform speed. If the speed had been $5\\text{ km/h}$ more, it would have taken $1\\text{ hour}$ less for the same journey. Find the original speed of the train.",
    solution:
      "**Step 1 (1M):** Let speed $= x\\text{ km/h}$. Equation: $\\frac{360}{x} - \\frac{360}{x + 5} = 1$.\n\n**Step 2 (2M):** $360\\left(\\frac{5}{x(x+5)}\\right) = 1 \\implies x^2 + 5x - 1800 = 0$.\n\n**Step 3 (2M):** Factorise: $(x + 45)(x - 40) = 0 \\implies x = 40$ (rejecting $x = -45$). Speed $= 40\\text{ km/h}$.",
  },
  {
    id: "pyq-2023-1",
    year: 2023,
    chapterNumber: 9,
    chapterName: "Some Applications of Trigonometry",
    marks: 5,
    frequencyCount: 7,
    category: "Board PYQ",
    ncertSource: "NCERT Ch. 9, Ex 9.1 Q15",
    question:
      "A straight highway leads to the foot of a tower. A man standing at the top of the tower observes a car at an angle of depression of $30^\\circ$, which approaches the foot with uniform speed. Six seconds later, the angle of depression becomes $60^\\circ$. Find the time taken by the car to reach the foot of the tower from this point.",
    solution:
      "**Step 1 (1M):** Let tower height $= h$, speed $= v$. Distance $CD = 6v$ and remaining $DB = tv$.\n\n**Step 2 (2M):** In inner triangle, $\\tan 60^\\circ = \\frac{h}{DB} \\implies h = \\sqrt{3}\\,tv$. In outer triangle, $\\tan 30^\\circ = \\frac{h}{CD + DB} \\implies h\\sqrt{3} = 6v + tv$.\n\n**Step 3 (2M):** Substitute $h$: $3tv = 6v + tv \\implies 2t = 6 \\implies t = 3\\text{ seconds}$.",
  },
  {
    id: "pyq-2022-1",
    year: 2022,
    chapterNumber: 12,
    chapterName: "Surface Areas and Volumes",
    marks: 3,
    frequencyCount: 6,
    category: "Board PYQ",
    ncertSource: "NCERT Ch. 12, Ex 12.1 Q9",
    question:
      "A wooden article was made by scooping out a hemisphere from each end of a solid cylinder. If the height of the cylinder is $10\\text{ cm}$ and its base radius is $3.5\\text{ cm}$, find the total surface area of the article.",
    solution:
      "**Step 1 (1M):** $\\text{TSA} = \\text{CSA of Cylinder} + 2 \\times \\text{CSA of Hemisphere}$.\n\n**Step 2 (2M):** $\\text{TSA} = 2\\pi rh + 2(2\\pi r^2) = 2\\pi r(h + 2r) = 2 \\times \\frac{22}{7} \\times 3.5 \\times (10 + 7) = 22 \\times 17 = 374\\text{ cm}^2$.",
  },
  {
    id: "pyq-2021-1",
    year: 2021,
    chapterNumber: 7,
    chapterName: "Coordinate Geometry",
    marks: 4,
    frequencyCount: 5,
    category: "Board PYQ",
    ncertSource: "NCERT Ch. 7, Ex 7.2 Q7",
    question:
      "Find the coordinates of a point $A$, where $AB$ is the diameter of a circle whose centre is $(2, -3)$ and $B$ is $(1, 4)$. Also find the point which divides $AB$ in the ratio $3:1$.",
    solution:
      "**Part 1 (2M):** Centre $O(2,-3)$ is midpoint of $AB$: $\\frac{x+1}{2} = 2 \\implies x = 3$; $\\frac{y+4}{2} = -3 \\implies y = -10$. So $A = (3, -10)$.\n\n**Part 2 (2M):** Point $P$ dividing $AB$ in $3:1$: $x_P = \\frac{3(1)+1(3)}{4} = \\frac{3}{2}$, $y_P = \\frac{3(4)+1(-10)}{4} = \\frac{1}{2}$. Thus $P(\\frac{3}{2}, \\frac{1}{2})$.",
  },
  {
    id: "pyq-2020-1",
    year: 2020,
    chapterNumber: 5,
    chapterName: "Arithmetic Progressions",
    marks: 3,
    frequencyCount: 6,
    category: "Board PYQ",
    ncertSource: "NCERT Ch. 5, Ex 5.2 Q17",
    question:
      "Find the $20^{\\text{th}}$ term from the last term of the AP: $3, 8, 13, \\dots, 253$.",
    solution:
      "**Method:** Reverse the AP so $a' = 253$ and $d' = -5$.\n\n$$a'_{20} = 253 + (20 - 1)(-5) = 253 - 95 = 158$$",
  },
  {
    id: "pyq-2019-1",
    year: 2019,
    chapterNumber: 2,
    chapterName: "Polynomials",
    marks: 3,
    frequencyCount: 5,
    category: "Board PYQ",
    ncertSource: "NCERT Ch. 2, Ex 2.2 Extension",
    question:
      "If $\\alpha$ and $\\beta$ are zeroes of $x^2 - 5x + 6$, form a quadratic polynomial whose zeroes are $\\frac{1}{\\alpha}$ and $\\frac{1}{\\beta}$.",
    solution:
      "From $x^2 - 5x + 6$, $\\alpha + \\beta = 5$ and $\\alpha\\beta = 6$.\n\nNew Sum $= \\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha+\\beta}{\\alpha\\beta} = \\frac{5}{6}$. New Product $= \\frac{1}{6}$.\n\nPolynomial $= k\\left(x^2 - \\frac{5}{6}x + \\frac{1}{6}\\right)$, taking $k=6$ gives $6x^2 - 5x + 1$.",
  },
  {
    id: "pyq-2018-1",
    year: 2018,
    chapterNumber: 3,
    chapterName: "Pair of Linear Equations in Two Variables",
    marks: 3,
    frequencyCount: 6,
    category: "Board PYQ",
    ncertSource: "NCERT Ch. 3, Ex 3.3 Q2",
    question:
      "A fraction becomes $\\frac{9}{11}$ if $2$ is added to both numerator and denominator. If $3$ is added to both numerator and denominator, it becomes $\\frac{5}{6}$. Find the fraction.",
    solution:
      "Let fraction be $\\frac{x}{y}$. Eq 1: $11(x+2) = 9(y+2) \\implies 11x - 9y = -4$. Eq 2: $6(x+3) = 5(y+3) \\implies 6x - 5y = -3$.\n\nEliminating $y$ gives $x = 7, y = 9$. Fraction is $\\frac{7}{9}$.",
  },
  {
    id: "pyq-2017-1",
    year: 2017,
    chapterNumber: 14,
    chapterName: "Probability",
    marks: 2,
    frequencyCount: 7,
    category: "Board PYQ",
    ncertSource: "NCERT Ch. 14, Ex 14.1 Q14",
    question:
      "From a well-shuffled pack of $52$ cards, the king, queen, and jack of clubs are removed. One card is drawn from the remaining cards. Find the probability of getting: (i) a heart, (ii) a king.",
    solution:
      "Remaining cards $= 52 - 3 = 49$.\n\n(i) Hearts untouched ($13$): $P(\\text{heart}) = \\frac{13}{49}$.\n\n(ii) Kings left $= 4 - 1 = 3$: $P(\\text{king}) = \\frac{3}{49}$.",
  },

  // Indirect & Competitive HOTS Questions
  {
    id: "hots-1",
    year: 2026,
    chapterNumber: 5,
    chapterName: "Arithmetic Progressions",
    marks: 5,
    frequencyCount: 4,
    category: "Indirect / Competitive",
    ncertSource: "NCERT Ch. 5 + Ch. 4 Bridge (Competency HOTS)",
    question:
      "The sum of the $4^{\\text{th}}$ and $8^{\\text{th}}$ terms of an AP is $24$, and the product of its $2^{\\text{nd}}$ and $6^{\\text{th}}$ terms is $80$ (with $d > 0$). Find the sum of the first $15$ terms of the AP.",
    solution:
      "**Step 1:** $a_4 + a_8 = 2a + 10d = 24 \\implies a + 5d = 12 \\implies a_6 = 12$!\n\n**Step 2:** Since $a_2 \\cdot a_6 = 80$ and $a_6 = 12$, wait: $a_2 = \\frac{80}{12} = \\frac{20}{3}$. Thus $4d = a_6 - a_2 = 12 - \\frac{20}{3} = \\frac{16}{3} \\implies d = \\frac{4}{3} > 0$.\n\n**Step 3:** $a = 12 - 5(\\frac{4}{3}) = \\frac{16}{3}$. Then $S_{15} = \\frac{15}{2}\\left[2(\\frac{16}{3}) + 14(\\frac{4}{3})\\right] = \\frac{15}{2}\\left[\\frac{88}{3}\\right] = 220$.",
  },
  {
    id: "hots-2",
    year: 2025,
    chapterNumber: 10,
    chapterName: "Circles",
    marks: 5,
    frequencyCount: 5,
    category: "Indirect / Competitive",
    ncertSource: "NCERT Ch. 10, Ex 10.2 Q12 Pattern (Incircle + Heron)",
    question:
      "A circle is inscribed in a right-angled $\\triangle ABC$ with $\\angle B = 90^\\circ$, $AB = 8\\text{ cm}$, and $BC = 6\\text{ cm}$. Find the radius $r$ of the incircle without using Heron's formula.",
    solution:
      "**Step 1:** By Pythagoras, $AC = \\sqrt{8^2 + 6^2} = 10\\text{ cm}$.\n\n**Step 2:** Let tangents touch $AB, BC, AC$ at $P, Q, R$. Since $\\angle B = 90^\\circ$ and $OP \\perp AB, OQ \\perp BC$ with $OP=OQ=r$, $OPBQ$ is a square $\\implies BP = BQ = r$.\n\n**Step 3:** By Theorem 10.2, $AP = AR = 8 - r$ and $CQ = CR = 6 - r$. Since $AR + CR = AC$, $(8-r) + (6-r) = 10 \\implies 14 - 2r = 10 \\implies r = 2\\text{ cm}$.",
  },
  {
    id: "hots-3",
    year: 2026,
    chapterNumber: 8,
    chapterName: "Introduction to Trigonometry",
    marks: 3,
    frequencyCount: 4,
    category: "Indirect / Competitive",
    ncertSource: "NCERT Ch. 8 + Ch. 4 Quadratic Bridge",
    question:
      "If $\\sin\\theta + \\cos\\theta = \\sqrt{3}$, then prove that $\\tan\\theta + \\cot\\theta = 1$.",
    solution:
      "**Step 1:** Square $\\sin\\theta + \\cos\\theta = \\sqrt{3}$: $\\sin^2\\theta + \\cos^2\\theta + 2\\sin\\theta\\cos\\theta = 3 \\implies 1 + 2\\sin\\theta\\cos\\theta = 3 \\implies \\sin\\theta\\cos\\theta = 1$.\n\n**Step 2:** $\\tan\\theta + \\cot\\theta = \\frac{\\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{\\sin\\theta} = \\frac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\frac{1}{1} = 1$.",
  },
  {
    id: "hots-4",
    year: 2025,
    chapterNumber: 7,
    chapterName: "Coordinate Geometry",
    marks: 3,
    frequencyCount: 4,
    category: "Indirect / Competitive",
    ncertSource: "NCERT Ch. 7 + Ch. 6 Similarity Bridge",
    question:
      "The line segment joining $A(2, 3)$ and $B(6, -5)$ is intersected by the $x$-axis at $P$. Without finding the coordinates of $P$ first, determine the ratio $AP : PB$ and then verify the coordinates of $P$.",
    solution:
      "**Step 1:** Since $P$ lies on the $x$-axis, its $y$-coordinate is $0$. Let ratio be $k : 1$.\n\n**Step 2:** By Section Formula on $y$: $\\frac{k(-5) + 1(3)}{k + 1} = 0 \\implies 5k = 3 \\implies k = \\frac{3}{5}$. So ratio $AP:PB = 3 : 5$.\n\n**Step 3:** Now $x_P = \\frac{3(6) + 5(2)}{3 + 5} = \\frac{28}{8} = \\frac{7}{2}$. Hence $P = (3.5, 0)$.",
  },

  // 2027 Predicted Question Bank
  {
    id: "pred-2027-1",
    year: 2027,
    chapterNumber: 6,
    chapterName: "Triangles",
    marks: 5,
    frequencyCount: 8,
    category: "Predicted 2027",
    ncertSource: "NCERT Ch. 6, Ex 6.3 Q14 Pattern",
    question:
      "Sides $AB$ and $AC$ and median $AD$ of $\\triangle ABC$ are respectively proportional to sides $PQ$ and $PR$ and median $PM$ of $\\triangle PQR$. Prove that $\\triangle ABC \\sim \\triangle PQR$.",
    solution:
      "**Construction:** Extend $AD$ to $E$ such that $AD = DE$ and join $CE$; extend $PM$ to $N$ with $PM = MN$ and join $RN$.\n\n**Step 1:** $ABEC$ and $PQNR$ are parallelograms (diagonals bisect each other), so $CE = AB$ and $RN = PQ$.\n\n**Step 2:** $\\frac{AB}{PQ} = \\frac{AC}{PR} = \\frac{2AD}{2PM} \\implies \\frac{CE}{RN} = \\frac{AC}{PR} = \\frac{AE}{PN}$, giving $\\triangle ACE \\sim \\triangle PRN$ (SSS) $\\implies \\angle CAE = \\angle RPN$.\n\n**Step 3:** Similarly $\\angle BAE = \\angle QPN \\implies \\angle A = \\angle P$, so $\\triangle ABC \\sim \\triangle PQR$ by SAS.",
  },
  {
    id: "pred-2027-2",
    year: 2027,
    chapterNumber: 4,
    chapterName: "Quadratic Equations",
    marks: 3,
    frequencyCount: 7,
    category: "Predicted 2027",
    ncertSource: "NCERT Ch. 4, Ex 4.3 Equal Roots",
    question:
      "If the equation $(1 + m^2)x^2 + 2mcx + (c^2 - a^2) = 0$ has equal roots, prove that $c^2 = a^2(1 + m^2)$.",
    solution:
      "Here $A = 1+m^2$, $B = 2mc$, $C = c^2 - a^2$. Equal roots $\\implies B^2 - 4AC = 0$.\n\n$(2mc)^2 - 4(1+m^2)(c^2-a^2) = 0 \\implies m^2c^2 - (c^2 - a^2 + m^2c^2 - m^2a^2) = 0$.\n\nSimplifying: $-c^2 + a^2 + m^2a^2 = 0 \\implies c^2 = a^2(1 + m^2)$.",
  },
  {
    id: "pred-2027-3",
    year: 2027,
    chapterNumber: 12,
    chapterName: "Surface Areas and Volumes",
    marks: 4,
    frequencyCount: 6,
    category: "Predicted 2027",
    ncertSource: "NCERT Ch. 12, Ex 12.2 Q5 Competency Case",
    question:
      "A gulab jamun contains sugar syrup up to about $30\\%$ of its volume. A single piece is shaped like a cylinder of length $5\\text{ cm}$ and diameter $2.8\\text{ cm}$ with two hemispherical ends. Find the total syrup in $45$ such gulab jamuns.",
    solution:
      "**Step 1:** Radius $r = 1.4\\text{ cm}$. Length of cylindrical part $h = 5 - 2(1.4) = 2.2\\text{ cm}$.\n\n**Step 2:** Volume of $1$ piece $= \\pi r^2 h + \\frac{4}{3}\\pi r^3 = \\pi r^2\\left(h + \\frac{4}{3}r\\right) = \\frac{22}{7}(1.4)^2\\left(2.2 + \\frac{5.6}{3}\\right) = 6.16 \\times \\frac{12.2}{3} = 25.05\\text{ cm}^3$.\n\n**Step 3:** Syrup in $45$ pieces $= 45 \\times 25.05 \\times 0.30 \\approx 338\\text{ cm}^3$.",
  },
  {
    id: "pred-2027-4",
    year: 2027,
    chapterNumber: 1,
    chapterName: "Real Numbers",
    marks: 2,
    frequencyCount: 7,
    category: "Predicted 2027",
    ncertSource: "NCERT Ch. 1, Ex 1.1 Application",
    question:
      "Find the largest number which divides $70$ and $125$, leaving remainders $5$ and $8$ respectively.",
    solution:
      "Required number divides $(70 - 5) = 65$ and $(125 - 8) = 117$ exactly.\n\n$65 = 5 \\times 13$ and $117 = 3^2 \\times 13$. Hence $\\text{HCF}(65, 117) = 13$.",
  },
];
