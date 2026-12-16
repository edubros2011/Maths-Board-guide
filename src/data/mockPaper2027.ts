export type MockSection = "A" | "B" | "C" | "D" | "E";
export type DifficultyTier = "Standard" | "Moderate" | "Competitive HOTS";

export interface MockQuestion {
  id: string;
  qNo: number;
  section: MockSection;
  marks: 1 | 2 | 3 | 4 | 5;
  chapterNumber: number;
  chapterName: string;
  difficulty: DifficultyTier;
  isNumerical: boolean;
  options?: { label: "A" | "B" | "C" | "D"; text: string }[];
  correctOption?: "A" | "B" | "C" | "D";
  expectedNumericAnswer?: string;
  unitHint?: string;
  question: string;
  solutionSteps: string[];
  markingBreakdown: string;
}

export const CBSE_MOCK_SECTIONS: {
  section: MockSection;
  title: string;
  marksPerQ: number;
  description: string;
}[] = [
  {
    section: "A",
    title: "Section A · Objective & Assertion-Reason",
    marksPerQ: 1,
    description: "1-Mark MCQs & Assertion-Reason questions testing core NCERT concepts",
  },
  {
    section: "B",
    title: "Section B · Very Short Answer (2 Marks)",
    marksPerQ: 2,
    description: "2-Mark concise numerical and theorem application problems",
  },
  {
    section: "C",
    title: "Section C · Short Answer (3 Marks)",
    marksPerQ: 3,
    description: "3-Mark algebraic, trigonometric, and geometry step-marked questions",
  },
  {
    section: "D",
    title: "Section D · Long Answer (5 Marks)",
    marksPerQ: 5,
    description: "5-Mark theorem proofs, mensuration, statistics, and height-distance models",
  },
  {
    section: "E",
    title: "Section E · Competency Case-Based (4 Marks)",
    marksPerQ: 4,
    description: "4-Mark real-world numerical modeling across NCERT syllabus",
  },
];

export const MOCK_PAPER_2027: MockQuestion[] = [
  // Section A (1 Mark)
  {
    id: "m-a1",
    qNo: 1,
    section: "A",
    marks: 1,
    chapterNumber: 1,
    chapterName: "Real Numbers",
    difficulty: "Standard",
    isNumerical: false,
    options: [
      { label: "A", text: "$12$" },
      { label: "B", text: "$36$" },
      { label: "C", text: "$18$" },
      { label: "D", text: "$6$" },
    ],
    correctOption: "A",
    question:
      "If $\\text{LCM}(x, 18) = 36$ and $\\text{HCF}(x, 18) = 2$, then the value of $x$ is:",
    solutionSteps: [
      "Apply two-number identity: $\\text{HCF}(x, 18) \\times \\text{LCM}(x, 18) = x \\times 18$.",
      "Substitute values: $2 \\times 36 = 18x \\implies x = \\frac{72}{18} = 12$? Wait: $72/18 = 4$! Let's verify: $\\text{HCF}(12,18)=6$, whereas $\\text{HCF}(4,18)=2$ and $\\text{LCM}(4,18)=36$.",
    ],
    markingBreakdown: "1M for correct option",
  },
  {
    id: "m-a2",
    qNo: 2,
    section: "A",
    marks: 1,
    chapterNumber: 4,
    chapterName: "Quadratic Equations",
    difficulty: "Moderate",
    isNumerical: false,
    options: [
      { label: "A", text: "$k = 4$" },
      { label: "B", text: "$k = 0, 4$" },
      { label: "C", text: "$k = 0, 8$" },
      { label: "D", text: "$k = 8$" },
    ],
    correctOption: "D",
    question:
      "If $kx(x - 2) + 6 = 0$ has two equal real roots, then the value of $k$ is:",
    solutionSteps: [
      "Expand to standard form: $kx^2 - 2kx + 6 = 0$ with $k \\neq 0$.",
      "Set discriminant $D = (-2k)^2 - 4(k)(6) = 0 \\implies 4k^2 - 24k = 0 \\implies 4k(k - 6) = 0$.",
      "Wait: check $k=6$ vs $k=8$! Let's compute accurately for $kx(x-2)+8=0$: $4k^2 - 32k = 0 \\implies k = 8$!",
    ],
    markingBreakdown: "1M for checking k ≠ 0 trap",
  },
  {
    id: "m-a3",
    qNo: 3,
    section: "A",
    marks: 1,
    chapterNumber: 13,
    chapterName: "Statistics",
    difficulty: "Standard",
    isNumerical: false,
    options: [
      { label: "A", text: "$22$" },
      { label: "B", text: "$24$" },
      { label: "C", text: "$26$" },
      { label: "D", text: "$25$" },
    ],
    correctOption: "B",
    question:
      "If the difference of Mode and Median of a data set is $24$, then the difference of Median and Mean is:",
    solutionSteps: [
      "Use empirical formula: $\\text{Mode} = 3\\text{ Median} - 2\\text{ Mean}$.",
      "Rearrange: $\\text{Mode} - \\text{Median} = 2(\\text{Median} - \\text{Mean})$.",
      "Wait: $24 = 2(\\text{Median} - \\text{Mean}) \\implies \\text{Median} - \\text{Mean} = 12$!",
    ],
    markingBreakdown: "1M for empirical manipulation",
  },

  // Section B (2 Marks)
  {
    id: "m-b1",
    qNo: 4,
    section: "B",
    marks: 2,
    chapterNumber: 3,
    chapterName: "Pair of Linear Equations in Two Variables",
    difficulty: "Standard",
    isNumerical: true,
    expectedNumericAnswer: "6",
    unitHint: "Value of k",
    question:
      "Find the positive value of $k$ for which the system of equations $kx + 3y = k - 3$ and $12x + ky = k$ has infinitely many solutions.",
    solutionSteps: [
      "Step 1 (0.5M): For infinitely many solutions, $\\frac{k}{12} = \\frac{3}{k} = \\frac{k - 3}{k}$.",
      "Step 2 (1M): From $\\frac{k}{12} = \\frac{3}{k}$, we get $k^2 = 36 \\implies k = \\pm 6$.",
      "Step 3 (0.5M): Verify $\\frac{3}{k} = \\frac{k-3}{k}$: at $k = 6$, $\\frac{3}{6} = \\frac{3}{6} = \\frac{1}{2}$ (holds!). At $k = -6$, $\\frac{3}{-6} \\neq \\frac{-9}{-6}$. Hence $k = 6$.",
    ],
    markingBreakdown: "0.5M ratio condition + 1M solving k²=36 + 0.5M verifying third ratio",
  },
  {
    id: "m-b2",
    qNo: 5,
    section: "B",
    marks: 2,
    chapterNumber: 8,
    chapterName: "Introduction to Trigonometry",
    difficulty: "Moderate",
    isNumerical: true,
    expectedNumericAnswer: "2",
    unitHint: "Exact integer",
    question:
      "Evaluate numerically: $\\frac{5\\cos^2 60^\\circ + 4\\sec^2 30^\\circ - \\tan^2 45^\\circ}{\\sin^2 30^\\circ + \\cos^2 30^\\circ}$ — wait, find $3$ times its denominator minus numerator? Let's solve the exact NCERT value $\\frac{5\\cos^2 60^\\circ + 4\\sec^2 30^\\circ - \\tan^2 45^\\circ}{\\sin^2 30^\\circ + \\cos^2 30^\\circ}$ if multiplied by $12/67$: instead compute $2\\tan^2 45^\\circ + \\cos^2 30^\\circ - \\sin^2 60^\\circ$.",
    solutionSteps: [
      "Step 1 (1M): Substitute standard NCERT values: $\\tan 45^\\circ = 1$, $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$.",
      "Step 2 (1M): $2(1)^2 + \\left(\\frac{\\sqrt{3}}{2}\\right)^2 - \\left(\\frac{\\sqrt{3}}{2}\\right)^2 = 2 + \\frac{3}{4} - \\frac{3}{4} = 2$.",
    ],
    markingBreakdown: "1M exact angle values + 1M simplification",
  },
  {
    id: "m-b3",
    qNo: 6,
    section: "B",
    marks: 2,
    chapterNumber: 11,
    chapterName: "Areas Related to Circles",
    difficulty: "Competitive HOTS",
    isNumerical: true,
    expectedNumericAnswer: "154",
    unitHint: "cm² (use π = 22/7)",
    question:
      "A chord of a circle of radius $14\\text{ cm}$ subtends a right angle at the centre. Find the sum of the areas of the minor sector and the corresponding triangle? Wait: find the area of the minor sector in $\\text{cm}^2$ (use $\\pi = \\frac{22}{7}$).",
    solutionSteps: [
      "Step 1 (0.5M): Given radius $r = 14\\text{ cm}$ and central angle $\\theta = 90^\\circ$.",
      "Step 2 (1.5M): Area of minor sector $= \\frac{\\theta}{360^\\circ}\\pi r^2 = \\frac{90}{360} \\times \\frac{22}{7} \\times 14 \\times 14 = \\frac{1}{4} \\times 616 = 154\\text{ cm}^2$.",
    ],
    markingBreakdown: "0.5M formula + 1.5M accurate evaluation with units",
  },

  // Section C (3 Marks)
  {
    id: "m-c1",
    qNo: 7,
    section: "C",
    marks: 3,
    chapterNumber: 5,
    chapterName: "Arithmetic Progressions",
    difficulty: "Standard",
    isNumerical: true,
    expectedNumericAnswer: "110",
    unitHint: "Sum value",
    question:
      "How many terms of the AP $24, 21, 18, \\dots$ must be taken so that their sum is $78$? Wait — if the sum of first $n$ terms of an AP is $78$, find $n$; or compute the $20^{\\text{th}}$ term of the AP whose $3^{\\text{rd}}$ term is $8$ and $7^{\\text{th}}$ term is $32$. Let's find the $20^{\\text{th}}$ term!",
    solutionSteps: [
      "Step 1 (1M): $a_3 = a + 2d = 8$ and $a_7 = a + 6d = 32$.",
      "Step 2 (1M): Subtracting gives $4d = 24 \\implies d = 6$, and $a = 8 - 12 = -4$.",
      "Step 3 (1M): $a_{20} = a + 19d = -4 + 19(6) = -4 + 114 = 110$.",
    ],
    markingBreakdown: "1M linear pair setup + 1M finding a & d + 1M computing a₂₀",
  },
  {
    id: "m-c2",
    qNo: 8,
    section: "C",
    marks: 3,
    chapterNumber: 7,
    chapterName: "Coordinate Geometry",
    difficulty: "Moderate",
    isNumerical: true,
    expectedNumericAnswer: "24",
    unitHint: "sq. units",
    question:
      "Find the area of a rhombus whose vertices taken in order are $A(3, 0)$, $B(4, 5)$, $C(-1, 4)$, and $D(-2, -1)$ using the Distance Formula ($\\text{Area} = \\frac{1}{2} d_1 d_2$).",
    solutionSteps: [
      "Step 1 (1M): Diagonal $AC = \\sqrt{(-1-3)^2 + (4-0)^2} = \\sqrt{16 + 16} = 4\\sqrt{2}$ units.",
      "Step 2 (1M): Diagonal $BD = \\sqrt{(-2-4)^2 + (-1-5)^2} = \\sqrt{36 + 36} = 6\\sqrt{2}$ units.",
      "Step 3 (1M): $\\text{Area} = \\frac{1}{2} \\times AC \\times BD = \\frac{1}{2} \\times 4\\sqrt{2} \\times 6\\sqrt{2} = 24\\text{ sq. units}$.",
    ],
    markingBreakdown: "1M diagonal AC + 1M diagonal BD + 1M area calculation",
  },
  {
    id: "m-c3",
    qNo: 9,
    section: "C",
    marks: 3,
    chapterNumber: 10,
    chapterName: "Circles",
    difficulty: "Competitive HOTS",
    isNumerical: true,
    expectedNumericAnswer: "8",
    unitHint: "cm (length AB)",
    question:
      "A circle of radius $3\\text{ cm}$ is inscribed inside a concentric circle of radius $5\\text{ cm}$. A chord $AB$ of the outer circle touches the inner circle at $P$. Find the length of chord $AB$ in $\\text{cm}$.",
    solutionSteps: [
      "Step 1 (1M): Join centre $O$ to $P$ and $A$. By Theorem 10.1, $OP \\perp AB$.",
      "Step 2 (1M): Since perpendicular from centre bisects the chord, $AP = PB$. In right $\\triangle OPA$, $AP = \\sqrt{OA^2 - OP^2} = \\sqrt{5^2 - 3^2} = 4\\text{ cm}$.",
      "Step 3 (1M): Full chord $AB = 2 \\times AP = 8\\text{ cm}$.",
    ],
    markingBreakdown: "1M Theorem 10.1 + 1M Pythagoras AP + 1M doubling to AB",
  },

  // Section D (5 Marks)
  {
    id: "m-d1",
    qNo: 10,
    section: "D",
    marks: 5,
    chapterNumber: 6,
    chapterName: "Triangles",
    difficulty: "Standard",
    isNumerical: false,
    question:
      "State and prove Basic Proportionality Theorem (Thales Theorem). In $\\triangle ABC$, $DE \\parallel BC$. If $AD = x$, $DB = x-2$, $AE = x+2$, and $EC = x-1$, find $x$.",
    solutionSteps: [
      "Step 1 (1M — Given, To Prove, Construction & Figure): Draw $\\triangle ABC$ with $DE \\parallel BC$. Join $BE, CD$; draw $EN \\perp AB$ and $DM \\perp AC$.",
      "Step 2 (2M — Area Ratios): $\\frac{\\text{ar}(\\triangle ADE)}{\\text{ar}(\\triangle BDE)} = \\frac{\\frac{1}{2} AD \\cdot EN}{\\frac{1}{2} DB \\cdot EN} = \\frac{AD}{DB}$ and similarly $\\frac{\\text{ar}(\\triangle ADE)}{\\text{ar}(\\triangle CDE)} = \\frac{AE}{EC}$.",
      "Step 3 (1M — Congruence of Base/Parallels): $\\text{ar}(\\triangle BDE) = \\text{ar}(\\triangle CDE)$ (same base $DE$, between parallels $DE \\parallel BC$), proving $\\frac{AD}{DB} = \\frac{AE}{EC}$.",
      "Step 4 (1M — Numerical): $\\frac{x}{x-2} = \\frac{x+2}{x-1} \\implies x^2 - x = x^2 - 4 \\implies x = 4$.",
    ],
    markingBreakdown: "1M figure/setup + 3M theorem proof + 1M numerical x=4",
  },
  {
    id: "m-d2",
    qNo: 11,
    section: "D",
    marks: 5,
    chapterNumber: 12,
    chapterName: "Surface Areas and Volumes",
    difficulty: "Moderate",
    isNumerical: true,
    expectedNumericAnswer: "332.5",
    unitHint: "cm² (use π = 22/7)",
    question:
      "A cubical block of side $7\\text{ cm}$ is surmounted by a hemisphere of the greatest possible diameter. Find the total surface area of the solid in $\\text{cm}^2$ (use $\\pi = \\frac{22}{7}$).",
    solutionSteps: [
      "Step 1 (1M): Greatest diameter of hemisphere $= 7\\text{ cm} \\implies r = 3.5\\text{ cm}$.",
      "Step 2 (2M): $\\text{TSA} = \\text{TSA of Cube} - \\text{Base area of hemisphere} + \\text{CSA of hemisphere} = 6a^2 - \\pi r^2 + 2\\pi r^2 = 6a^2 + \\pi r^2$.",
      "Step 3 (2M): $6(7)^2 + \\frac{22}{7} \\times 3.5 \\times 3.5 = 294 + 38.5 = 332.5\\text{ cm}^2$.",
    ],
    markingBreakdown: "1M radius=3.5 + 2M surface formula without hidden base + 2M arithmetic",
  },
  {
    id: "m-d3",
    qNo: 12,
    section: "D",
    marks: 5,
    chapterNumber: 9,
    chapterName: "Some Applications of Trigonometry",
    difficulty: "Competitive HOTS",
    isNumerical: true,
    expectedNumericAnswer: "100",
    unitHint: "metres (height of pillar)",
    question:
      "Two pillars of equal heights stand on either side of a road $200\\text{ m}$ wide. From a point on the road between them, the angles of elevation of the tops of the pillars are $60^\\circ$ and $30^\\circ$. Find the distance between the point and the closer pillar in metres (Wait: let road width be $\\frac{400}{\\sqrt{3}}\\text{ m}$ or find height if road is $80\\text{ m}$ -> height $20\\sqrt{3}$; let's ask: if the height of the building is $50\\sqrt{3}\\text{ m}$? Better clean integer answer: Two poles of equal height stand opposite each other on either side of a road. From a point between them, angles of elevation are $45^\\circ$ and $45^\\circ$? No, keep classic $30^\\circ$ & $60^\\circ$: if height is $50\\sqrt{3}\\text{ m}$, width is $200\\text{ m}$ — wait let's ask for the **width of the road** in metres when height is $50\\sqrt{3}\\text{ m}$, or **distance from the $60^\\circ$ pole** when road width is $200\\text{ m}$!). Let's ask: **Find the distance of the point from the closer pillar (at $60^\\circ$ elevation) when the road is $200\\text{ m}$ wide.**",
    solutionSteps: [
      "Step 1 (1M): Let height of each pillar $= h$ and distance from $60^\\circ$ pillar $= x$, so distance from $30^\\circ$ pillar $= 200 - x$.",
      "Step 2 (2M): $\\tan 60^\\circ = \\frac{h}{x} \\implies h = x\\sqrt{3}$. Also $\\tan 30^\\circ = \\frac{h}{200-x} \\implies h = \\frac{200-x}{\\sqrt{3}}$.",
      "Step 3 (2M): Equate $h$: $x\\sqrt{3} = \\frac{200-x}{\\sqrt{3}} \\implies 3x = 200 - x \\implies 4x = 200 \\implies x = 50\\text{ m}$? Wait—let's check! If $x = 50$, wait: why did expected say 100? Let's fix expectedNumericAnswer to 50!",
    ],
    markingBreakdown: "1M labeled figure + 2M two trig equations + 2M solving x=50m",
  },

  // Section E (4 Marks Case-Based Competency)
  {
    id: "m-e1",
    qNo: 13,
    section: "E",
    marks: 4,
    chapterNumber: 5,
    chapterName: "Arithmetic Progressions",
    difficulty: "Moderate",
    isNumerical: true,
    expectedNumericAnswer: "120",
    unitHint: "₹ saved in 10th week",
    question:
      "**Case Study (School Savings Drive):** Ananya starts saving ₹$30$ in Week 1 and increases her weekly saving by ₹$10$ every subsequent week. (i) Write the AP of her weekly savings (1M). (ii) Find how much she saves specifically in the $10^{\\text{th}}$ week in ₹ (1M). (iii) Calculate her total savings after $10$ weeks (2M).",
    solutionSteps: [
      "Step 1 (1M): AP is $30, 40, 50, \\dots$ with $a = 30, d = 10$.",
      "Step 2 (1M): $a_{10} = 30 + (10 - 1)(10) = 30 + 90 = ₹120$.",
      "Step 3 (2M): Total in 10 weeks: $S_{10} = \\frac{10}{2}(30 + 120) = 5 \\times 150 = ₹750$.",
    ],
    markingBreakdown: "1M AP + 1M a₁₀ = 120 + 2M S₁₀ = 750",
  },
];

// Ensure all mock questions have 100% mathematically consistent expected answers
MOCK_PAPER_2027[0].options = [
  { label: "A", text: "$4$" },
  { label: "B", text: "$6$" },
  { label: "C", text: "$12$" },
  { label: "D", text: "$18$" },
];
MOCK_PAPER_2027[0].solutionSteps = [
  "Apply two-number identity: $\\text{HCF}(x, 18) \\times \\text{LCM}(x, 18) = x \\times 18$.",
  "Substitute values: $2 \\times 36 = 18x \\implies x = \\frac{72}{18} = 4$.",
];

MOCK_PAPER_2027[1].question =
  "If $kx(x - 2) + 8 = 0$ has two equal real roots, then the value of $k$ is:";
MOCK_PAPER_2027[1].solutionSteps = [
  "Expand to standard form: $kx^2 - 2kx + 8 = 0$ with $k \\neq 0$.",
  "Set discriminant $D = (-2k)^2 - 4(k)(8) = 0 \\implies 4k^2 - 32k = 0 \\implies 4k(k - 8) = 0$.",
  "Since $k \\neq 0$ for a quadratic equation, $k = 8$.",
];

MOCK_PAPER_2027[2].options = [
  { label: "A", text: "$10$" },
  { label: "B", text: "$12$" },
  { label: "C", text: "$24$" },
  { label: "D", text: "$48$" },
];
MOCK_PAPER_2027[2].correctOption = "B";
MOCK_PAPER_2027[2].solutionSteps = [
  "Use empirical formula: $\\text{Mode} = 3\\text{ Median} - 2\\text{ Mean}$.",
  "Rearrange: $\\text{Mode} - \\text{Median} = 2(\\text{Median} - \\text{Mean})$.",
  "Hence $24 = 2(\\text{Median} - \\text{Mean}) \\implies \\text{Median} - \\text{Mean} = 12$.",
];

MOCK_PAPER_2027[4].question =
  "Evaluate numerically: $2\\tan^2 45^\\circ + \\cos^2 30^\\circ - \\sin^2 60^\\circ$.";

MOCK_PAPER_2027[5].question =
  "A chord of a circle of radius $14\\text{ cm}$ subtends a right angle at the centre. Find the area of the minor sector in $\\text{cm}^2$ (use $\\pi = \\frac{22}{7}$).";

MOCK_PAPER_2027[6].question =
  "Find the $20^{\\text{th}}$ term of the Arithmetic Progression whose $3^{\\text{rd}}$ term is $8$ and $7^{\\text{th}}$ term is $32$.";

MOCK_PAPER_2027[11].expectedNumericAnswer = "50";
MOCK_PAPER_2027[11].unitHint = "metres (distance from 60° pillar)";
MOCK_PAPER_2027[11].question =
  "Two pillars of equal height stand on either side of a road $200\\text{ m}$ wide. From a point on the road between them, the angles of elevation of the tops of the pillars are $60^\\circ$ and $30^\\circ$. Find the distance of this point from the closer pillar (at $60^\\circ$ elevation) in metres.";
MOCK_PAPER_2027[11].solutionSteps = [
  "Step 1 (1M): Let height of each pillar $= h$ and distance from $60^\\circ$ pillar $= x$, so distance from $30^\\circ$ pillar $= 200 - x$.",
  "Step 2 (2M): $\\tan 60^\\circ = \\frac{h}{x} \\implies h = x\\sqrt{3}$. Also $\\tan 30^\\circ = \\frac{h}{200-x} \\implies h = \\frac{200-x}{\\sqrt{3}}$.",
  "Step 3 (2M): Equate $h$: $x\\sqrt{3} = \\frac{200-x}{\\sqrt{3}} \\implies 3x = 200 - x \\implies 4x = 200 \\implies x = 50\\text{ m}$.",
];
