import { useEffect, useState } from "react";
import { CheckCircle2, HelpCircle, Loader2, RotateCcw, XCircle } from "lucide-react";
import { ParsedAnswerItem, ParsedMcqQuestion } from "../utils/parseChapterMarkdown";
import { MathMarkdown } from "./MathMarkdown";

interface McqEvaluatorPanelProps {
  chapterNumber: number;
  mcqs: ParsedMcqQuestion[];
  answers: ParsedAnswerItem[];
  justGeneratedPrompt?: boolean;
  onScoreChange?: (summary: string) => void;
}

export function McqEvaluatorPanel({
  chapterNumber,
  mcqs,
  answers,
  justGeneratedPrompt = false,
  onScoreChange,
}: McqEvaluatorPanelProps) {
  const [selected, setSelected] = useState<Record<number, "A" | "B" | "C" | "D">>({});
  const [quickInput, setQuickInput] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [aiDiagnosis, setAiDiagnosis] = useState<string>("");
  const [diagnosing, setDiagnosing] = useState(false);
  const [diagError, setDiagError] = useState<string | null>(null);

  useEffect(() => {
    setSelected({});
    setQuickInput("");
    setSubmitted(false);
    setAiDiagnosis("");
    setDiagError(null);
  }, [chapterNumber, mcqs.length]);

  const answerMap = new Map<number, ParsedAnswerItem>();
  for (const a of answers) {
    answerMap.set(a.number, a);
  }

  const handleQuickApply = () => {
    const letters = quickInput
      .toUpperCase()
      .replace(/[^A-D]/g, "")
      .split("")
      .slice(0, 5) as ("A" | "B" | "C" | "D")[];
    if (letters.length === 0) return;
    const next: Record<number, "A" | "B" | "C" | "D"> = { ...selected };
    letters.forEach((letter, idx) => {
      const q = mcqs[idx];
      if (q) next[q.number] = letter;
    });
    setSelected(next);
  };

  const handleEvaluate = () => {
    setSubmitted(true);
    let score = 0;
    const wrongList: number[] = [];
    for (const q of mcqs) {
      const key = answerMap.get(q.number);
      if (key?.correctOption && selected[q.number] === key.correctOption) {
        score++;
      } else {
        wrongList.push(q.number);
      }
    }
    onScoreChange?.(
      `Scored ${score}/${mcqs.length}. Wrong/Skipped questions: ${
        wrongList.length > 0 ? wrongList.map((n) => `Q${n}`).join(", ") : "None"
      }`
    );
  };

  const handleReset = () => {
    setSelected({});
    setQuickInput("");
    setSubmitted(false);
    setAiDiagnosis("");
    setDiagError(null);
  };

  const handleDeepDiagnosis = async () => {
    setDiagnosing(true);
    setDiagError(null);
    try {
      const res = await fetch("/api/chapters/evaluate-mcqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chapterNumber,
          questions: mcqs,
          userAnswers: selected,
          answerKey: answers,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate diagnosis.");
      setAiDiagnosis(data.feedback || "");
    } catch (err) {
      setDiagError(err instanceof Error ? err.message : "Could not analyze mistakes.");
    } finally {
      setDiagnosing(false);
    }
  };

  const correctCount = mcqs.reduce((acc, q) => {
    const key = answerMap.get(q.number);
    return acc + (key?.correctOption && selected[q.number] === key.correctOption ? 1 : 0);
  }, 0);

  const incorrectQuestions = mcqs.filter((q) => {
    const key = answerMap.get(q.number);
    return !key?.correctOption || selected[q.number] !== key.correctOption;
  });

  if (mcqs.length === 0) {
    return null;
  }

  return (
    <section
      id="mcq-drill-section"
      className="studio-surface-elevated rounded-2xl border border-slate-200/80 dark:border-slate-700/70 p-7 space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200/75 dark:border-slate-800/80 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>5-MCQ Board Drill</span>
            <span aria-hidden="true">·</span>
            <span>Interactive Evaluation &amp; Mistake Explanations</span>
          </div>
          <h3 className="text-2xl font-display font-semibold text-slate-900 dark:text-slate-50">
            Attempt All 5 MCQs &amp; Evaluate Your Score
          </h3>
          {justGeneratedPrompt && !submitted && (
            <p className="text-xs font-medium text-blue-700 dark:text-amber-300">
              Chapter generated! Enter your 5 MCQ answers below (click options or type e.g. B, B, B, A, D) and click Evaluate Score.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={quickInput}
              onChange={(e) => setQuickInput(e.target.value)}
              placeholder="Quick entry: e.g. B B A C D"
              disabled={submitted}
              className="w-44 px-3 py-1.5 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:opacity-60"
            />
            <button
              type="button"
              onClick={handleQuickApply}
              disabled={submitted || !quickInput.trim()}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 whitespace-nowrap"
            >
              Fill Answers
            </button>
          </div>
          {submitted && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retry Drill
            </button>
          )}
        </div>
      </div>

      {/* Score Banner when evaluated */}
      {submitted && (
        <div
          className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-4 ${
            correctCount >= 4
              ? "border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/90 dark:bg-emerald-950/40"
              : "border-amber-200 dark:border-amber-800/70 bg-amber-50/90 dark:bg-amber-950/40"
          }`}
        >
          <div className="space-y-0.5">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              MCQ Evaluation Result
            </div>
            <div className="text-2xl font-display font-bold text-slate-900 dark:text-white tabular-nums">
              {correctCount} / {mcqs.length} Correct ({Math.round((correctCount / mcqs.length) * 100)}%)
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {incorrectQuestions.length === 0
                ? "Full 5/5 score! All NCERT concepts for this chapter are sharp."
                : `${incorrectQuestions.length} question(s) need review — detailed explanations are shown below.`}
            </p>
          </div>

          {incorrectQuestions.length > 0 && (
            <button
              type="button"
              onClick={handleDeepDiagnosis}
              disabled={diagnosing}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 text-white transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {diagnosing ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Analyzing Mistakes...
                </>
              ) : (
                <>
                  <HelpCircle className="w-3.5 h-3.5" />
                  Get AI Examiner Mistake Diagnosis
                </>
              )}
            </button>
          )}
        </div>
      )}

      {diagError && (
        <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-4 py-2.5 text-xs text-red-700 dark:text-red-300">
          {diagError}
        </div>
      )}

      {aiDiagnosis && (
        <div className="rounded-xl border border-blue-200 dark:border-blue-800/70 bg-blue-50/70 dark:bg-blue-950/35 p-4 space-y-2">
          <div className="text-xs font-semibold text-blue-900 dark:text-blue-200">
            Examiner Personalized Mistake Diagnosis
          </div>
          <MathMarkdown content={aiDiagnosis} />
        </div>
      )}

      {/* Question Cards */}
      <div className="space-y-4">
        {mcqs.map((q) => {
          const userPick = selected[q.number];
          const key = answerMap.get(q.number);
          const isCorrect = Boolean(submitted && key?.correctOption && userPick === key.correctOption);
          const isWrong = Boolean(submitted && (!key?.correctOption || userPick !== key.correctOption));

          return (
            <div
              key={q.number}
              className={`rounded-xl border p-4 space-y-3 transition-colors ${
                isWrong
                  ? "border-red-200 dark:border-red-800/70 bg-red-50/40 dark:bg-red-950/20"
                  : isCorrect
                  ? "border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/40 dark:bg-emerald-950/20"
                  : "border-slate-200 dark:border-slate-700/80 bg-slate-50/60 dark:bg-slate-800/50"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-300 mb-1">
                    Question {q.number}
                  </div>
                  <MathMarkdown content={q.prompt} />
                </div>
                {submitted && (
                  <div className="shrink-0">
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="w-4 h-4" />
                        Correct
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 dark:text-red-300">
                        <XCircle className="w-4 h-4" />
                        {userPick ? `Picked ${userPick} · Ans ${key?.correctOption ?? "?"}` : `Skipped · Ans ${key?.correctOption ?? "?"}`}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt) => {
                  const chosen = userPick === opt.label;
                  const isRightOpt = submitted && key?.correctOption === opt.label;
                  const isWrongPick = submitted && chosen && !isRightOpt;

                  return (
                    <button
                      key={opt.label}
                      type="button"
                      disabled={submitted}
                      onClick={() =>
                        setSelected((prev) => ({
                          ...prev,
                          [q.number]: opt.label,
                        }))
                      }
                      className={`text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-start gap-2.5 ${
                        isRightOpt
                          ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100"
                          : isWrongPick
                          ? "border-red-400 bg-red-50 dark:bg-red-950/60 text-red-950 dark:text-red-100"
                          : chosen
                          ? "border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-950 dark:text-blue-100"
                          : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/70 text-slate-800 dark:text-slate-200 hover:border-blue-400 dark:hover:border-blue-500"
                      }`}
                    >
                      <span className="font-mono font-semibold text-xs mt-1 shrink-0">
                        {opt.label})
                      </span>
                      <div className="flex-1 min-w-0">
                        <MathMarkdown content={opt.text} />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Detailed step-by-step explanation shown automatically after evaluation (highlighted for incorrect answers) */}
              {submitted && key && (
                <div
                  className={`rounded-lg border p-3.5 text-sm space-y-1 ${
                    isWrong
                      ? "border-red-200 dark:border-red-800/60 bg-white dark:bg-slate-900/90"
                      : "border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/60"
                  }`}
                >
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {isWrong ? "Detailed Correction & Step-by-Step Solution" : "Solution Verification"} · Correct Option: {key.correctOption}
                  </div>
                  <MathMarkdown content={key.explanation} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Selected {Object.keys(selected).length} of {mcqs.length} answers
          </span>
          <button
            type="button"
            onClick={handleEvaluate}
            className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 text-white transition-colors whitespace-nowrap"
          >
            Submit &amp; Evaluate 5-MCQ Score
          </button>
        </div>
      )}
    </section>
  );
}
