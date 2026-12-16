export interface ParsedMcqOption {
  label: "A" | "B" | "C" | "D";
  text: string;
}

export interface ParsedMcqQuestion {
  number: number;
  prompt: string;
  options: ParsedMcqOption[];
}

export interface ParsedAnswerItem {
  number: number;
  correctOption: "A" | "B" | "C" | "D" | null;
  explanation: string;
}

export interface ParsedChapterContent {
  titleLine: string;
  bigPicture: string;
  highYieldNotes: string;
  formulaVault: string;
  easyRecap: string;
  mcqRaw: string;
  mcqs: ParsedMcqQuestion[];
  answerKeyRaw: string;
  answers: ParsedAnswerItem[];
}

export function normalizeLatexDelimiters(markdown: string): string {
  return markdown
    .replace(/\\\[([\s\S]*?)\\\]/g, (_match, expr: string) => `$$\n${expr.trim()}\n$$`)
    .replace(/\\\(([\s\S]*?)\\\)/g, (_match, expr: string) => `$${expr.trim()}$`);
}

function extractSection(text: string, headingRegex: RegExp, nextHeadingRegex: RegExp): string {
  const startMatch = text.match(headingRegex);
  if (!startMatch || startMatch.index === undefined) return "";
  const afterStart = text.slice(startMatch.index + startMatch[0].length);
  const nextMatch = afterStart.match(nextHeadingRegex);
  const slice = nextMatch && nextMatch.index !== undefined
    ? afterStart.slice(0, nextMatch.index)
    : afterStart;
  return slice.replace(/^---\s*$/gm, "").trim();
}

function parseMcqQuestions(mcqBlock: string): ParsedMcqQuestion[] {
  if (!mcqBlock.trim()) return [];

  const chunks = mcqBlock
    .split(/(?=^(?:\*\*Q\d+\.?\*\*|Q\d+\.|(?:\*\*)?\d+\.(?:\*\*)?)\s+)/m)
    .map((s) => s.trim())
    .filter(Boolean);

  const parsed: ParsedMcqQuestion[] = [];

  for (const chunk of chunks) {
    const qMatch = chunk.match(/^(?:\*\*)?Q?(\d+)\.?(?:\*\*)?\.?\s*([\s\S]*)/);
    if (!qMatch) continue;
    const number = Number(qMatch[1]);
    if (number < 1 || number > 10) continue;

    const body = qMatch[2].trim();
    const lines = body.split("\n");
    const promptLines: string[] = [];
    const options: ParsedMcqOption[] = [];

    for (const rawLine of lines) {
      const line = rawLine.trim();
      const optMatch = line.match(/^(?:\*\*)?([A-D])(?:\*\*)?[).:\-]\s+([\s\S]+)/);
      if (optMatch) {
        options.push({
          label: optMatch[1] as "A" | "B" | "C" | "D",
          text: optMatch[2].trim(),
        });
      } else if (options.length === 0) {
        promptLines.push(rawLine);
      } else {
        options[options.length - 1].text += ` ${line}`;
      }
    }

    if (options.length >= 2) {
      parsed.push({
        number,
        prompt: promptLines.join("\n").trim(),
        options,
      });
    }
  }

  return parsed;
}

function parseAnswerKey(answerBlock: string): ParsedAnswerItem[] {
  if (!answerBlock.trim()) return [];

  const chunks = answerBlock
    .split(/(?=^(?:\*\*Q\d+\.?\*\*|Q\d+\.|(?:\*\*)?\d+\.(?:\*\*)?)\s+)/m)
    .map((s) => s.trim())
    .filter(Boolean);

  const items: ParsedAnswerItem[] = [];

  for (const chunk of chunks) {
    const qMatch = chunk.match(/^(?:\*\*)?Q?(\d+)\.?(?:\*\*)?\.?\s*([\s\S]*)/);
    if (!qMatch) continue;
    const number = Number(qMatch[1]);
    const rest = qMatch[2].trim();
    const ansMatch = rest.match(
      /(?:Correct\s+Answer|Answer|Ans)\s*:?\s*\(?([A-D])\)?(?:\*\*)?(?:\s*[—–\-:]\s*([\s\S]*))?/i
    );
    const fallbackLetter = rest.match(/^\(?([A-D])\)?(?:\s*[—–\-:.]\s*([\s\S]*))?/);

    const correctOption = (ansMatch?.[1] || fallbackLetter?.[1] || null) as
      | "A"
      | "B"
      | "C"
      | "D"
      | null;
    const explanation = (ansMatch?.[2] || fallbackLetter?.[2] || rest)
      .replace(/^\*+|\*+$/g, "")
      .trim();

    items.push({
      number,
      correctOption,
      explanation,
    });
  }

  return items;
}

export function parseChapterMarkdown(rawMarkdown: string): ParsedChapterContent {
  const normalized = normalizeLatexDelimiters(rawMarkdown);
  const titleMatch = normalized.match(/^##\s+(.+)$/m);
  const titleLine = titleMatch ? titleMatch[1].trim() : "";

  const anyH3 = /^###\s+/m;
  const bigPicture = extractSection(
    normalized,
    /^###\s+[^\n]*60-Second Big Picture[^\n]*$/m,
    anyH3
  );
  const highYieldNotes = extractSection(
    normalized,
    /^###\s+[^\n]*One-Page High-Yield Notes[^\n]*$/m,
    anyH3
  );
  const formulaVault = extractSection(
    normalized,
    /^###\s+[^\n]*Formula Vault[^\n]*$/m,
    anyH3
  );
  const easyRecap = extractSection(
    normalized,
    /^###\s+[^\n]*30-Second Easy Recap[^\n]*$/m,
    anyH3
  );
  const mcqRaw = extractSection(
    normalized,
    /^###\s+[^\n]*5-MCQ Board Drill[^\n]*$/m,
    anyH3
  );
  const answerKeyRaw = extractSection(
    normalized,
    /^###\s+[^\n]*Answer Key[^\n]*$/m,
    /^##\s+/m
  );

  return {
    titleLine,
    bigPicture,
    highYieldNotes,
    formulaVault,
    easyRecap,
    mcqRaw,
    mcqs: parseMcqQuestions(mcqRaw),
    answerKeyRaw,
    answers: parseAnswerKey(answerKeyRaw),
  };
}
