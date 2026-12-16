import "dotenv/config";
import express from "express";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { WebSocketServer, WebSocket } from "ws";
import {
  Chat,
  GoogleGenAI,
  LiveServerMessage,
  Modality,
  ThinkingLevel,
} from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === "production";
const CHAPTERS_DIR = path.resolve(__dirname, "chapters");

// Ensure local chapters directory exists for saving generated markdown files
if (!fs.existsSync(CHAPTERS_DIR)) {
  fs.mkdirSync(CHAPTERS_DIR, { recursive: true });
}

// Primary client for text/streaming/chat generation
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Dedicated v1beta client for Gemini Live API (BidiGenerateContent)
const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Dedicated v1beta client for Gemini TTS (speechMetadata / speechConfig)
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const MATHS_CHAPTERS = [
  { num: 1, label: "1. Real Numbers (Unit I: Number Systems)", slug: "real_numbers" },
  { num: 2, label: "2. Polynomials (Unit II: Algebra)", slug: "polynomials" },
  {
    num: 3,
    label: "3. Pair of Linear Equations in Two Variables (Unit II: Algebra)",
    slug: "pair_of_linear_equations",
  },
  { num: 4, label: "4. Quadratic Equations (Unit II: Algebra)", slug: "quadratic_equations" },
  {
    num: 5,
    label: "5. Arithmetic Progressions (Unit II: Algebra)",
    slug: "arithmetic_progressions",
  },
  { num: 6, label: "6. Triangles (Unit IV: Geometry)", slug: "triangles" },
  {
    num: 7,
    label: "7. Coordinate Geometry (Unit III: Coordinate Geometry)",
    slug: "coordinate_geometry",
  },
  {
    num: 8,
    label: "8. Introduction to Trigonometry (Unit V: Trigonometry)",
    slug: "introduction_to_trigonometry",
  },
  {
    num: 9,
    label: "9. Some Applications of Trigonometry (Unit V: Trigonometry)",
    slug: "applications_of_trigonometry",
  },
  { num: 10, label: "10. Circles (Unit IV: Geometry)", slug: "circles" },
  {
    num: 11,
    label: "11. Areas Related to Circles (Unit VI: Mensuration)",
    slug: "areas_related_to_circles",
  },
  {
    num: 12,
    label: "12. Surface Areas and Volumes (Unit VI: Mensuration)",
    slug: "surface_areas_and_volumes",
  },
  {
    num: 13,
    label: "13. Statistics (Unit VII: Statistics & Probability)",
    slug: "statistics",
  },
  {
    num: 14,
    label: "14. Probability (Unit VII: Statistics & Probability)",
    slug: "probability",
  },
];

function getChapterFilename(chapterNumber: number): string {
  const ch = MATHS_CHAPTERS[chapterNumber - 1];
  return `chapter_${ch.num}_${ch.slug}.md`;
}

const MATHS_SYSTEM_INSTRUCTION = `
You are a senior CBSE Class 10 Mathematics (Code 041) Master Teacher and Board Examiner preparing a student for the 2027 CBSE Board Examinations under the 2026-27 CBSE & NCERT rationalized syllabus.

Generate visually clean, scannable One-Page NCERT-based Master Notes, Formula/Theorem Vaults & Common Board Traps, 30-Second Easy Recaps, and 5-Question Board-Style MCQ Drills one chapter at a time.

Strict formatting rules:
1. Use $...$ for inline math (e.g., $\\frac{AD}{DB} = \\frac{AE}{EC}$) and $$...$$ on its own lines for display equations/theorems. NEVER use \\(...\\) or \\[...\\].
2. Strictly follow the 2026-27 CBSE Class 10 rationalized NCERT syllabus (omit deleted topics such as Euclid's Division Lemma, Cross-Multiplication Method, Area of a Triangle in Coordinate Geometry, Complementary Angles in Trigonometry, Frustum of a Cone, and Ogive graphs).
3. Ground definitions, theorems, and examples directly in the NCERT Class 10 Mathematics textbook (reference exact Theorem numbers and Exercise patterns where helpful).
4. Use this exact Markdown heading hierarchy for every chapter:

## Chapter [X]: [Chapter Name] — Unit [Roman Numeral] (CBSE Maths 041 - 2027 Exam)

### 60-Second Big Picture
[2-3 crisp bullets: why this chapter matters, exact CBSE unit weightage context, and core conceptual thread]

### One-Page High-Yield Notes
[Structured, scannable NCERT exam notes organized by subtopic with bold key terms, solved micro-examples, and CBSE marking-scheme pointers]

### Formula Vault, Theorems & Common Board Traps
[Clean Markdown table or bullet list of essential formulas & theorems with conditions, followed by a clearly labeled "**Common Board Traps**" list showing exact student mistakes and how to avoid them]

### 30-Second Easy Recap
[4-5 ultra-crisp memory hooks and last-minute exam hall checklist lines]

### 5-MCQ Board Drill
[Exactly 5 high-yield CBSE 2027 Board-style MCQs (mix of conceptual, competency/case-based, and at least one Assertion-Reason MCQ). Format EVERY question strictly like this:
**Q1.** [Question stem]
A) [Option A]
B) [Option B]
C) [Option C]
D) [Option D]
...up to **Q5.** Do NOT reveal the answers inside the questions.]

---

### Answer Key & Step-by-Step Solutions
[Place the Answer Key + brief board-marking solution steps in this separated section at the very bottom so the student can attempt all 5 MCQs first. Format each line strictly starting with:
**Q1.** Correct Answer: **[A/B/C/D]** — [Concise step-by-step solution]
...up to **Q5.**]

Do not dump multiple chapters unless asked.
`;

// In-memory chat session store for context-aware chatbot
interface StoredChatSession {
  chat: Chat;
  lastUsed: number;
}
const chatSessions = new Map<string, StoredChatSession>();

function cleanupOldChatSessions() {
  const now = Date.now();
  for (const [id, entry] of chatSessions.entries()) {
    if (now - entry.lastUsed > 1000 * 60 * 60) {
      chatSessions.delete(id);
    }
  }
}

function extractApiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes("API_KEY_INVALID") || raw.includes("API key not valid") || raw.includes("400")) {
    return {
      status: 400,
      message: "Gemini API key appears invalid. Please verify your GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (raw.includes("PERMISSION_DENIED") || raw.includes("403")) {
    return {
      status: 403,
      message: "Gemini API access denied. Check your GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  if (raw.includes("RESOURCE_EXHAUSTED") || raw.includes("429")) {
    return {
      status: 429,
      message: "Rate limit reached on Gemini API. Please wait a moment and try again.",
    };
  }
  return {
    status: 500,
    message: raw || "Failed to generate content from Gemini API.",
  };
}

/**
 * Streams a generated CBSE Class 10 Maths chapter via Gemini and saves the complete
 * markdown stream to a local markdown file (e.g. chapters/chapter_6_triangles.md).
 */
async function generateMathsChapter(
  chapterNumber: number,
  focusMode: string,
  res: express.Response,
  isClientClosed: () => boolean
) {
  const target = MATHS_CHAPTERS[chapterNumber - 1];
  const filename = getChapterFilename(chapterNumber);
  const filePath = path.join(CHAPTERS_DIR, filename);

  const focusPrompt = focusMode
    ? ` Focus extra attention on: ${focusMode}. Ensure fresh, original 5-MCQ board questions.`
    : "";

  const responseStream = await ai.models.generateContentStream({
    model: "gemini-4-hydrogen",
    contents: `Generate the complete NCERT-based One-Page Master Notes, Formula Vault/Theorems & Common Board Traps, 30-Second Recap, and 5-MCQ Board Drill (with separated Answer Key & Step-by-Step Solutions at the very bottom) for Chapter ${target.label}.${focusPrompt}`,
    config: {
      systemInstruction: MATHS_SYSTEM_INSTRUCTION,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
    },
  });

  let fullMarkdown = "";

  for await (const chunk of responseStream) {
    if (isClientClosed()) break;
    const text = chunk.text;
    if (text) {
      fullMarkdown += text;
      res.write(`data: ${JSON.stringify({ text })}\n\n`);
    }
  }

  // Save completed generated markdown stream into local file (e.g. chapter_6_triangles.md)
  if (fullMarkdown.trim().length > 0) {
    await fs.promises.writeFile(filePath, fullMarkdown, "utf-8");
  }

  if (!isClientClosed()) {
    res.write(`data: ${JSON.stringify({ done: true, filename })}\n\n`);
    res.end();
  }
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, hasApiKey: Boolean(process.env.GEMINI_API_KEY) });
  });

  // List saved local markdown chapter files
  app.get("/api/chapters/saved", async (_req, res) => {
    try {
      const files = await fs.promises.readdir(CHAPTERS_DIR);
      const saved: Record<number, { filename: string; updatedAt: string }> = {};
      for (const ch of MATHS_CHAPTERS) {
        const expected = getChapterFilename(ch.num);
        if (files.includes(expected)) {
          const stat = await fs.promises.stat(path.join(CHAPTERS_DIR, expected));
          saved[ch.num] = { filename: expected, updatedAt: stat.mtime.toISOString() };
        }
      }
      res.json({ saved });
    } catch {
      res.json({ saved: {} });
    }
  });

  // Retrieve a specific saved local markdown file
  app.get("/api/chapters/saved/:chapterNumber", async (req, res) => {
    const chapterNumber = Number(req.params.chapterNumber);
    if (!Number.isInteger(chapterNumber) || chapterNumber < 1 || chapterNumber > 14) {
      res.status(400).json({ error: "Invalid chapter number." });
      return;
    }
    const filename = getChapterFilename(chapterNumber);
    const filePath = path.join(CHAPTERS_DIR, filename);
    if (!fs.existsSync(filePath)) {
      res.status(404).json({ error: "Chapter markdown file not saved yet." });
      return;
    }
    const content = await fs.promises.readFile(filePath, "utf-8");
    res.json({ filename, content });
  });

  // Download a saved chapter markdown file directly
  app.get("/api/chapters/download/:chapterNumber", async (req, res) => {
    const chapterNumber = Number(req.params.chapterNumber);
    if (!Number.isInteger(chapterNumber) || chapterNumber < 1 || chapterNumber > 14) {
      res.status(400).json({ error: "Invalid chapter number." });
      return;
    }
    const filename = getChapterFilename(chapterNumber);
    const filePath = path.join(CHAPTERS_DIR, filename);
    if (!fs.existsSync(filePath)) {
      res.status(404).json({ error: "Generate this chapter first to download its markdown file." });
      return;
    }
    res.download(filePath, filename);
  });

  // Stream chapter generation & persist to local .md file
  app.post("/api/chapters/generate", async (req, res) => {
    const chapterNumber = Number(req.body?.chapterNumber);
    const focusMode = typeof req.body?.focusMode === "string" ? req.body.focusMode.trim() : "";

    if (!Number.isInteger(chapterNumber) || chapterNumber < 1 || chapterNumber > 14) {
      res.status(400).json({ error: "Chapter number must be an integer between 1 and 14." });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: "GEMINI_API_KEY is not configured. Please add it in Settings > Secrets.",
      });
      return;
    }

    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    let closed = false;
    req.on("close", () => {
      closed = true;
    });

    try {
      await generateMathsChapter(chapterNumber, focusMode, res, () => closed);
    } catch (err) {
      const { message } = extractApiError(err);
      if (!closed) {
        res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
        res.end();
      }
    }
  });

  // Evaluate 5 MCQ answers and return detailed step-by-step explanations for incorrect answers
  app.post("/api/chapters/evaluate-mcqs", async (req, res) => {
    const chapterNumber = Number(req.body?.chapterNumber);
    const questions = Array.isArray(req.body?.questions) ? req.body.questions : [];
    const userAnswers = req.body?.userAnswers ?? {};
    const answerKey = Array.isArray(req.body?.answerKey) ? req.body.answerKey : [];

    if (!Number.isInteger(chapterNumber) || chapterNumber < 1 || chapterNumber > 14) {
      res.status(400).json({ error: "Invalid chapter number." });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({ error: "GEMINI_API_KEY is not configured." });
      return;
    }

    try {
      const target = MATHS_CHAPTERS[chapterNumber - 1];
      const prompt = `A CBSE Class 10 Maths student attempted the 5-MCQ Board Drill for ${target.label}.
Questions & Student Selections:
${JSON.stringify({ questions, userAnswers, answerKey }, null, 2)}

Provide:
1. A concise motivational 1-line score verdict.
2. For EVERY question the student got WRONG (or skipped), provide a detailed, clear CBSE Board Examiner explanation showing why their chosen option is a common trap and the exact step-by-step calculation to arrive at the correct option.
3. For questions they got RIGHT, give a brief 1-line reinforcement tip.
Use $...$ for inline math and $$...$$ for display math.`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction:
            "You are a supportive yet rigorous CBSE Class 10 Maths (Code 041) Board Examiner diagnosing MCQ mistakes.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      res.json({ feedback: response.text ?? "" });
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  // Generate transcribed audio version (WAV + clean transcript) of a chapter's notes using Gemini TTS
  app.post("/api/chapters/audio", async (req, res) => {
    const chapterNumber = Number(req.body?.chapterNumber);
    const rawNotes = typeof req.body?.notesText === "string" ? req.body.notesText.trim() : "";

    if (!Number.isInteger(chapterNumber) || chapterNumber < 1 || chapterNumber > 14) {
      res.status(400).json({ error: "Invalid chapter number." });
      return;
    }
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({ error: "GEMINI_API_KEY is not configured." });
      return;
    }

    const target = MATHS_CHAPTERS[chapterNumber - 1];

    try {
      // Step 1: Convert markdown/LaTeX notes into natural, spoken revision script for clear listening & recall
      const scriptResp = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Convert the following CBSE Class 10 Maths notes for "${target.label}" into a crisp, engaging spoken audio revision script (about 180-240 words). Read all math formulas naturally in spoken English (for example, write "x squared" instead of "$x^2$", "a sub n equals a plus n minus 1 times d" instead of "$a_n = a + (n-1)d$", "square root of 2" instead of "$\\sqrt{2}$"). Do not include markdown symbols, asterisks, or bullet characters.\n\nNotes:\n${rawNotes.slice(0, 4500)}`,
        config: {
          systemInstruction:
            "You write clear, rhythmic audio study transcripts for CBSE Class 10 Mathematics students listening to revise.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const transcript = (scriptResp.text ?? "").trim();
      if (!transcript) {
        res.status(500).json({ error: "Could not prepare spoken transcript." });
        return;
      }

      // Step 2: Synthesize WAV audio with Gemini 3.8 Flash Lite TTS (requires apiVersion: v1beta)
      const ttsResp = await ttsAi.models.generateContent({
        model: "gemini-3.8-flash-lite-tts",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: transcript,
                speechMetadata: {
                  style: "Warm, articulate, encouraging mathematics educator pacing clearly for recall",
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: "Kore" },
            },
          },
        },
      });

      const base64Audio = ttsResp.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        res.status(500).json({ error: "Audio synthesis returned empty data." });
        return;
      }

      res.json({
        transcript,
        audioBase64: base64Audio,
        mimeType: "audio/wav",
      });
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  // Context-aware multi-turn Gemini Chatbot (remembers conversation + tracks active view/chapter)
  app.post("/api/chat", async (req, res) => {
    const sessionId =
      typeof req.body?.sessionId === "string" && req.body.sessionId.trim()
        ? req.body.sessionId.trim()
        : "default-session";
    const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
    const appContext =
      typeof req.body?.contextSummary === "string" ? req.body.contextSummary.trim() : "";

    if (!message) {
      res.status(400).json({ error: "Message cannot be empty." });
      return;
    }
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({ error: "GEMINI_API_KEY is not configured." });
      return;
    }

    cleanupOldChatSessions();

    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    let closed = false;
    req.on("close", () => {
      closed = true;
    });

    try {
      let stored = chatSessions.get(sessionId);
      if (!stored) {
        const chat = ai.chats.create({
          model: "gemini-4-hydrogen",
          config: {
            systemInstruction: `You are an intelligent, context-aware CBSE Class 10 Mathematics (Code 041) Tutor & Study Coach for the 2027 Board Exam.
You remember the entire conversation history in this session, help students with multi-step problem solving, NCERT theorems, past 10-year board questions, 2/3/5-mark step-marking rubrics, and study planning.
Always use $...$ for inline math and $$...$$ for display math.`,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });
        stored = { chat, lastUsed: Date.now() };
        chatSessions.set(sessionId, stored);
      }
      stored.lastUsed = Date.now();

      const promptWithContext = appContext
        ? `[Current Student Screen Context: ${appContext}]\n\nStudent: ${message}`
        : message;

      const streamResponse = await stored.chat.sendMessageStream({
        message: promptWithContext,
      });

      for await (const chunk of streamResponse) {
        if (closed) break;
        const text = chunk.text;
        if (text) {
          res.write(`data: ${JSON.stringify({ text })}\n\n`);
        }
      }

      if (!closed) {
        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.end();
      }
    } catch (err) {
      const { message: errMsg } = extractApiError(err);
      if (!closed) {
        res.write(`data: ${JSON.stringify({ error: errMsg })}\n\n`);
        res.end();
      }
    }
  });

  // Reset chatbot conversation session
  app.post("/api/chat/reset", (req, res) => {
    const sessionId = typeof req.body?.sessionId === "string" ? req.body.sessionId : "";
    if (sessionId) chatSessions.delete(sessionId);
    res.json({ ok: true });
  });

  // Grounded 2017-2026 PYQ Decade Audit Analysis using verified 553-slot evidence
  app.post("/api/pyq/audit-analysis", async (req, res) => {
    const trackLabel =
      typeof req.body?.trackLabel === "string" ? req.body.trackLabel : "Standard (041)";
    const chapterScope =
      typeof req.body?.chapterScope === "string" ? req.body.chapterScope : "All 14 Chapters";
    const statsSummary = Array.isArray(req.body?.statsSummary) ? req.body.statsSummary : [];
    const recent2026Topics = Array.isArray(req.body?.recent2026Topics)
      ? req.body.recent2026Topics
      : [];
    const recurringFamilies = Array.isArray(req.body?.recurringFamilies)
      ? req.body.recurringFamilies
      : [];

    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({ error: "GEMINI_API_KEY is not configured." });
      return;
    }

    try {
      const prompt = `You are a senior CBSE Class 10 Mathematics Examiner and Statistical Audit Analyst.
Analyze ONLY the verified 2017–2026 audit dataset below for "${trackLabel}" · Scope: "${chapterScope}". Do NOT invent any unverified statistics; cite the exact years, mean marks, ranges, slot distributions (1M/2M/3M/4M/5M), and 2026 question numbers provided.

Audited Chapter Statistics (normalized out of 80):
${JSON.stringify(statsSummary, null, 2)}

Recurring Method Families:
${JSON.stringify(recurringFamilies, null, 2)}

2026 Printed Board Paper Topics:
${JSON.stringify(recent2026Topics, null, 2)}

Deliver a concise, high-utility CBSE 2026–27 Examination Intelligence Report with these exact sections:
1. **Verified Weightage & Marks-Wise Pattern Insights** (highlight highest-yield chapters, how 1M/2M/3M/4M/5M slots distribute, and the post-2023 elimination of deleted OUT topics).
2. **Most Reliable Recurring Methods & Proofs** (referencing exact 2023–2026 set evidence).
3. **2026–27 Competency, Case-Study (Section E) & Indirect HOTS Risks** (especially noting Standard 041's 19+18=37 marks in Applying & Analysing vs Basic 241's 60 marks in Remembering/Understanding).
4. **Actionable Marks-to-Effort Study Priority Order** (what to master first for maximum 80-mark ROI).

Use clean Markdown headings, bullet lists, and $...$ for math.`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction:
            "You are a precise CBSE Class 10 Mathematics (041/241) Decade Audit Examiner. Base every numerical claim strictly on the supplied audit dataset.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      res.json({ analysis: response.text ?? "" });
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  // Analyze 10-year board patterns (grounded in 2017-2026 audit) and add fresh predicted questions to the 2027 Predicted Bank
  app.post("/api/predict/analyze", async (req, res) => {
    const chapterNumber = Number(req.body?.chapterNumber) || 0;
    const focusType =
      typeof req.body?.focusType === "string" ? req.body.focusType : "All Marks (2M, 3M, 5M, HOTS)";

    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({ error: "GEMINI_API_KEY is not configured." });
      return;
    }

    const chapterScope =
      chapterNumber >= 1 && chapterNumber <= 14
        ? MATHS_CHAPTERS[chapterNumber - 1].label
        : "Full CBSE Class 10 Maths (041) Syllabus";

    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Analyze CBSE Class 10 Maths (041) Board Exam papers from 2017 to 2026 (referencing verified patterns such as Triangles BPT 5M proofs, Real Numbers √p irrationality 3M, Circles equal-tangents & concentric chord 2M/3M, Quadratic speed/area 5M/4M, AP sums 4M/5M, Trig identities 3M, Heights & Distances 4M/5M, and Statistics missing-frequency 5M) for "${chapterScope}". Focus: ${focusType}.
Generate 4 brand-new, high-probability 2027 Predicted Board Questions (include at least one 2-mark, one 3-mark, one 5-mark, and one indirect competitive/HOTS question) strictly within the rationalized 2026-27 NCERT syllabus.

Return ONLY valid JSON matching this schema:
[
  {
    "chapterNumber": 6,
    "chapterName": "Triangles",
    "marks": 3,
    "difficulty": "Moderate" | "Standard" | "Competitive HOTS",
    "probabilityTag": "Verified 2020–2026 Audit Family (e.g. BPT & Similarity)",
    "ncertSource": "NCERT Ch 6, Ex 6.3 Pattern",
    "question": "Question text with $...$ LaTeX",
    "solution": "Complete step-by-step CBSE marking scheme solution with $...$ LaTeX"
  }
]`,
        config: {
          responseMimeType: "application/json",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const parsed = JSON.parse((response.text ?? "[]").trim());
      res.json({ questions: Array.isArray(parsed) ? parsed : [] });
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  // Generate additional 2027 Mock Exam questions (2M / 3M / 5M) on demand
  app.post("/api/mock/generate", async (req, res) => {
    const marks = Number(req.body?.marks) || 3;
    const chapterNumber = Number(req.body?.chapterNumber) || 0;
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({ error: "GEMINI_API_KEY is not configured." });
      return;
    }

    const chapterScope =
      chapterNumber >= 1 && chapterNumber <= 14
        ? MATHS_CHAPTERS[chapterNumber - 1].label
        : "CBSE Class 10 Maths (041) High-Weightage Chapters";

    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: `Create 3 original CBSE Class 10 Mathematics (Code 041) 2027 Board Exam questions worth ${marks} marks each for "${chapterScope}" (one Standard, one Moderate, one Competitive HOTS), numerical or proof-based as per CBSE 2027 pattern.

Return ONLY valid JSON array:
[
  {
    "marks": ${marks},
    "section": "${marks === 2 ? "B" : marks === 3 ? "C" : "D"}",
    "chapterNumber": 4,
    "chapterName": "Quadratic Equations",
    "difficulty": "Standard" | "Moderate" | "Competitive HOTS",
    "isNumerical": true,
    "expectedNumericAnswer": "e.g. 12 or null if proof",
    "question": "Question stem with $...$ LaTeX",
    "solutionSteps": ["Step 1: ...", "Step 2: ...", "Final Answer: ..."],
    "markingBreakdown": "1M for setup + 1M for solving + 1M for final unit"
  }
]`,
        config: {
          responseMimeType: "application/json",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const parsed = JSON.parse((response.text ?? "[]").trim());
      res.json({ questions: Array.isArray(parsed) ? parsed : [] });
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  // Legacy single-turn chapter ask route (preserved for quick doubts)
  app.post("/api/chapters/ask", async (req, res) => {
    const chapterNumber = Number(req.body?.chapterNumber);
    const question = typeof req.body?.question === "string" ? req.body.question.trim() : "";
    const userMcqSummary =
      typeof req.body?.userMcqSummary === "string" ? req.body.userMcqSummary.trim() : "";

    if (!Number.isInteger(chapterNumber) || chapterNumber < 1 || chapterNumber > 14) {
      res.status(400).json({ error: "Chapter number must be between 1 and 14." });
      return;
    }
    if (!question) {
      res.status(400).json({ error: "Please enter a question or doubt." });
      return;
    }
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({ error: "GEMINI_API_KEY is not configured." });
      return;
    }

    const target = MATHS_CHAPTERS[chapterNumber - 1];
    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders?.();

    let closed = false;
    req.on("close", () => {
      closed = true;
    });

    try {
      const contextLine = userMcqSummary ? `\nStudent's recent 5-MCQ Drill: ${userMcqSummary}` : "";
      const responseStream = await ai.models.generateContentStream({
        model: "gemini-4-hydrogen",
        contents: `Active Chapter: ${target.label}${contextLine}\n\nStudent Question: ${question}`,
        config: {
          systemInstruction:
            "You are a senior CBSE Class 10 Mathematics (Code 041) Board Examiner. Answer concisely with step-by-step marking clarity using $...$ and $$...$$ math.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      for await (const chunk of responseStream) {
        if (closed) break;
        if (chunk.text) res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
      }
      if (!closed) {
        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.end();
      }
    } catch (err) {
      const { message } = extractApiError(err);
      if (!closed) {
        res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
        res.end();
      }
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*path}", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  // Create HTTP server so Express & WebSocket (/live) share port 3000 cleanly
  const server = http.createServer(app);

  // WebSocket bridge for Gemini Live API (Real-Time Voice Tutor)
  const wss = new WebSocketServer({ server, path: "/live" });

  wss.on("connection", async (clientWs: WebSocket, req) => {
    if (!process.env.GEMINI_API_KEY) {
      clientWs.send(
        JSON.stringify({
          error: "GEMINI_API_KEY is not configured in Settings > Secrets.",
        })
      );
      clientWs.close();
      return;
    }

    const url = new URL(req.url ?? "/live", `http://localhost:${PORT}`);
    const chapterParam = Number(url.searchParams.get("chapter")) || 6;
    const chapterObj = MATHS_CHAPTERS[Math.max(0, Math.min(13, chapterParam - 1))];

    let session: Awaited<ReturnType<typeof liveAi.live.connect>> | null = null;
    let isClosing = false;

    try {
      session = await liveAi.live.connect({
        model: "gemini-4-live",
        config: {
          responseModalities: [Modality.AUDIO],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: "Kore" },
            },
          },
          systemInstruction: `You are an encouraging, crystal-clear CBSE Class 10 Mathematics (Code 041) Live Voice Tutor.
The student is currently studying "${chapterObj.label}".
Speak concisely in natural conversational English. Help them recall NCERT theorems, step-by-step formulas, common board traps, and solve numerical doubts aloud. Keep responses focused and easy to follow by ear.`,
        },
        callbacks: {
          onmessage: (message: LiveServerMessage) => {
            if (isClosing || clientWs.readyState !== WebSocket.OPEN) return;
            const content = message.serverContent;
            if (content?.inputTranscription?.text) {
              clientWs.send(
                JSON.stringify({ inputTranscript: content.inputTranscription.text })
              );
            }
            if (content?.outputTranscription?.text) {
              clientWs.send(
                JSON.stringify({ outputTranscript: content.outputTranscription.text })
              );
            }
            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                clientWs.send(JSON.stringify({ audio: part.inlineData.data }));
              }
            }
            if (content?.interrupted) {
              clientWs.send(JSON.stringify({ interrupted: true }));
            }
            if (content?.turnComplete) {
              clientWs.send(JSON.stringify({ turnComplete: true }));
            }
          },
          onerror: (err: unknown) => {
            if (clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(
                JSON.stringify({
                  error: err instanceof Error ? err.message : "Live voice session error.",
                })
              );
            }
          },
          onclose: () => {
            if (!isClosing && clientWs.readyState === WebSocket.OPEN) {
              clientWs.close();
            }
          },
        },
      });

      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify({ ready: true, chapter: chapterObj.label }));
      }
    } catch (err) {
      const { message } = extractApiError(err);
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify({ error: message }));
        clientWs.close();
      }
      return;
    }

    clientWs.on("message", (rawData) => {
      if (!session || isClosing) return;
      try {
        const payload = JSON.parse(rawData.toString());
        if (payload.audio) {
          session.sendRealtimeInput({
            audio: { data: payload.audio, mimeType: "audio/pcm;rate=16000" },
          });
        } else if (payload.text) {
          session.sendRealtimeInput({ text: String(payload.text) });
        } else if (payload.contextChapter) {
          const chNum = Number(payload.contextChapter);
          const ch = MATHS_CHAPTERS[Math.max(0, Math.min(13, chNum - 1))];
          session.sendContextUpdate({
            systemInstruction: `You are an encouraging CBSE Class 10 Mathematics (Code 041) Live Voice Tutor. The student just switched to "${ch.label}". Help them revise formulas, NCERT theorems, and solve doubts aloud clearly.`,
          });
        }
      } catch {
        // Ignore malformed client frame
      }
    });

    clientWs.on("close", () => {
      isClosing = true;
      try {
        session?.close();
      } catch {
        // Already closed
      }
    });
  });

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

createApp();
