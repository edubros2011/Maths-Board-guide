// Verified 2017-2026 CBSE Class 10 Mathematics Decade Audit Dataset (553 coded slots across 16 papers)
// Derived directly from CBSE-Class-10-Mathematics-Decade-Audit__1__202c289c.html

export type AuditTrackCohort = 0 | 1 | 2; // 0 = Historical common, 1 = Standard (041), 2 = Basic (241)

export interface AuditRow {
  paper: string;
  year: string;
  set: string;
  question: number;
  marks: number;
  chapter: string;
  topic: string;
  cohort: AuditTrackCohort;
  kind: "annual" | "term1" | "term2";
}

export interface AuditPaperMeta {
  key: string;
  year: string;
  set: string;
  cohort: AuditTrackCohort;
  kind: "annual" | "term1" | "term2";
  origin: string;
  url: string;
  n: number;
  max: number;
  count: number;
  offered?: number;
  groups: number[][];
}

export const AUDIT_COHORT_LABELS = ["Historical common", "Standard (041)", "Basic (241)"] as const;

export const AUDIT_CHAPTER_NAMES: Record<string, string> = {
  "Ch01": "Real Numbers",
  "Ch02": "Polynomials",
  "Ch03": "Pair of Linear Equations",
  "Ch04": "Quadratic Equations",
  "Ch05": "Arithmetic Progressions",
  "Ch06": "Coordinate Geometry",
  "Ch07": "Triangles",
  "Ch08": "Circles",
  "Ch09": "Introduction to Trigonometry",
  "Ch10": "Applications of Trigonometry",
  "Ch11": "Areas Related to Circles",
  "Ch12": "Surface Areas and Volumes",
  "Ch13": "Statistics",
  "Ch14": "Probability",
  "OUT": "Outside current theory scope",
  "MIX": "Multiple chapters / scope"
};

// Maps Audit unit-order codes (Ch01-Ch14) to NCERT Textbook chapter numbers (1-14)
export const AUDIT_TO_NCERT_CHAPTER: Record<string, number> = {
  Ch01: 1,  // Real Numbers
  Ch02: 2,  // Polynomials
  Ch03: 3,  // Pair of Linear Equations
  Ch04: 4,  // Quadratic Equations
  Ch05: 5,  // Arithmetic Progressions
  Ch06: 7,  // Coordinate Geometry (NCERT Ch 7)
  Ch07: 6,  // Triangles (NCERT Ch 6)
  Ch08: 10, // Circles (NCERT Ch 10)
  Ch09: 8,  // Introduction to Trigonometry (NCERT Ch 8)
  Ch10: 9,  // Applications of Trigonometry (NCERT Ch 9)
  Ch11: 11, // Areas Related to Circles
  Ch12: 12, // Surface Areas and Volumes
  Ch13: 13, // Statistics
  Ch14: 14, // Probability
};

export const NCERT_TO_AUDIT_CHAPTER: Record<number, string> = Object.fromEntries(
  Object.entries(AUDIT_TO_NCERT_CHAPTER).map(([k, v]) => [v, k])
);

export const OFFICIAL_UNIT_WEIGHTAGE = [
  { unit: "Number Systems", marks: 6, chapters: ["Ch01"] },
  { unit: "Algebra", marks: 20, chapters: ["Ch02", "Ch03", "Ch04", "Ch05"] },
  { unit: "Coordinate Geometry", marks: 6, chapters: ["Ch06"] },
  { unit: "Geometry", marks: 15, chapters: ["Ch07", "Ch08"] },
  { unit: "Trigonometry", marks: 12, chapters: ["Ch09", "Ch10"] },
  { unit: "Mensuration", marks: 10, chapters: ["Ch11", "Ch12"] },
  { unit: "Statistics & Probability", marks: 11, chapters: ["Ch13", "Ch14"] },
] as const;

export const THINKING_SKILL_WEIGHTS = [
  { group: "Remembering / Understanding", standard041: 43, basic241: 60 },
  { group: "Applying", standard041: 19, basic241: 12 },
  { group: "Analysing / Evaluating / Creating", standard041: 18, basic241: 8 },
] as const;

export const SPECIMEN_SECTIONS_2027 = [
  { section: "A", range: "Q1–20", marks: 20, format: "18 MCQs + 2 Assertion–Reason (1M each)" },
  { section: "B", range: "Q21–25", marks: 10, format: "5 × 2 marks (Very Short Answer)" },
  { section: "C", range: "Q26–31", marks: 18, format: "6 × 3 marks (Short Answer)" },
  { section: "D", range: "Q32–35", marks: 20, format: "4 × 5 marks (Long Answer / Proofs)" },
  { section: "E", range: "Q36–38", marks: 12, format: "3 Case Studies × 4 marks (1 + 1 + 2)" },
] as const;

export interface RecurringFamily {
  id: string;
  family: string;
  auditChapter: string;
  commonYears: string[];
  standardYears: string[];
  basicYears: string[];
  references: string[];
  typicalMarks: string;
}

export const RECURRING_METHOD_FAMILIES: RecurringFamily[] = [
  {
    id: "rf-1",
    family: "Prime-factor HCF / LCM",
    auditChapter: "Ch01",
    commonYears: ["2018"],
    standardYears: ["2020", "2024", "2025", "2026"],
    basicYears: ["2020", "2023", "2024", "2025", "2026"],
    references: ["2026 Std Q1", "2026 Basic Q1", "2025 Std Q6"],
    typicalMarks: "1M / 2M / 3M",
  },
  {
    id: "rf-2",
    family: "Proof of irrationality",
    auditChapter: "Ch01",
    commonYears: ["2018", "2019"],
    standardYears: ["2023", "2024", "2025", "2026"],
    basicYears: ["2020", "2023", "2024", "2025", "2026"],
    references: ["2026 Std Q26", "2026 Basic Q29", "2025 Std Q29"],
    typicalMarks: "2M / 3M",
  },
  {
    id: "rf-3",
    family: "Polynomial zeros and coefficients",
    auditChapter: "Ch02",
    commonYears: ["2019"],
    standardYears: ["2020", "2023", "2024", "2025", "2026"],
    basicYears: ["2020", "2023", "2024", "2025", "2026"],
    references: ["2026 Std Q4", "2026 Std Q20", "2026 Std Q21"],
    typicalMarks: "1M / 2M / 3M",
  },
  {
    id: "rf-4",
    family: "Solve or interpret linear systems",
    auditChapter: "Ch03",
    commonYears: ["2018", "2019"],
    standardYears: ["2020", "2023", "2024", "2025", "2026"],
    basicYears: ["2020", "2023", "2025", "2026"],
    references: ["2026 Std Q5", "2026 Std Q32", "2026 Basic Q35"],
    typicalMarks: "1M / 3M / 5M",
  },
  {
    id: "rf-5",
    family: "Quadratic word-problem modelling",
    auditChapter: "Ch04",
    commonYears: ["2018", "2019"],
    standardYears: ["2020", "2023", "2024", "2025", "2026"],
    basicYears: ["2020", "2024", "2025", "2026"],
    references: ["2026 Std Q33", "2026 Basic Q36", "2025 Std Q34"],
    typicalMarks: "4M / 5M",
  },
  {
    id: "rf-6",
    family: "AP term or sum",
    auditChapter: "Ch05",
    commonYears: ["2017", "2018", "2019"],
    standardYears: ["2020", "2023", "2024", "2025", "2026"],
    basicYears: ["2020", "2023", "2024", "2025", "2026"],
    references: ["2026 Std Q6", "2026 Std Q36", "2026 Basic Q7"],
    typicalMarks: "1M / 4M / 5M",
  },
  {
    id: "rf-7",
    family: "Section formula and midpoint",
    auditChapter: "Ch06",
    commonYears: ["2018", "2019"],
    standardYears: ["2020", "2023", "2024", "2025", "2026"],
    basicYears: ["2020", "2023", "2025"],
    references: ["2026 Std Q27", "2025 Std Q28", "2025 Basic Q6"],
    typicalMarks: "1M / 2M / 3M",
  },
  {
    id: "rf-8",
    family: "Triangle similarity and BPT",
    auditChapter: "Ch07",
    commonYears: ["2019"],
    standardYears: ["2020", "2023", "2024", "2025", "2026"],
    basicYears: ["2020", "2023", "2024", "2025", "2026"],
    references: ["2026 Std Q7", "2026 Std Q22", "2026 Std Q34"],
    typicalMarks: "1M / 2M / 5M",
  },
  {
    id: "rf-9",
    family: "Tangents to circles",
    auditChapter: "Ch08",
    commonYears: ["2017", "2018", "2019"],
    standardYears: ["2020", "2023", "2024", "2025", "2026"],
    basicYears: ["2020", "2023", "2024", "2025", "2026"],
    references: ["2026 Std Q12", "2026 Std Q13", "2026 Std Q25"],
    typicalMarks: "1M / 2M / 3M",
  },
  {
    id: "rf-10",
    family: "Trigonometric identity",
    auditChapter: "Ch09",
    commonYears: ["2018", "2019"],
    standardYears: ["2023", "2024", "2025", "2026"],
    basicYears: ["2020", "2023", "2024", "2025", "2026"],
    references: ["2026 Std Q10", "2026 Std Q28", "2026 Basic Q28"],
    typicalMarks: "1M / 3M",
  },
  {
    id: "rf-11",
    family: "Heights and distances",
    auditChapter: "Ch10",
    commonYears: ["2017", "2018", "2019"],
    standardYears: ["2020", "2023", "2024", "2025", "2026"],
    basicYears: ["2020", "2023", "2024", "2025", "2026"],
    references: ["2026 Std Q11", "2026 Std Q37", "2026 Basic Q34"],
    typicalMarks: "4M / 5M",
  },
  {
    id: "rf-12",
    family: "Sectors, segments, and arc lengths",
    auditChapter: "Ch11",
    commonYears: ["2017", "2018"],
    standardYears: ["2020", "2023", "2024", "2025", "2026"],
    basicYears: ["2020", "2024", "2025", "2026"],
    references: ["2026 Std Q14", "2026 Std Q15", "2026 Std Q38"],
    typicalMarks: "1M / 4M / 5M",
  },
  {
    id: "rf-13",
    family: "Combined solids and volume",
    auditChapter: "Ch12",
    commonYears: ["2017", "2018", "2019"],
    standardYears: ["2020", "2023", "2024", "2025", "2026"],
    basicYears: ["2023", "2024", "2025", "2026"],
    references: ["2026 Std Q16", "2026 Std Q30", "2026 Basic Q3"],
    typicalMarks: "1M / 3M / 5M",
  },
  {
    id: "rf-14",
    family: "Grouped-data averages",
    auditChapter: "Ch13",
    commonYears: ["2018", "2019"],
    standardYears: ["2020", "2023", "2024", "2025", "2026"],
    basicYears: ["2020", "2023", "2024", "2025", "2026"],
    references: ["2026 Std Q17", "2026 Std Q35", "2026 Basic Q8"],
    typicalMarks: "1M / 4M / 5M",
  },
  {
    id: "rf-15",
    family: "Dice, cards, and complements",
    auditChapter: "Ch14",
    commonYears: ["2017", "2018", "2019"],
    standardYears: ["2020", "2023", "2024", "2025", "2026"],
    basicYears: ["2020", "2023", "2024", "2025", "2026"],
    references: ["2026 Std Q18", "2026 Std Q31", "2026 Basic Q9"],
    typicalMarks: "1M / 2M / 3M",
  },
];

export const AUDIT_PAPERS: Record<string, AuditPaperMeta> = {
  "20B": {
    "url": "https://www.cbse.gov.in/curric~1/qpms2020/qp_10/Mathematics%20%28Basic%29.zip",
    "cohort": 2,
    "kind": "annual",
    "origin": "CBSE main-paper archive",
    "n": 40,
    "groups": [
      [
        20,
        1
      ],
      [
        26,
        2
      ],
      [
        34,
        3
      ],
      [
        40,
        4
      ]
    ],
    "key": "20B",
    "year": "2020",
    "set": "430/1/1",
    "max": 80,
    "count": 40
  },
  "23B": {
    "url": "https://www.cbse.gov.in/cbsenew/question-paper/2023/X/MATHEMATICS_BASIC.zip",
    "cohort": 2,
    "kind": "annual",
    "origin": "CBSE main-paper archive",
    "key": "23B",
    "year": "2023",
    "set": "430/1/1",
    "groups": [
      [
        20,
        1
      ],
      [
        25,
        2
      ],
      [
        31,
        3
      ],
      [
        35,
        5
      ],
      [
        38,
        4
      ]
    ],
    "n": 38,
    "max": 80,
    "count": 38
  },
  "17C": {
    "url": "https://www.cbse.gov.in/curric~1/qpms2017/qp1017/delhi/maths.rar",
    "cohort": 0,
    "kind": "annual",
    "origin": "CBSE Delhi archive",
    "n": 31,
    "groups": [
      [
        4,
        1
      ],
      [
        10,
        2
      ],
      [
        20,
        3
      ],
      [
        31,
        4
      ]
    ],
    "key": "17C",
    "year": "2017",
    "set": "30/1/1",
    "max": 90,
    "count": 31
  },
  "18C": {
    "url": "https://www.cbse.gov.in/curric~1/qpms2018/qp_10/Maths.zip",
    "cohort": 0,
    "kind": "annual",
    "origin": "CBSE main-paper archive",
    "n": 30,
    "groups": [
      [
        6,
        1
      ],
      [
        12,
        2
      ],
      [
        22,
        3
      ],
      [
        30,
        4
      ]
    ],
    "key": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "max": 80,
    "count": 30
  },
  "19C": {
    "url": "https://cdn1.byjus.com/wp-content/uploads/2017/10/CBSE-Class-10-Maths-Qs-Paper-2019-Set-1.pdf",
    "cohort": 0,
    "kind": "annual",
    "origin": "Third-party hosted copy of printed CBSE paper; not independently hosted by CBSE",
    "n": 30,
    "groups": [
      [
        6,
        1
      ],
      [
        12,
        2
      ],
      [
        22,
        3
      ],
      [
        30,
        4
      ]
    ],
    "key": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "max": 80,
    "count": 30
  },
  "20S": {
    "url": "https://www.cbse.gov.in/curric~1/qpms2020/qp_10/Mathematics%20Theory%20%28Std%29.zip",
    "cohort": 1,
    "kind": "annual",
    "origin": "CBSE main-paper archive",
    "n": 40,
    "groups": [
      [
        20,
        1
      ],
      [
        26,
        2
      ],
      [
        34,
        3
      ],
      [
        40,
        4
      ]
    ],
    "key": "20S",
    "year": "2020",
    "set": "30/1/1",
    "max": 80,
    "count": 40
  },
  "22S": {
    "url": "https://www.cbse.gov.in/cbsenew/question-paper/2022/X/Math_S.zip",
    "cohort": 1,
    "kind": "term2",
    "origin": "CBSE main-paper archive",
    "n": 14,
    "groups": [
      [
        6,
        2
      ],
      [
        10,
        3
      ],
      [
        14,
        4
      ]
    ],
    "key": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "max": 40,
    "count": 14
  },
  "22B": {
    "url": "https://www.cbse.gov.in/cbsenew/question-paper/2022/X/Math_B.zip",
    "cohort": 2,
    "kind": "term2",
    "origin": "CBSE main-paper archive",
    "n": 14,
    "groups": [
      [
        6,
        2
      ],
      [
        10,
        3
      ],
      [
        14,
        4
      ]
    ],
    "key": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "max": 40,
    "count": 14
  },
  "23S": {
    "url": "https://www.cbse.gov.in/cbsenew/question-paper/2023/X/MATHEMATICS_STANDARD.zip",
    "cohort": 1,
    "kind": "annual",
    "origin": "CBSE main-paper archive",
    "key": "23S",
    "year": "2023",
    "set": "30/1/1",
    "groups": [
      [
        20,
        1
      ],
      [
        25,
        2
      ],
      [
        31,
        3
      ],
      [
        35,
        5
      ],
      [
        38,
        4
      ]
    ],
    "n": 38,
    "max": 80,
    "count": 38
  },
  "24S": {
    "url": "https://www.cbse.gov.in/cbsenew/question-paper/2024/X/MATHEMATICS_STANDARD.zip",
    "cohort": 1,
    "kind": "annual",
    "origin": "CBSE main-paper archive",
    "key": "24S",
    "year": "2024",
    "set": "30/1/1",
    "groups": [
      [
        20,
        1
      ],
      [
        25,
        2
      ],
      [
        31,
        3
      ],
      [
        35,
        5
      ],
      [
        38,
        4
      ]
    ],
    "n": 38,
    "max": 80,
    "count": 38
  },
  "25S": {
    "url": "https://www.cbse.gov.in/cbsenew/question-paper/2025/X/041_Mathematics_Standard.zip",
    "cohort": 1,
    "kind": "annual",
    "origin": "CBSE main-paper archive",
    "key": "25S",
    "year": "2025",
    "set": "30/1/1",
    "groups": [
      [
        20,
        1
      ],
      [
        25,
        2
      ],
      [
        31,
        3
      ],
      [
        35,
        5
      ],
      [
        38,
        4
      ]
    ],
    "n": 38,
    "max": 80,
    "count": 38
  },
  "26S": {
    "url": "https://www.cbse.gov.in/cbsenew/question-paper/2026/X/Mathematics_Standard.zip",
    "cohort": 1,
    "kind": "annual",
    "origin": "CBSE main-paper archive",
    "key": "26S",
    "year": "2026",
    "set": "30/1/1",
    "groups": [
      [
        20,
        1
      ],
      [
        25,
        2
      ],
      [
        31,
        3
      ],
      [
        35,
        5
      ],
      [
        38,
        4
      ]
    ],
    "n": 38,
    "max": 80,
    "count": 38
  },
  "22T1S": {
    "url": "https://chemigod.com/wp-content/uploads/2021/12/wp-1638619665149.pdf",
    "cohort": 1,
    "kind": "term1",
    "origin": "Third-party hosted original printed CBSE booklet, English pages",
    "n": 50,
    "groups": [
      [
        50,
        1
      ]
    ],
    "max": 40,
    "offered": 50,
    "key": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "count": 50
  },
  "24B": {
    "url": "https://www.cbse.gov.in/cbsenew/question-paper/2024/X/MATHEMATICS_BASIC.zip",
    "cohort": 2,
    "kind": "annual",
    "origin": "CBSE main-paper archive",
    "key": "24B",
    "year": "2024",
    "set": "430/1/3",
    "n": 38,
    "max": 80,
    "groups": [
      [
        20,
        1
      ],
      [
        25,
        2
      ],
      [
        31,
        3
      ],
      [
        35,
        5
      ],
      [
        38,
        4
      ]
    ],
    "count": 38
  },
  "25B": {
    "url": "https://www.cbse.gov.in/cbsenew/question-paper/2025/X/241_Mathematics_Basic.zip",
    "cohort": 2,
    "kind": "annual",
    "origin": "CBSE main-paper archive",
    "key": "25B",
    "year": "2025",
    "set": "430/1/1",
    "n": 38,
    "max": 80,
    "groups": [
      [
        20,
        1
      ],
      [
        25,
        2
      ],
      [
        31,
        3
      ],
      [
        35,
        5
      ],
      [
        38,
        4
      ]
    ],
    "count": 38
  },
  "26B": {
    "url": "https://www.cbse.gov.in/cbsenew/question-paper/2026/X/Mathematics_Standard.zip",
    "cohort": 2,
    "kind": "annual",
    "origin": "CBSE combined main-paper archive, separate Basic file",
    "key": "26B",
    "year": "2026",
    "set": "430/4/1",
    "n": 38,
    "max": 80,
    "groups": [
      [
        20,
        1
      ],
      [
        25,
        2
      ],
      [
        31,
        3
      ],
      [
        35,
        5
      ],
      [
        38,
        4
      ]
    ],
    "count": 38
  }
};

export const AUDIT_ROWS: AuditRow[] = [
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 1,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Find HCF of two positive integers",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 2,
    "marks": 1,
    "chapter": "Ch13",
    "topic": "Find mean from median and mode",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 3,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "Circle tangent right triangle and external length",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 4,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Prime factorisation of 225",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 5,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Probability of selecting a multiple of four",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 6,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Find a coefficient given a quadratic polynomial zero",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 7,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Classify a number as rational or irrational",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 8,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Identify number of zeros from a graph",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 9,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Distance of a point from the x-axis",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 10,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Find a missing coordinate from point distance",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 11,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Section formula with one missing coordinate",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 12,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Condition for two lines to intersect in one point; alternate quadratic equal roots Ch04",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 13,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Evaluate sine/cosine with complementary angles",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 14,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Recover acute angle from two tangent relationships",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 15,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "Similar triangle perimeter and side scale ratio",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 16,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Evaluate sine-cosine quotient from a tangent ratio",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 17,
    "marks": 1,
    "chapter": "Ch11",
    "topic": "Link circumference ratio and area ratio",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 18,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Probability of dice sum",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 19,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "BPT ratio in a labelled triangle",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 20,
    "marks": 1,
    "chapter": "Ch05",
    "topic": "Find common difference from nth term",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 21,
    "marks": 2,
    "chapter": "Ch14",
    "topic": "Find hidden bag count from known selection probability",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 22,
    "marks": 2,
    "chapter": "Ch09",
    "topic": "Prove trigonometric identity",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 23,
    "marks": 2,
    "chapter": "Ch14",
    "topic": "Count allowed two-dice sums",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 24,
    "marks": 2,
    "chapter": "Ch08",
    "topic": "Equal tangents in a circumscribed quadrilateral",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 25,
    "marks": 2,
    "chapter": "Ch11",
    "topic": "Find arc length from sector perimeter",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 26,
    "marks": 2,
    "chapter": "OUT",
    "topic": "Polynomial division algorithm not listed in current content",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 27,
    "marks": 3,
    "chapter": "Ch02",
    "topic": "Evaluate expression using sum and product of quadratic zeros",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 28,
    "marks": 3,
    "chapter": "OUT",
    "topic": "Ruler-and-compass construction of tangent pair",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 29,
    "marks": 3,
    "chapter": "Ch12",
    "topic": "Recast cuboid metal into another solid",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 30,
    "marks": 3,
    "chapter": "Ch09",
    "topic": "Prove tangent-secant identity by conjugate products",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 31,
    "marks": 3,
    "chapter": "Ch01",
    "topic": "Prove expression irrational; alternate HCF parade grouping also Ch01",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 32,
    "marks": 3,
    "chapter": "OUT",
    "topic": "Standalone proof of Pythagoras theorem not required in current list",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 33,
    "marks": 3,
    "chapter": "Ch06",
    "topic": "Sports field distances and midpoint on coordinate grid",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 34,
    "marks": 3,
    "chapter": "Ch03",
    "topic": "Solve two linear equations graphically",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 35,
    "marks": 4,
    "chapter": "Ch04",
    "topic": "Find two-digit number through reversed digits and a quadratic",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 36,
    "marks": 4,
    "chapter": "Ch05",
    "topic": "Find an AP term from two indexed values",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 37,
    "marks": 4,
    "chapter": "Ch10",
    "topic": "Find building height from two elevation angles",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 38,
    "marks": 4,
    "chapter": "Ch07",
    "topic": "Prove two similarity relations in a square-inscribed triangle",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 39,
    "marks": 4,
    "chapter": "OUT",
    "topic": "Cost of filling frustum bucket; alternate combined cone/hemisphere volume Ch12",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "20B",
    "year": "2020",
    "set": "430/1/1",
    "question": 40,
    "marks": 4,
    "chapter": "Ch13",
    "topic": "Find mean of grouped data",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 1,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Prime factorisation of 288",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 2,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Find acute angle from cosine",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 3,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Classical probability from a card deck",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 4,
    "marks": 1,
    "chapter": "Ch04",
    "topic": "Find quadratic discriminant",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 5,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Distance between intercept points",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 6,
    "marks": 1,
    "chapter": "Ch05",
    "topic": "Evaluate seventh term in an AP",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 7,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Count polynomial zeros from graph",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 8,
    "marks": 1,
    "chapter": "OUT",
    "topic": "Area ratio of similar triangles not a listed current theorem",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 9,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "Apply parallel-line triangle similarity to intersecting lines",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 10,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Find sum and product of polynomial zeros",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 11,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Determine certainty of fair die event",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 12,
    "marks": 1,
    "chapter": "Ch10",
    "topic": "Determine angle subtended by a vertical pole",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 13,
    "marks": 1,
    "chapter": "Ch12",
    "topic": "Find cone volume with symbolic radius and height",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 14,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "Separation of parallel tangents in terms of diameter",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 15,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "Identify correct similarity criterion",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 16,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Convert supplementary angles and their difference to equations",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 17,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "Perimeter from equal tangent segments around a triangle",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 18,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "Sum two tangent lengths from an external point and radius",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 19,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "Assertion and reason on perpendicular radius and equal tangents",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 20,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Test consistency of a pair of linear equations",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 21,
    "marks": 2,
    "chapter": "Ch06",
    "topic": "Find point dividing a segment internally",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 22,
    "marks": 2,
    "chapter": "Ch09",
    "topic": "Evaluate expression containing standard trig values",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 23,
    "marks": 2,
    "chapter": "Ch01",
    "topic": "Prime-factor HCF and LCM",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 24,
    "marks": 2,
    "chapter": "Ch03",
    "topic": "Solve pair of equations by a valid algebraic method",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 25,
    "marks": 2,
    "chapter": "Ch07",
    "topic": "Prove two right triangles similar",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 26,
    "marks": 3,
    "chapter": "Ch09",
    "topic": "Prove trigonometric identity",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 27,
    "marks": 3,
    "chapter": "Ch06",
    "topic": "Use coordinate distances to verify a square",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 28,
    "marks": 3,
    "chapter": "Ch08",
    "topic": "Prove equality of tangents from external point",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 29,
    "marks": 3,
    "chapter": "Ch02",
    "topic": "Form polynomial by shifting its two zeros",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 30,
    "marks": 3,
    "chapter": "Ch01",
    "topic": "Prove expression irrational from irrational square root",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 31,
    "marks": 3,
    "chapter": "Ch07",
    "topic": "Derive ratios with parallel-line proportionality",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 32,
    "marks": 5,
    "chapter": "Ch04",
    "topic": "Rectangular field dimensions using diagonal and side differences",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 33,
    "marks": 5,
    "chapter": "Ch12",
    "topic": "Hemispherical bowl with hollow cylinder, area and volume",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 34,
    "marks": 5,
    "chapter": "Ch13",
    "topic": "Grouped daily expenditure mean and mode",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 35,
    "marks": 5,
    "chapter": "Ch10",
    "topic": "Heights and distance from two elevation angles",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 36,
    "marks": 4,
    "chapter": "Ch05",
    "topic": "Flowerpot row sequence and arithmetic sums",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 37,
    "marks": 4,
    "chapter": "Ch11",
    "topic": "Rangoli areas and shaded circular parts",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "23B",
    "year": "2023",
    "set": "430/1/1",
    "question": 38,
    "marks": 4,
    "chapter": "Ch14",
    "topic": "Probability from blood-group counts in a case",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 1,
    "marks": 1,
    "chapter": "Ch10",
    "topic": "Elevation of Sun from pillar and shadow ratio",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 2,
    "marks": 1,
    "chapter": "Ch12",
    "topic": "Find hemisphere diameter from volume and surface equality",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 3,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Probability of event based on square of a sampled integer",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 4,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Find parameter using distance between two points",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 5,
    "marks": 2,
    "chapter": "Ch04",
    "topic": "Roots of quadratic equation",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 6,
    "marks": 2,
    "chapter": "Ch05",
    "topic": "Count divisible integers as an AP",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 7,
    "marks": 2,
    "chapter": "Ch08",
    "topic": "Prove diameter endpoints have parallel tangents",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 8,
    "marks": 2,
    "chapter": "Ch04",
    "topic": "Find coefficient for equal roots",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 9,
    "marks": 2,
    "chapter": "OUT",
    "topic": "Ruler-and-compass construction to divide a segment",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 10,
    "marks": 2,
    "chapter": "Ch08",
    "topic": "Equal tangent lengths from multiple external points",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 11,
    "marks": 3,
    "chapter": "Ch05",
    "topic": "Find arithmetic sum from two indexed terms",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 12,
    "marks": 3,
    "chapter": "Ch05",
    "topic": "Find sum of a fractional sequence",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 13,
    "marks": 3,
    "chapter": "Ch04",
    "topic": "Use discriminant zero to prove coefficient relation",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 14,
    "marks": 3,
    "chapter": "Ch12",
    "topic": "Conical vessel volume transferred to cylinder",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 15,
    "marks": 3,
    "chapter": "Ch11",
    "topic": "Shaded area in a quarter-circle",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 16,
    "marks": 3,
    "chapter": "Ch08",
    "topic": "Prove exterior angle relation between tangents",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 17,
    "marks": 3,
    "chapter": "MIX",
    "topic": "Use coordinates and distance formula to prove triangle similarity; Ch06 and Ch07",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 18,
    "marks": 3,
    "chapter": "OUT",
    "topic": "Coordinate-area formula with unknown third vertex; not listed in current syllabus",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 19,
    "marks": 3,
    "chapter": "Ch14",
    "topic": "Two-dice outcomes under a stated condition",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 20,
    "marks": 3,
    "chapter": "Ch10",
    "topic": "Find boat speed from change in angle of depression",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 21,
    "marks": 4,
    "chapter": "OUT",
    "topic": "Construct similar triangles with ruler and compass",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 22,
    "marks": 4,
    "chapter": "Ch08",
    "topic": "Prove equal tangent lengths from exterior point",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 23,
    "marks": 4,
    "chapter": "Ch05",
    "topic": "Derive ratio of AP terms from ratio of partial sums",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 24,
    "marks": 4,
    "chapter": "Ch04",
    "topic": "Boat upstream and downstream timing equation",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 25,
    "marks": 4,
    "chapter": "OUT",
    "topic": "Historical coordinate collinearity proof using area; alternate valid methods may exist",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 26,
    "marks": 4,
    "chapter": "Ch12",
    "topic": "Compare cone volumes using parallel slicing and subtraction",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 27,
    "marks": 4,
    "chapter": "Ch14",
    "topic": "Compare probability of a two-dice product and a single-die square",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 28,
    "marks": 4,
    "chapter": "Ch11",
    "topic": "Major and minor circular segments",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 29,
    "marks": 4,
    "chapter": "Ch10",
    "topic": "Cloud and reflected image height from elevation and depression",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 30,
    "marks": 4,
    "chapter": "Ch11",
    "topic": "Area shaded between circles and a square",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "17C",
    "year": "2017",
    "set": "30/1/1",
    "question": 31,
    "marks": 4,
    "chapter": "Ch12",
    "topic": "Water cylinder emptying onto a rectangular park",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 1,
    "marks": 1,
    "chapter": "Ch04",
    "topic": "Find quadratic coefficient from known root",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 2,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "HCF of smallest prime and smallest composite",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 3,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Distance from a point to the origin",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 4,
    "marks": 1,
    "chapter": "Ch05",
    "topic": "First term given common difference and a later term",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 5,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Evaluate complementary-angle sine and cosine expression",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 6,
    "marks": 1,
    "chapter": "OUT",
    "topic": "Area ratio of similar triangles is not a listed current theorem",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 7,
    "marks": 2,
    "chapter": "Ch01",
    "topic": "Prove expression containing a square root irrational",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 8,
    "marks": 2,
    "chapter": "Ch03",
    "topic": "Rectangle side equalities as linear equations",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 9,
    "marks": 2,
    "chapter": "Ch05",
    "topic": "Sum the first eight multiples of three",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 10,
    "marks": 2,
    "chapter": "Ch06",
    "topic": "Section ratio and internal point coordinate",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 11,
    "marks": 2,
    "chapter": "Ch14",
    "topic": "Probabilities of two-dice events",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 12,
    "marks": 2,
    "chapter": "Ch14",
    "topic": "Probability of integer properties in a finite interval",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 13,
    "marks": 3,
    "chapter": "Ch01",
    "topic": "HCF/LCM and product equality",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 14,
    "marks": 3,
    "chapter": "OUT",
    "topic": "Find all zeros of a fourth-degree polynomial by division; current relationship prescription is quadratic",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 15,
    "marks": 3,
    "chapter": "Ch06",
    "topic": "Find parallelogram vertices and lengths; alternate coordinate area is outside current scope",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 16,
    "marks": 3,
    "chapter": "Ch04",
    "topic": "Aircraft lateness and original speed from quadratic rate equation",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 17,
    "marks": 3,
    "chapter": "OUT",
    "topic": "Prove area relationship of equilateral triangles using historical area ratio; alternate also demands area similarity",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 18,
    "marks": 3,
    "chapter": "Ch08",
    "topic": "Prove equal tangents from an external point",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 19,
    "marks": 3,
    "chapter": "Ch09",
    "topic": "Evaluate trig ratios from given tangent",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 20,
    "marks": 3,
    "chapter": "Ch11",
    "topic": "Shaded area from circular arcs at square vertices",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 21,
    "marks": 3,
    "chapter": "Ch12",
    "topic": "Surface of cylinder with hemispherical hollows; cone/heap alternate also Ch12",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 22,
    "marks": 3,
    "chapter": "Ch13",
    "topic": "Find grouped median salary",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 23,
    "marks": 4,
    "chapter": "Ch04",
    "topic": "Find stream speed from upstream versus downstream timing",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 24,
    "marks": 4,
    "chapter": "Ch05",
    "topic": "Recover four consecutive AP terms from sum and product conditions",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 25,
    "marks": 4,
    "chapter": "Ch07",
    "topic": "Prove a side-length relation in equilateral triangle; alternate standalone Pythagoras proof outside current list",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 26,
    "marks": 4,
    "chapter": "OUT",
    "topic": "Construct similar triangles by ruler and compass",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 27,
    "marks": 4,
    "chapter": "Ch09",
    "topic": "Prove a trigonometric identity",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 28,
    "marks": 4,
    "chapter": "OUT",
    "topic": "Frustum volume and sheet area; frustum not in current listed solids",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 29,
    "marks": 4,
    "chapter": "Ch10",
    "topic": "Distance between two ships from lighthouse angles of depression",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "18C",
    "year": "2018",
    "set": "30/1 Set 1",
    "question": 30,
    "marks": 4,
    "chapter": "Ch13",
    "topic": "Grouped mean for missing frequency; alternate ogive drawing outside current scope",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 1,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Find other endpoint of diameter using midpoint",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 2,
    "marks": 1,
    "chapter": "Ch04",
    "topic": "Quadratic parameter that allows real roots",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 3,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Relate tangent and cotangent of angle expressions",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 4,
    "marks": 1,
    "chapter": "Ch05",
    "topic": "Count two-digit multiples of 3 using an AP",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 5,
    "marks": 1,
    "chapter": "OUT",
    "topic": "Similarity-area ratio for parallel segments, not currently listed",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 6,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Find a rational number between irrational endpoints",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 7,
    "marks": 2,
    "chapter": "OUT",
    "topic": "HCF specifically via Euclid division algorithm, not in current prescribed FTA methods",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 8,
    "marks": 2,
    "chapter": "Ch05",
    "topic": "Find AP term at fixed offset from another term",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 9,
    "marks": 2,
    "chapter": "Ch06",
    "topic": "Find section ratio and intersection point on x-axis",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 10,
    "marks": 2,
    "chapter": "Ch14",
    "topic": "Complement of all heads or all tails in three coin tosses",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 11,
    "marks": 2,
    "chapter": "Ch14",
    "topic": "Find probability of prime rolls and rolls satisfying an interval",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 12,
    "marks": 2,
    "chapter": "Ch03",
    "topic": "Find coefficient that gives infinitely many solutions",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 13,
    "marks": 3,
    "chapter": "Ch01",
    "topic": "Prove square root of two irrational",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 14,
    "marks": 3,
    "chapter": "Ch02",
    "topic": "Find coefficient from relation between zero sum and zero product",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 15,
    "marks": 3,
    "chapter": "Ch03",
    "topic": "Model father and children's ages; alternate fraction system, same chapter",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 16,
    "marks": 3,
    "chapter": "Ch06",
    "topic": "Point on y-axis equidistant from two points",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 17,
    "marks": 3,
    "chapter": "Ch09",
    "topic": "Prove identity using reciprocal ratios",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 18,
    "marks": 3,
    "chapter": "Ch08",
    "topic": "Find tangent segment length using chord and radius",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 19,
    "marks": 3,
    "chapter": "Ch07",
    "topic": "Prove altitude relation through right-triangle similarity",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 20,
    "marks": 3,
    "chapter": "Ch11",
    "topic": "Shaded circular areas inside rectangle",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 21,
    "marks": 3,
    "chapter": "Ch12",
    "topic": "Canal flow and volume over time",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 22,
    "marks": 3,
    "chapter": "Ch13",
    "topic": "Find grouped mode",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 23,
    "marks": 4,
    "chapter": "Ch04",
    "topic": "Joint filling time of two taps and individual rates; alternate two-equation boat system is Ch03",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 24,
    "marks": 4,
    "chapter": "Ch05",
    "topic": "Find AP sum from given partial sums",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 25,
    "marks": 4,
    "chapter": "Ch09",
    "topic": "Prove reciprocal trigonometric identity",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 26,
    "marks": 4,
    "chapter": "Ch10",
    "topic": "Boat speed from two angles of elevation to lighthouse",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 27,
    "marks": 4,
    "chapter": "OUT",
    "topic": "Ruler-and-compass construction of original and similar triangle",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 28,
    "marks": 4,
    "chapter": "OUT",
    "topic": "Frustum height and surface area of open bucket",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 29,
    "marks": 4,
    "chapter": "OUT",
    "topic": "Standalone proof of Pythagoras theorem not required in current chapter list",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "19C",
    "year": "2019",
    "set": "30/1 Set 1",
    "question": 30,
    "marks": 4,
    "chapter": "Ch13",
    "topic": "Find missing grouped frequencies from median and total",
    "cohort": 0,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 1,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Find polynomial coefficient from a known zero",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 2,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Number of factors of a prime",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 3,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Form quadratic polynomial from sum and product of zeros",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 4,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Determine system parameter for its solution status",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 5,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "HCF and LCM of three integers",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 6,
    "marks": 1,
    "chapter": "Ch05",
    "topic": "Find parameter for consecutive AP terms",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 7,
    "marks": 1,
    "chapter": "Ch05",
    "topic": "Express tenth AP term algebraically",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 8,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Distance formula with trigonometric coordinates",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 9,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Section point on x-axis using a ratio",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 10,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Find missing coordinate for collinearity; achievable with distance",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 11,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "Tangents around a triangle with incircle",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 12,
    "marks": 1,
    "chapter": "OUT",
    "topic": "Direct area ratio of similar triangles not currently listed",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 13,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "Altitude in equilateral triangle",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 14,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Simplify trig ratios using complementary relationships",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 15,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Simplify fundamental sine-cosine expressions",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 16,
    "marks": 1,
    "chapter": "Ch10",
    "topic": "Elevation of Sun from shadow ratio",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 17,
    "marks": 1,
    "chapter": "Ch12",
    "topic": "Compare cone volumes from radius and height ratios",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 18,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Probability of selecting a consonant",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 19,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "One-die event below threshold",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 20,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Complement of winning a game",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 21,
    "marks": 2,
    "chapter": "Ch05",
    "topic": "Prove three algebraic expressions form an AP",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 22,
    "marks": 2,
    "chapter": "Ch07",
    "topic": "Apply triangle parallel-line proportionality; alternate circle tangent-angle proof Ch08",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 23,
    "marks": 2,
    "chapter": "Ch09",
    "topic": "Find trig ratios from antenna triangle dimensions",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 24,
    "marks": 2,
    "chapter": "Ch11",
    "topic": "Find radius from arc length and central angle",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 25,
    "marks": 2,
    "chapter": "Ch14",
    "topic": "Count integers whose square is below threshold",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 26,
    "marks": 2,
    "chapter": "Ch13",
    "topic": "Mean from grouped frequency; alternate grouped mode also Ch13",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 27,
    "marks": 3,
    "chapter": "Ch02",
    "topic": "Quadratic with reciprocal zeros; alternate polynomial division outside current scope",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 28,
    "marks": 3,
    "chapter": "Ch03",
    "topic": "Graph the lines and find triangle vertices; alternate cubic zeros outside current max polynomial scope",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 29,
    "marks": 3,
    "chapter": "Ch04",
    "topic": "Flight duration from reduced speed and increased time",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 30,
    "marks": 3,
    "chapter": "OUT",
    "topic": "Coordinate triangle-area formula; alternate section formula Ch06",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 31,
    "marks": 3,
    "chapter": "Ch07",
    "topic": "Prove isosceles triangle using similarity conditions",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 32,
    "marks": 3,
    "chapter": "OUT",
    "topic": "Proof of converse Pythagoras theorem, not listed",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 33,
    "marks": 3,
    "chapter": "Ch09",
    "topic": "Show tangent-plus-cotangent relation from sine plus cosine",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 34,
    "marks": 3,
    "chapter": "Ch12",
    "topic": "Compare volume of two parts of cone using subtraction",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 35,
    "marks": 4,
    "chapter": "OUT",
    "topic": "Euclid division lemma and residue classes, not listed",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 36,
    "marks": 4,
    "chapter": "Ch05",
    "topic": "Four consecutive AP terms and product ratio",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 37,
    "marks": 4,
    "chapter": "OUT",
    "topic": "Construct tangents between two circles with compass",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 38,
    "marks": 4,
    "chapter": "Ch10",
    "topic": "Tower and flagged pole heights from elevation angles",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 39,
    "marks": 4,
    "chapter": "OUT",
    "topic": "Capacity and cost for a frustum-shaped bucket",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "20S",
    "year": "2020",
    "set": "30/1/1",
    "question": 40,
    "marks": 4,
    "chapter": "OUT",
    "topic": "Draw more-than ogive; alternate grouped median and frequencies Ch13",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "question": 1,
    "marks": 2,
    "chapter": "Ch05",
    "topic": "Find finite arithmetic sum",
    "cohort": 1,
    "kind": "term2"
  },
  {
    "paper": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "question": 2,
    "marks": 2,
    "chapter": "Ch12",
    "topic": "Sphere metal recast as cylinder or other solid",
    "cohort": 1,
    "kind": "term2"
  },
  {
    "paper": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "question": 3,
    "marks": 2,
    "chapter": "Ch04",
    "topic": "Set discriminant zero for real equal roots",
    "cohort": 1,
    "kind": "term2"
  },
  {
    "paper": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "question": 4,
    "marks": 2,
    "chapter": "Ch13",
    "topic": "Mode of grouped frequency table",
    "cohort": 1,
    "kind": "term2"
  },
  {
    "paper": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "question": 5,
    "marks": 2,
    "chapter": "Ch04",
    "topic": "Model a quadratic age product",
    "cohort": 1,
    "kind": "term2"
  },
  {
    "paper": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "question": 6,
    "marks": 2,
    "chapter": "Ch08",
    "topic": "Concentric tangent chord length",
    "cohort": 1,
    "kind": "term2"
  },
  {
    "paper": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "question": 7,
    "marks": 3,
    "chapter": "Ch13",
    "topic": "Unknown frequency from grouped median",
    "cohort": 1,
    "kind": "term2"
  },
  {
    "paper": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "question": 8,
    "marks": 3,
    "chapter": "OUT",
    "topic": "Construct tangents with ruler and compass; construction outside current scope",
    "cohort": 1,
    "kind": "term2"
  },
  {
    "paper": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "question": 9,
    "marks": 3,
    "chapter": "Ch10",
    "topic": "Building and tower heights from angles of elevation",
    "cohort": 1,
    "kind": "term2"
  },
  {
    "paper": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "question": 10,
    "marks": 3,
    "chapter": "Ch13",
    "topic": "Calculate grouped mean of lunch expenditure",
    "cohort": 1,
    "kind": "term2"
  },
  {
    "paper": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "question": 11,
    "marks": 4,
    "chapter": "Ch12",
    "topic": "Cone removed from cylinder: residual solid surface",
    "cohort": 1,
    "kind": "term2"
  },
  {
    "paper": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "question": 12,
    "marks": 4,
    "chapter": "Ch08",
    "topic": "Prove tangent intersection bisects a side using circle geometry",
    "cohort": 1,
    "kind": "term2"
  },
  {
    "paper": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "question": 13,
    "marks": 4,
    "chapter": "Ch05",
    "topic": "Matchstick case, AP and nth term of a pattern",
    "cohort": 1,
    "kind": "term2"
  },
  {
    "paper": "22S",
    "year": "2022-T2",
    "set": "30/1/1",
    "question": 14,
    "marks": 4,
    "chapter": "Ch10",
    "topic": "Gadisar Lake pavilion and reflection heights",
    "cohort": 1,
    "kind": "term2"
  },
  {
    "paper": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "question": 1,
    "marks": 2,
    "chapter": "Ch05",
    "topic": "Find term count from given AP sum",
    "cohort": 2,
    "kind": "term2"
  },
  {
    "paper": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "question": 2,
    "marks": 2,
    "chapter": "Ch12",
    "topic": "Sphere-to-cylinder volume conservation",
    "cohort": 2,
    "kind": "term2"
  },
  {
    "paper": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "question": 3,
    "marks": 2,
    "chapter": "Ch04",
    "topic": "Nature of roots of quadratic equation",
    "cohort": 2,
    "kind": "term2"
  },
  {
    "paper": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "question": 4,
    "marks": 2,
    "chapter": "Ch13",
    "topic": "Find grouped mode",
    "cohort": 2,
    "kind": "term2"
  },
  {
    "paper": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "question": 5,
    "marks": 2,
    "chapter": "Ch04",
    "topic": "Solve quadratic equation",
    "cohort": 2,
    "kind": "term2"
  },
  {
    "paper": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "question": 6,
    "marks": 2,
    "chapter": "Ch08",
    "topic": "Work with angle between two tangents",
    "cohort": 2,
    "kind": "term2"
  },
  {
    "paper": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "question": 7,
    "marks": 3,
    "chapter": "Ch13",
    "topic": "Find median of grouped weights",
    "cohort": 2,
    "kind": "term2"
  },
  {
    "paper": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "question": 8,
    "marks": 3,
    "chapter": "OUT",
    "topic": "Construct pair of tangents; ruler-and-compass construction outside current scope",
    "cohort": 2,
    "kind": "term2"
  },
  {
    "paper": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "question": 9,
    "marks": 3,
    "chapter": "Ch10",
    "topic": "Use two elevation angles to find tower distances",
    "cohort": 2,
    "kind": "term2"
  },
  {
    "paper": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "question": 10,
    "marks": 3,
    "chapter": "Ch13",
    "topic": "Mean age from grouped hospital table",
    "cohort": 2,
    "kind": "term2"
  },
  {
    "paper": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "question": 11,
    "marks": 4,
    "chapter": "Ch12",
    "topic": "Capacity of a sphere with cylindrical neck",
    "cohort": 2,
    "kind": "term2"
  },
  {
    "paper": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "question": 12,
    "marks": 4,
    "chapter": "Ch08",
    "topic": "Prove centre angle using three tangents",
    "cohort": 2,
    "kind": "term2"
  },
  {
    "paper": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "question": 13,
    "marks": 4,
    "chapter": "Ch05",
    "topic": "Rug stitch sequence and tenth-row count",
    "cohort": 2,
    "kind": "term2"
  },
  {
    "paper": "22B",
    "year": "2022-T2",
    "set": "430/1/1",
    "question": 14,
    "marks": 4,
    "chapter": "Ch10",
    "topic": "TV tower observation deck case and height",
    "cohort": 2,
    "kind": "term2"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 1,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Count zeros of polynomial from graph",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 2,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Find coefficient for a given system solution status",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 3,
    "marks": 1,
    "chapter": "Ch05",
    "topic": "Consecutive terms of an AP and common difference",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 4,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Find ratio in which the x-axis divides a segment",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 5,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "Tangent geometry in labelled circle",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 6,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Use tangent to compute an expression in sine and cosine",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 7,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Reciprocal expression in polynomial zeroes",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 8,
    "marks": 1,
    "chapter": "Ch04",
    "topic": "Quadratic parameter yielding rational roots",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 9,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Simplify standard trig values",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 10,
    "marks": 1,
    "chapter": "Ch12",
    "topic": "Find radius from cylinder curved surface area",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 11,
    "marks": 1,
    "chapter": "Ch13",
    "topic": "Interpret a grouped test score frequency table",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 12,
    "marks": 1,
    "chapter": "Ch12",
    "topic": "Cone curved surface area from radius and height",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 13,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Distance between points on coordinate axes",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 14,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Identify quadratic polynomial from its zeroes",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 15,
    "marks": 1,
    "chapter": "Ch13",
    "topic": "Effect on average when observations are shifted",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 16,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Link event probability and its complement",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 17,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Complement of winning an event",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 18,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Count swimmers in a finite sample",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 19,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Assertion about line intercept, with coordinate-distance reason",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 20,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Rationality of triangle perimeter through root lengths",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 21,
    "marks": 2,
    "chapter": "Ch03",
    "topic": "Graphically solve pair of linear equations",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 22,
    "marks": 2,
    "chapter": "Ch07",
    "topic": "Use parallel line similarity in diagram",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 23,
    "marks": 2,
    "chapter": "Ch09",
    "topic": "Find sine-cosine product from sum",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 24,
    "marks": 2,
    "chapter": "Ch01",
    "topic": "Find greatest divisor for specified remainders",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 25,
    "marks": 2,
    "chapter": "Ch14",
    "topic": "Probability with coloured balls",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 26,
    "marks": 3,
    "chapter": "Ch03",
    "topic": "Translate conditions on two numbers into a linear system",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 27,
    "marks": 3,
    "chapter": "Ch01",
    "topic": "Prove root of 5 irrational",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 28,
    "marks": 3,
    "chapter": "Ch06",
    "topic": "Third vertex of an equilateral triangle through distances",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 29,
    "marks": 3,
    "chapter": "Ch08",
    "topic": "Tangent segments from an exterior point",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 30,
    "marks": 3,
    "chapter": "Ch09",
    "topic": "Prove trigonometric identity",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 31,
    "marks": 3,
    "chapter": "Ch12",
    "topic": "Cylinder and hemispherical dome volume",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 32,
    "marks": 5,
    "chapter": "Ch07",
    "topic": "Prove Basic Proportionality Theorem",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 33,
    "marks": 5,
    "chapter": "Ch10",
    "topic": "Angles of elevation of building and tower",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 34,
    "marks": 5,
    "chapter": "Ch11",
    "topic": "Area of segment made by a chord",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 35,
    "marks": 5,
    "chapter": "Ch05",
    "topic": "Arithmetic progression ratio of terms and sum",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 36,
    "marks": 4,
    "chapter": "Ch04",
    "topic": "Photo border area translated into quadratic equation",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 37,
    "marks": 4,
    "chapter": "Ch13",
    "topic": "Rainfall case: grouped mode and median",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "23S",
    "year": "2023",
    "set": "30/1/1",
    "question": 38,
    "marks": 4,
    "chapter": "MIX",
    "topic": "Discus case combines circle tangent perpendicularity with fixed-angle ratios and similarity",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 1,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Quadratic polynomial zero sum and coefficient",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 2,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Complement of winning event",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 3,
    "marks": 1,
    "chapter": "Ch04",
    "topic": "Discriminant for equal roots",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 4,
    "marks": 1,
    "chapter": "Ch05",
    "topic": "Evaluate AP length from first term last term and sum",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 5,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Prime-factor LCM with symbolic prime powers",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 6,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Median length with midpoint and distance",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 7,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Conjugate secant-tangent identity",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 8,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Count primes in filtered sample space",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 9,
    "marks": 1,
    "chapter": "Ch13",
    "topic": "Mean deviation identity with weighted observations",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 10,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Coefficient change when zeros double",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 11,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Solve coordinate distance condition",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 12,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Cosine value and half-angle argument",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 13,
    "marks": 1,
    "chapter": "Ch12",
    "topic": "Surface area sphere versus two hemispheres",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 14,
    "marks": 1,
    "chapter": "Ch13",
    "topic": "Definition of median",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 15,
    "marks": 1,
    "chapter": "Ch12",
    "topic": "Largest cone volume inside cube",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 16,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Two-dice probability and allowed sums",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 17,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Other endpoint of a diameter from centre and endpoint",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 18,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Read solution from graph of two straight lines",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 19,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "Reason about tangents at diameter endpoints",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 20,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Zero-count inference from polynomial graph",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 21,
    "marks": 2,
    "chapter": "Ch03",
    "topic": "Solve and verify simultaneous linear equations",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 22,
    "marks": 2,
    "chapter": "Ch14",
    "topic": "Card probability after known removal",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 23,
    "marks": 2,
    "chapter": "Ch09",
    "topic": "Evaluate product and sum of standard trig values",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 24,
    "marks": 2,
    "chapter": "Ch07",
    "topic": "Angle-bisector similarity and equal sides",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 25,
    "marks": 2,
    "chapter": "Ch01",
    "topic": "Irrationality proof using an irrational root",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 26,
    "marks": 3,
    "chapter": "Ch06",
    "topic": "Find a point that divides a segment in prescribed ratio",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 27,
    "marks": 3,
    "chapter": "Ch01",
    "topic": "HCF grouping by languages",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 28,
    "marks": 3,
    "chapter": "Ch09",
    "topic": "Prove cotangent-secant-cosecant identity",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 29,
    "marks": 3,
    "chapter": "Ch03",
    "topic": "Create two linear equations from an ages problem",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 30,
    "marks": 3,
    "chapter": "Ch08",
    "topic": "Tangent and diameter geometry proof",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 31,
    "marks": 3,
    "chapter": "Ch12",
    "topic": "Hollow cylinder volume",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 32,
    "marks": 5,
    "chapter": "Ch11",
    "topic": "Arc length, sector and segment measurements",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 33,
    "marks": 5,
    "chapter": "Ch05",
    "topic": "AP terms and sum from given constraints",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 34,
    "marks": 5,
    "chapter": "Ch07",
    "topic": "Prove Basic Proportionality Theorem",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 35,
    "marks": 5,
    "chapter": "Ch10",
    "topic": "Tower and pole heights from two angles",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 36,
    "marks": 4,
    "chapter": "Ch04",
    "topic": "Tile area relationship and quadratic solving",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 37,
    "marks": 4,
    "chapter": "MIX",
    "topic": "Bingo data case: 3 marks Statistics (median/alternate mode), 1 mark Probability (even ball)",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "24S",
    "year": "2024",
    "set": "30/1/1",
    "question": 38,
    "marks": 4,
    "chapter": "Ch08",
    "topic": "Incircle, tangent lengths and radius",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 1,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Find coefficient from polynomial zeros",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 2,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Use known solution to determine coefficients of linear system",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 3,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Midpoint of a segment",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 4,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Find acute angle from sine relationship",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 5,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Evaluate tangent square with standard angle",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 6,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Compute HCF and LCM and combine",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 7,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "Tangents at diameter endpoints",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 8,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "Use similarity and matching side ratio",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 9,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Odd/even parity via powers of negative one",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 10,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Count distinct polynomial zeros in graphs",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 11,
    "marks": 1,
    "chapter": "Ch05",
    "topic": "Find term as difference of consecutive partial sums",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 12,
    "marks": 1,
    "chapter": "Ch13",
    "topic": "Empirical relation of mean median and mode",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 13,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Probability of red face card",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 14,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Choose a rational number between irrationals",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 15,
    "marks": 1,
    "chapter": "Ch11",
    "topic": "Radius from area and sector angle",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 16,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "Circle tangent geometry diagram",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 17,
    "marks": 1,
    "chapter": "Ch10",
    "topic": "Kite height and angle of elevation",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 18,
    "marks": 1,
    "chapter": "Ch11",
    "topic": "Sector area from arc length and its radius",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 19,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Count sample outcomes in interval",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 20,
    "marks": 1,
    "chapter": "Ch12",
    "topic": "Assertion and reason about joining hemispheres",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 21,
    "marks": 2,
    "chapter": "Ch09",
    "topic": "Substitute standard trigonometric ratios",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 22,
    "marks": 2,
    "chapter": "Ch02",
    "topic": "Find zeros by factoring quadratic polynomial",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 23,
    "marks": 2,
    "chapter": "Ch06",
    "topic": "Unknown centre coordinates from distance-radius relationship",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 24,
    "marks": 2,
    "chapter": "Ch07",
    "topic": "Infer missing sides from similar triangles",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 25,
    "marks": 2,
    "chapter": "Ch08",
    "topic": "Use tangent perpendicularity to determine radius",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 26,
    "marks": 3,
    "chapter": "Ch08",
    "topic": "Prove tangent-angle relation",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 27,
    "marks": 3,
    "chapter": "Ch09",
    "topic": "Prove trig identity by rewriting ratios",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 28,
    "marks": 3,
    "chapter": "Ch06",
    "topic": "Ratio and point dividing line segment on y-axis",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 29,
    "marks": 3,
    "chapter": "Ch01",
    "topic": "Proof of irrationality",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 30,
    "marks": 3,
    "chapter": "Ch12",
    "topic": "Volume of cylinder with hemispherical dome",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 31,
    "marks": 3,
    "chapter": "Ch14",
    "topic": "Two-dice probability of a difference",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 32,
    "marks": 5,
    "chapter": "Ch03",
    "topic": "Model two investments from interest equations",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 33,
    "marks": 5,
    "chapter": "Ch07",
    "topic": "Parallelogram diagonal configuration and triangle similarity",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 34,
    "marks": 5,
    "chapter": "Ch04",
    "topic": "Right triangle perimeter and hypotenuse as quadratic",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 35,
    "marks": 5,
    "chapter": "Ch13",
    "topic": "Missing group frequency from mean, then mode",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 36,
    "marks": 4,
    "chapter": "Ch05",
    "topic": "Arithmetic progressions in a charity run",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 37,
    "marks": 4,
    "chapter": "Ch11",
    "topic": "Brooch arc, sectors and circumference",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "25S",
    "year": "2025",
    "set": "30/1/1",
    "question": 38,
    "marks": 4,
    "chapter": "Ch10",
    "topic": "Observation levels and lighthouse height",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 1,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "HCF of two integers",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 2,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Classify a natural number among number-system categories",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 3,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Last digit of a positive power and prime-factor logic",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 4,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Read zeros from a polynomial graph",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 5,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Infer solution count from geometric representation",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 6,
    "marks": 1,
    "chapter": "Ch05",
    "topic": "Find common difference of an AP",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 7,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "Matching side ratio in similar triangles",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 8,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Locate midpoint on an axis",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 9,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Find cosine from sine for an acute angle",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 10,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Apply fundamental sine-cosine identity",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 11,
    "marks": 1,
    "chapter": "Ch10",
    "topic": "Infer car movement from angles to tower",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 12,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "Equal tangents and angles at exterior point",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 13,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "Tangent perpendicularity in circle diagram",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 14,
    "marks": 1,
    "chapter": "Ch11",
    "topic": "Arc length from radius and central angle",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 15,
    "marks": 1,
    "chapter": "Ch11",
    "topic": "Area swept by a clock hand",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 16,
    "marks": 1,
    "chapter": "Ch12",
    "topic": "Surface area of hemisphere from diameter",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 17,
    "marks": 1,
    "chapter": "Ch13",
    "topic": "Median from mean and mode",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 18,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Complement on a die",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 19,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Probability of 53 Mondays in a year",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 20,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Claim about number of quadratic polynomial zeros",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 21,
    "marks": 2,
    "chapter": "Ch02",
    "topic": "Compute expression in zeros using coefficients",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 22,
    "marks": 2,
    "chapter": "Ch07",
    "topic": "Use BPT proportions",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 23,
    "marks": 2,
    "chapter": "Ch06",
    "topic": "Unknown centre coordinate from point and radius",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 24,
    "marks": 2,
    "chapter": "Ch09",
    "topic": "Find sum of trig ratios given tangent",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 25,
    "marks": 2,
    "chapter": "Ch08",
    "topic": "Find length of tangent chord in concentric circles",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 26,
    "marks": 3,
    "chapter": "Ch01",
    "topic": "Prove a square root irrational",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 27,
    "marks": 3,
    "chapter": "Ch06",
    "topic": "Find ratio and intersection on x-axis",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 28,
    "marks": 3,
    "chapter": "Ch09",
    "topic": "Prove an identity from parametrised sine and cosine",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 29,
    "marks": 3,
    "chapter": "Ch08",
    "topic": "Radius of incircle of a right triangle",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 30,
    "marks": 3,
    "chapter": "Ch12",
    "topic": "Volume of cylinder with hemispherical ends",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 31,
    "marks": 3,
    "chapter": "Ch14",
    "topic": "Count equal and unequal results from two dice",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 32,
    "marks": 5,
    "chapter": "Ch03",
    "topic": "Graphically solve equations and find enclosed triangle area",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 33,
    "marks": 5,
    "chapter": "Ch04",
    "topic": "Train speeds from a uniform-distance quadratic model",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 34,
    "marks": 5,
    "chapter": "Ch07",
    "topic": "State and prove Basic Proportionality Theorem",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 35,
    "marks": 5,
    "chapter": "Ch13",
    "topic": "Find two unknown frequencies from grouped mean and total",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 36,
    "marks": 4,
    "chapter": "Ch05",
    "topic": "Potato race distances and their arithmetic sum",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 37,
    "marks": 4,
    "chapter": "Ch10",
    "topic": "Radio tower heights and wires at two elevations",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "26S",
    "year": "2026",
    "set": "30/1/1",
    "question": 38,
    "marks": 4,
    "chapter": "Ch11",
    "topic": "Wire brooch radius circumference and sector geometry",
    "cohort": 1,
    "kind": "annual"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 1,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Find exponent of a given prime in factorisation",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 2,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Count polynomial zeros from x-axis crossing and touching",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 3,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Solve a pair of simultaneous linear equations",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 4,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Find an equilateral triangle vertex parameter using distances",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 5,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "Compare areas of similar triangles from parallel sides and a length ratio; historical area-ratio theorem outside current scope as a standalone result",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 6,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Evaluate secant and cosecant from given cotangent",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 7,
    "marks": 1,
    "chapter": "Ch11",
    "topic": "Find quadrant area from circumference",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 8,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Use probability of an event and its complement",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 9,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Use HCF to find greatest exact walking rate",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 10,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Read number of zeros from a polynomial graph",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 11,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Identify an equation giving a parallel line",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 12,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Find missing ordinate of parallelogram vertex using midpoint",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 13,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "Distinguish similar triangles from congruent triangles",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 14,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Use complementary right-triangle angles for cosine",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 15,
    "marks": 1,
    "chapter": "Ch11",
    "topic": "Find arc length traced by clock hand",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 16,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Calculate card probability excluding ace and spade",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 17,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Use LCM to find when three alarms coincide",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 18,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Form quadratic polynomial given sum and product of zeros",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 19,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Equate squared distances of two points from a centre",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 20,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Evaluate trigonometric expression from given secant",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 21,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Find HCF after subtracting specified remainders",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 22,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Identify a number outside the valid probability interval",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 23,
    "marks": 1,
    "chapter": "Ch11",
    "topic": "Use wheel circumference and distance to count revolutions",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 24,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Use tangent-cotangent relation to evaluate sine and cosine",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 25,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Use section formula and a line equation to find the division ratio",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 26,
    "marks": 1,
    "chapter": "OUT",
    "topic": "Apply factor theorem to a cubic with unknown coefficients; outside current Class X polynomial scope",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 27,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Reason whether powers of coprime numbers remain coprime",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 28,
    "marks": 1,
    "chapter": "Ch11",
    "topic": "Find area of an inscribed square from circle area",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 29,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Classify a triangle using coordinate distances",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 30,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "Use sum/product of polynomial zeros to find coefficient parameter",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 31,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Find terminal digit of an expression with powers",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 32,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Use section formula to find the ratio of division by y-axis",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 33,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Simplify a difference of squares using trig identity",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 34,
    "marks": 1,
    "chapter": "Ch11",
    "topic": "Compare areas of circle and square from perimeter ratio",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 35,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "Probability that repeated die rolls avoid six",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 36,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "Identify an impossible HCF from given LCM",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 37,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "Solve a missing length from parallel perpendiculars and similar triangles",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 38,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Use two linear angle constraints to find sum of extreme angles",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 39,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "Express tangent from sum of secant and tangent",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 40,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "Find equilateral triangle vertex coordinates from base midpoint",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 41,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Book rental: write linear equation for first customer",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 42,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Book rental: write linear equation for second customer",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 43,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Book rental: solve for fixed charge",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 44,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Book rental: solve for additional daily charge",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 45,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "Book rental: calculate the extended total bill",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 46,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "Trapezium map: identify the valid triangle-similarity criterion",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 47,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "Trapezium map: compare areas of similar triangles; historical area-ratio theorem outside current scope as a standalone result",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 48,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "Trapezium map: compare corresponding side lengths using perimeter ratio",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 49,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "Trapezium map: order corresponding vertices for a similarity statement",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "22T1S",
    "year": "2022-T1",
    "set": "030/2/4",
    "question": 50,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "Trapezium map: use area ratio to infer ratio of corresponding altitudes; historical area-ratio theorem outside current scope as a standalone result",
    "cohort": 1,
    "kind": "term1"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 1,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "product of polynomial zeros and leading coefficient",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 2,
    "marks": 1,
    "chapter": "Ch05",
    "topic": "common difference from an initial and later term",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 3,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "midpoint of a line segment",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 4,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "derive secant from sine",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 5,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "greatest common divisor of two integers",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 6,
    "marks": 1,
    "chapter": "Ch04",
    "topic": "repeated quadratic root and parameter",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 7,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "complement of a winning event",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 8,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "distance between two coordinates",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 9,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "simplify squared sine and cosine to solve for an angle",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 10,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "probability of drawing a red queen",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 11,
    "marks": 1,
    "chapter": "Ch13",
    "topic": "identify the median from its definition",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 12,
    "marks": 1,
    "chapter": "Ch12",
    "topic": "volume of a sphere",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 13,
    "marks": 1,
    "chapter": "Ch13",
    "topic": "empirical mean-median-mode relation",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 14,
    "marks": 1,
    "chapter": "Ch12",
    "topic": "find slant height of a cone",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 15,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "use a known zero to find a coefficient",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 16,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "endpoint of a horizontal diameter",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 17,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "identify an inconsistent pair using coefficient ratios",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 18,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "probability of equal results on two dice",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 19,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "assertion-reason on tangent radii and a cyclic quadrilateral",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 20,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "assertion-reason on zeros and x-intercepts",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 21,
    "marks": 2,
    "chapter": "Ch07",
    "topic": "angle-based similarity and side relation",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 22,
    "marks": 2,
    "chapter": "Ch03",
    "topic": "solve a linear pair; OR test a common point",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 23,
    "marks": 2,
    "chapter": "Ch01",
    "topic": "irrationality by contradiction; OR establish a common factor",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 24,
    "marks": 2,
    "chapter": "Ch09",
    "topic": "evaluate sine and cosine at standard angles",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 25,
    "marks": 2,
    "chapter": "Ch14",
    "topic": "infer missing ball counts from probability",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 26,
    "marks": 3,
    "chapter": "Ch01",
    "topic": "LCM of repeating alarm intervals",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 27,
    "marks": 3,
    "chapter": "Ch03",
    "topic": "model supplementary angles with a difference",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 28,
    "marks": 3,
    "chapter": "Ch06",
    "topic": "two internal trisection points",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 29,
    "marks": 3,
    "chapter": "Ch08",
    "topic": "chord length between concentric circles; OR angle relation between tangents",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 30,
    "marks": 3,
    "chapter": "Ch12",
    "topic": "surface area of cylinder with hemispheres; OR capacity of a recessed glass",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 31,
    "marks": 3,
    "chapter": "Ch09",
    "topic": "prove a cosecant-cotangent identity",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 32,
    "marks": 5,
    "chapter": "Ch07",
    "topic": "prove basic proportionality; OR use corresponding medians to establish similarity",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 33,
    "marks": 5,
    "chapter": "Ch05",
    "topic": "sum of decreasing sequence and its zero term",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 34,
    "marks": 5,
    "chapter": "Ch10",
    "topic": "tower heights from shadows; OR depression angles between buildings",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 35,
    "marks": 5,
    "chapter": "Ch11",
    "topic": "minor and major segment areas",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 36,
    "marks": 4,
    "chapter": "Ch04",
    "topic": "sprinkler radii from a quadratic model; area as applied context",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 37,
    "marks": 4,
    "chapter": "Ch13",
    "topic": "leaf-length frequencies and median; OR find mode",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "24B",
    "year": "2024",
    "set": "430/1/3",
    "question": 38,
    "marks": 4,
    "chapter": "Ch08",
    "topic": "mirror with equal tangents: lengths and central angle; OR radius",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 1,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "derive LCM of coprime integers",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 2,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "classify a sum involving a square root",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 3,
    "marks": 1,
    "chapter": "Ch04",
    "topic": "compute the discriminant",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 4,
    "marks": 1,
    "chapter": "Ch04",
    "topic": "convert a rational equation to quadratic form",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 5,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "compute abscissa minus ordinate",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 6,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "midpoint as a division ratio",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 7,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "identify an invalid similarity criterion",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 8,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "compare side relations in triangle diagrams",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 9,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "find tangent length from radius-centre triangle",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 10,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "test standard-angle equalities",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 11,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "evaluate a trigonometric expression",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 12,
    "marks": 1,
    "chapter": "Ch10",
    "topic": "identify an angle of depression in a diagram",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 13,
    "marks": 1,
    "chapter": "Ch11",
    "topic": "perimeter of a shaded circular shape",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 14,
    "marks": 1,
    "chapter": "Ch11",
    "topic": "ratio of quadrant area to whole circle",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 15,
    "marks": 1,
    "chapter": "Ch12",
    "topic": "compare curved and total surface areas",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 16,
    "marks": 1,
    "chapter": "Ch13",
    "topic": "class mark of the median interval",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 17,
    "marks": 1,
    "chapter": "Ch13",
    "topic": "interpret grouped runs data",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 18,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "distinguish a possible outcome on a die",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 19,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "assertion-reason on HCF as a factor",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 20,
    "marks": 1,
    "chapter": "Ch03",
    "topic": "assertion-reason on number of solutions for a parameter",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 21,
    "marks": 2,
    "chapter": "Ch03",
    "topic": "solve simultaneous equations",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 22,
    "marks": 2,
    "chapter": "Ch07",
    "topic": "prove similarity from parallel lines; OR alternate geometry item",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 23,
    "marks": 2,
    "chapter": "Ch08",
    "topic": "find a chord tangent to an inner circle",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 24,
    "marks": 2,
    "chapter": "Ch09",
    "topic": "infer angles from ratios; OR establish tangent of 45 degrees",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 25,
    "marks": 2,
    "chapter": "Ch11",
    "topic": "calculate minor segment area",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 26,
    "marks": 3,
    "chapter": "Ch01",
    "topic": "prove irrationality; OR complete a prime factor tree",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 27,
    "marks": 3,
    "chapter": "Ch02",
    "topic": "construct a polynomial from the sum and product of zeros",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 28,
    "marks": 3,
    "chapter": "Ch03",
    "topic": "solve by graph; OR solve using a given ratio",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 29,
    "marks": 3,
    "chapter": "Ch08",
    "topic": "prove a circumscribed rectangle is a square",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 30,
    "marks": 3,
    "chapter": "Ch09",
    "topic": "prove a trigonometric identity",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 31,
    "marks": 3,
    "chapter": "Ch14",
    "topic": "good and defective pens before and after pooling lots",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 32,
    "marks": 5,
    "chapter": "Ch04",
    "topic": "model two numbers with squared relationships; OR repeated roots",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 33,
    "marks": 5,
    "chapter": "Ch07",
    "topic": "prove a quadrilateral is a trapezium using diagonal ratios",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 34,
    "marks": 5,
    "chapter": "Ch12",
    "topic": "cone-hemisphere volume; OR cube-hemisphere surface area",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 35,
    "marks": 5,
    "chapter": "Ch13",
    "topic": "mean from grouped component lifetimes",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 36,
    "marks": 4,
    "chapter": "Ch10",
    "topic": "ladder geometry and road width; OR alternate ladder length",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 37,
    "marks": 4,
    "chapter": "Ch05",
    "topic": "flower spiral radii, term and partial sums",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "25B",
    "year": "2025",
    "set": "430/1/1",
    "question": 38,
    "marks": 4,
    "chapter": "Ch06",
    "topic": "park-gate distance and coordinates of fountains dividing a segment",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 1,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "obtain LCM from given HCF and product",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 2,
    "marks": 1,
    "chapter": "Ch04",
    "topic": "parameter for real equal roots",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 3,
    "marks": 1,
    "chapter": "Ch12",
    "topic": "compare surfaces of two hemispheres joined at a point",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 4,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "use a tangent and radius triangle to find length",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 5,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "probability of selecting an irrational entry from a finite list",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 6,
    "marks": 1,
    "chapter": "Ch02",
    "topic": "zeros of a constant polynomial from its graph",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 7,
    "marks": 1,
    "chapter": "Ch05",
    "topic": "term count from endpoints and progression sum",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 8,
    "marks": 1,
    "chapter": "Ch13",
    "topic": "compute the coded step-deviation mean",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 9,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "probability of a specified card event",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 10,
    "marks": 1,
    "chapter": "Ch06",
    "topic": "distance between a pair of coordinates",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 11,
    "marks": 1,
    "chapter": "Ch12",
    "topic": "surface area of a cone mounted on a hemisphere",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 12,
    "marks": 1,
    "chapter": "Ch08",
    "topic": "angle relation between two tangents to a circle",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 13,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "evaluate a standard-angle expression",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 14,
    "marks": 1,
    "chapter": "Ch05",
    "topic": "nth term of a progression involving radicals",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 15,
    "marks": 1,
    "chapter": "Ch07",
    "topic": "use side proportionality to find a division ratio",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 16,
    "marks": 1,
    "chapter": "Ch09",
    "topic": "derive tangent from sine",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 17,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "classify a product plus one as prime or composite",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 18,
    "marks": 1,
    "chapter": "Ch11",
    "topic": "arc length from radius and central angle",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 19,
    "marks": 1,
    "chapter": "Ch14",
    "topic": "assertion-reason on an event probability and its valid range",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 20,
    "marks": 1,
    "chapter": "Ch01",
    "topic": "assertion-reason on prime factors of a power of four",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 21,
    "marks": 2,
    "chapter": "Ch09",
    "topic": "infer angles from standard sine and tangent values",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 22,
    "marks": 2,
    "chapter": "Ch02",
    "topic": "reciprocal sum of zeros; OR a prescribed ratio of zeros",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 23,
    "marks": 2,
    "chapter": "Ch06",
    "topic": "coordinate of the point on the y-axis in a semicircle diagram",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 24,
    "marks": 2,
    "chapter": "Ch08",
    "topic": "equal tangent segments around a circumscribed shape",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 25,
    "marks": 2,
    "chapter": "Ch07",
    "topic": "find lengths from two sets of parallels inside a triangle",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 26,
    "marks": 3,
    "chapter": "Ch08",
    "topic": "prove a circumscribed parallelogram is a rhombus",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 27,
    "marks": 3,
    "chapter": "Ch11",
    "topic": "areas of minor and major circle segments",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 28,
    "marks": 3,
    "chapter": "Ch09",
    "topic": "prove a trigonometric identity",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 29,
    "marks": 3,
    "chapter": "Ch01",
    "topic": "prove the square root of five is irrational",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 30,
    "marks": 3,
    "chapter": "Ch14",
    "topic": "two dice: probabilities for sum and product conditions",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 31,
    "marks": 3,
    "chapter": "Ch06",
    "topic": "find rhombus diagonals and area; OR trisection followed by substitution",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 32,
    "marks": 5,
    "chapter": "Ch05",
    "topic": "infer progression from two terms and solve term and sum conditions",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 33,
    "marks": 5,
    "chapter": "Ch07",
    "topic": "prove basic proportionality; OR prove a median relation in similar triangles",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 34,
    "marks": 5,
    "chapter": "Ch10",
    "topic": "use reciprocal angles of elevation for a building and a tower",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 35,
    "marks": 5,
    "chapter": "Ch03",
    "topic": "construct and solve a linear system from number clues; OR graph a pair",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 36,
    "marks": 4,
    "chapter": "Ch04",
    "topic": "find enclosure dimensions from fencing and area using a quadratic",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 37,
    "marks": 4,
    "chapter": "Ch13",
    "topic": "convert AQI grouped data and calculate mode; OR median",
    "cohort": 2,
    "kind": "annual"
  },
  {
    "paper": "26B",
    "year": "2026",
    "set": "430/4/1",
    "question": 38,
    "marks": 4,
    "chapter": "Ch12",
    "topic": "calculate volumes of conical and cylindrical wood pieces; OR surface area",
    "cohort": 2,
    "kind": "annual"
  }
];

export interface ChapterAuditStat {
  chapterCode: string;
  chapterName: string;
  yearlyRaw: Record<string, number>;
  yearsSeen: number;
  totalYears: number;
  meanOutOf80: number;
  minNormalized: number;
  maxNormalized: number;
  slotCountsByMarks: Record<1 | 2 | 3 | 4 | 5, number>;
}

export function computeChapterAuditMatrix(cohort: AuditTrackCohort): {
  years: string[];
  rows: ChapterAuditStat[];
} {
  const annualPapers = Object.values(AUDIT_PAPERS)
    .filter((p) => p.cohort === cohort && p.kind === "annual")
    .sort((a, b) => Number(a.year) - Number(b.year));

  const years = annualPapers.map((p) => p.year);
  const paperByYear = Object.fromEntries(annualPapers.map((p) => [p.year, p]));
  const chapterCodes = Object.keys(AUDIT_CHAPTER_NAMES);

  const rows: ChapterAuditStat[] = chapterCodes.map((code) => {
    const yearlyRaw: Record<string, number> = {};
    const normValues: number[] = [];
    const slotCountsByMarks: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let yearsSeen = 0;

    for (const yr of years) {
      const pMeta = paperByYear[yr];
      const matching = AUDIT_ROWS.filter(
        (r) => r.cohort === cohort && r.kind === "annual" && r.year === yr && r.chapter === code
      );
      const rawSum = matching.reduce((acc, r) => acc + r.marks, 0);
      yearlyRaw[yr] = rawSum;
      if (rawSum > 0) yearsSeen += 1;
      const norm = pMeta.max ? (rawSum * 80) / pMeta.max : rawSum;
      normValues.push(Number(norm.toFixed(2)));

      for (const r of matching) {
        const m = Math.round(r.marks) as 1 | 2 | 3 | 4 | 5;
        if (slotCountsByMarks[m] !== undefined) {
          slotCountsByMarks[m] += 1;
        }
      }
    }

    const mean = normValues.length
      ? Number((normValues.reduce((a, b) => a + b, 0) / normValues.length).toFixed(2))
      : 0;

    return {
      chapterCode: code,
      chapterName: AUDIT_CHAPTER_NAMES[code],
      yearlyRaw,
      yearsSeen,
      totalYears: years.length,
      meanOutOf80: mean,
      minNormalized: normValues.length ? Math.min(...normValues) : 0,
      maxNormalized: normValues.length ? Math.max(...normValues) : 0,
      slotCountsByMarks,
    };
  });

  return { years, rows };
}
