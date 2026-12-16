import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  CBSE_MOCK_SECTIONS,
  DifficultyTier,
  MOCK_PAPER_2027,
  MockQuestion,
  MockSection,
} from "../data/mockPaper2027";
import { MathMarkdown } from "./MathMarkdown";

export function MockExamView() {
  const [questions, setQuestions] = useState<MockQuestion[]>(MOCK_PAPER_2027);
  const [sectionFilter, setSectionFilter] = useState<MockSection | "ALL">("ALL");
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyTier | "ALL">("ALL");
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, "A" | "B" | "C" | "D">>({});
  const [numericAnswers, setNumericAnswers] = useState<Record<string, string>>({});
  const [selfMarks, setSelfMarks] = useState<Record<string, number>>({});
  const [showSolutions, setShowSolutions] = useState<Record<string, boolean>>({});
  const [submittedExam, setSubmittedExam] = useState(false);

  const [durationMinutes, setDurationMinutes] = useState<180 | 45>(180);
  const [secondsLeft, setSecondsLeft] = useState(180 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  const [generatingMarks, setGeneratingMarks] = useState<number | null>(null);
  const [genError, setGenError] = useState<string | null>(null);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const switchDuration = (mins: 180 | 45) => {
    setDurationMinutes(mins);
    setTimerRunning(false);
    setSecondsLeft(mins * 60);
  };

  const formatTimer = (totalSec: number) => {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(
      2,
      "0"
    )}`;
  };

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (sectionFilter !== "ALL" && q.section !== sectionFilter) return false;
      if (difficultyFilter !== "ALL" && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [questions, sectionFilter, difficultyFilter]);

  const checkNumericMatch = (q: MockQuestion, inputVal: string): boolean => {
    if (!q.expectedNumericAnswer || !inputVal.trim()) return false;
    const expected = parseFloat(q.expectedNumericAnswer);
    const actual = parseFloat(inputVal.trim());
    if (Number.isNaN(expected) || Number.isNaN(actual)) {
      return inputVal.trim().toLowerCase() === q.expectedNumericAnswer.trim().toLowerCase();
    }
    return Math.abs(expected - actual) <= 0.05;
  };

  const totalMaxMarks = questions.reduce((sum, q) => sum + q.marks, 0);

  const earnedMarks = useMemo(() => {
    return questions.reduce((sum, q) => {
      if (q.section === "A" && q.correctOption) {
        return sum + (mcqAnswers[q.id] === q.correctOption ? q.marks : 0);
      }
      if (q.isNumerical && q.expectedNumericAnswer) {
        if (checkNumericMatch(q, numericAnswers[q.id] || "")) {
          return sum + q.marks;
        }
        return sum + (selfMarks[q.id] ?? 0);
      }
      return sum + (selfMarks[q.id] ?? 0);
    }, 0);
  }, [questions, mcqAnswers, numericAnswers, selfMarks]);

  const handleSubmitExam = () => {
    setTimerRunning(false);
    setSubmittedExam(true);
    const openAll: Record<string, boolean> = {};
    for (const q of questions) {
      openAll[q.id] = true;
    }
    setShowSolutions(openAll);
  };

  const handleResetExam = () => {
    setTimerRunning(false);
    setSecondsLeft(durationMinutes * 60);
    setMcqAnswers({});
    setNumericAnswers({});
    setSelfMarks({});
    setShowSolutions({});
    setSubmittedExam(false);
  };

  const handleGenerateExtraQuestions = async (marks: 2 | 3 | 5) => {
    setGeneratingMarks(marks);
    setGenError(null);
    try {
      const res = await fetch("/api/mock/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ marks }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate mock questions.");

      const additions: MockQuestion[] = (data.questions || []).map(
        (
          item: {
            marks?: number;
            section?: MockSection;
            chapterNumber?: number;
            chapterName?: string;
            difficulty?: DifficultyTier;
            isNumerical?: boolean;
            expectedNumericAnswer?: string | null;
            question?: string;
            solutionSteps?: string[];
            markingBreakdown?: string;
          },
          idx: number
        ) => ({
          id: `gen-${marks}m-${Date.now()}-${idx}`,
          qNo: questions.length + idx + 1,
          section: (marks === 2 ? "B" : marks === 3 ? "C" : "D") as MockSection,
          marks,
          chapterNumber: Number(item.chapterNumber) || 6,
          chapterName: item.chapterName || "CBSE Maths 041",
          difficulty: item.difficulty || "Moderate",
          isNumerical: Boolean(item.isNumerical && item.expectedNumericAnswer),
          expectedNumericAnswer: item.expectedNumericAnswer || undefined,
          question: item.question || "",
          solutionSteps: Array.isArray(item.solutionSteps) ? item.solutionSteps : [],
          markingBreakdown: item.markingBreakdown || `${marks}M CBSE Step Marking`,
        })
      );

      setQuestions((prev) => [...prev, ...additions]);
      setSectionFilter(marks === 2 ? "B" : marks === 3 ? "C" : "D");
    } catch (err) {
      setGenError(err instanceof Error ? err.message : "Could not generate mock drill.");
    } finally {
      setGeneratingMarks(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Masthead + Live Timer */}
      <section className="studio-surface-elevated rounded-2xl border border-slate-200/80 dark:border-slate-700/70 p-7 flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            CBSE Board Pattern · Code 041 · Sections A–E (1M, 2M, 3M, 5M, 4M Case-Based)
          </div>
          <h2 className="text-3xl font-display font-semibold text-slate-900 dark:text-white text-balance">
            2027 Interactive CBSE Mock Examination
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Timed CBSE Mathematics paper featuring numerical input checking, 2-mark, 3-mark, and 5-mark drills, and complete step-by-step marking schemes across all difficulty tiers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200/80 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/80 px-4 py-3">
          <div className="flex items-center gap-2.5 pr-4 border-r border-slate-200 dark:border-slate-700">
            <Clock className="w-4 h-4 text-blue-700 dark:text-amber-300" />
            <div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Time Remaining</div>
              <div className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                {formatTimer(secondsLeft)}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTimerRunning((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-blue-700 dark:bg-sky-600 hover:bg-blue-800 dark:hover:bg-sky-500 text-white transition-colors whitespace-nowrap"
            >
              {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {timerRunning ? "Pause" : "Start"}
            </button>
            <button
              type="button"
              onClick={() => switchDuration(durationMinutes === 180 ? 45 : 180)}
              className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap"
            >
              {durationMinutes === 180 ? "3h Full" : "45m Drill"}
            </button>
            <button
              type="button"
              onClick={handleResetExam}
              title="Reset Mock Exam"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {genError && (
        <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50/90 dark:bg-red-950/40 px-4 py-3 text-xs text-red-700 dark:text-red-300">
          {genError}
        </div>
      )}

      {submittedExam && (
        <div className="studio-surface-elevated rounded-2xl border border-emerald-300/70 dark:border-emerald-700/60 p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              2027 CBSE Mock Evaluation Summary
            </div>
            <div className="text-3xl font-display font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
              {earnedMarks} / {totalMaxMarks} Marks Earned
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              Review the step-by-step CBSE marking breakdown on every question below and self-award step marks for proofs.
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetExam}
            className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50"
          >
            Retake Mock Paper
          </button>
        </div>
      )}

      {/* Unified Exam Paper Container */}
      <section className="studio-surface rounded-2xl border border-slate-200/80 dark:border-slate-700/70 overflow-hidden">
        {/* Controls Header */}
        <div className="p-5 bg-slate-50/60 dark:bg-slate-900/40 border-b border-slate-200/70 dark:border-slate-800/80 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/90">
              <button
                type="button"
                onClick={() => setSectionFilter("ALL")}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  sectionFilter === "ALL"
                    ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                All Sections
              </button>
              {CBSE_MOCK_SECTIONS.map((s) => (
                <button
                  key={s.section}
                  type="button"
                  onClick={() => setSectionFilter(s.section)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    sectionFilter === s.section
                      ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  Sec {s.section} ({s.marksPerQ}M)
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/90">
              {(["ALL", "Standard", "Moderate", "Competitive HOTS"] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setDifficultyFilter(tier)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    difficultyFilter === tier
                      ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {tier === "ALL" ? "All Difficulty" : tier}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/70 dark:border-slate-800/80">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Add AI Drill Set:
              </span>
              {([2, 3, 5] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  disabled={generatingMarks !== null}
                  onClick={() => handleGenerateExtraQuestions(m)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-blue-200 dark:border-sky-500/40 bg-blue-50/70 dark:bg-sky-950/40 text-blue-800 dark:text-sky-200 hover:bg-blue-100 dark:hover:bg-sky-900/50 transition-colors disabled:opacity-50 whitespace-nowrap"
                >
                  {generatingMarks === m ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  + {m}-Mark Questions
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSubmitExam}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-500 text-white transition-colors whitespace-nowrap"
            >
              Submit &amp; Reveal All Step Solutions
            </button>
          </div>
        </div>

        {/* Questions separated cleanly by hairlines */}
        <div className="divide-y divide-slate-200/75 dark:divide-slate-800/80">
          {filteredQuestions.map((q) => {
            const isSolutionOpen = Boolean(showSolutions[q.id]);
            const numVal = numericAnswers[q.id] || "";
            const numMatched = q.isNumerical && submittedExam && checkNumericMatch(q, numVal);

            return (
              <article key={q.id} className="p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-bold text-slate-900 dark:text-amber-300">
                      Q{q.qNo}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Section {q.section}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-semibold text-blue-700 dark:text-sky-300">
                      {q.marks} {q.marks === 1 ? "Mark" : "Marks"}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Ch. {q.chapterNumber} ({q.chapterName})
                    </span>
                  </div>
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {q.difficulty}
                  </span>
                </div>

                <MathMarkdown content={q.question} />

                {q.options && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt) => {
                      const picked = mcqAnswers[q.id] === opt.label;
                      const isRight = submittedExam && q.correctOption === opt.label;
                      const isWrong = submittedExam && picked && !isRight;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          disabled={submittedExam}
                          onClick={() =>
                            setMcqAnswers((prev) => ({ ...prev, [q.id]: opt.label }))
                          }
                          className={`text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-start gap-2.5 ${
                            isRight
                              ? "border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-100"
                              : isWrong
                              ? "border-red-400 bg-red-50/90 dark:bg-red-950/50 text-red-950 dark:text-red-100"
                              : picked
                              ? "border-blue-600 dark:border-sky-400 bg-blue-50/80 dark:bg-sky-950/50 text-blue-950 dark:text-sky-100"
                              : "border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200 hover:border-blue-400"
                          }`}
                        >
                          <span className="font-mono font-semibold text-xs mt-1">{opt.label})</span>
                          <MathMarkdown content={opt.text} />
                        </button>
                      );
                    })}
                  </div>
                )}

                {q.isNumerical && (
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Numerical Answer{q.unitHint ? ` (${q.unitHint})` : ""}:
                    </label>
                    <input
                      type="text"
                      value={numVal}
                      onChange={(e) =>
                        setNumericAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Enter value..."
                      className="w-40 px-3 py-1.5 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    {submittedExam && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          numMatched
                            ? "text-emerald-700 dark:text-emerald-300"
                            : "text-amber-700 dark:text-amber-300"
                        }`}
                      >
                        {numMatched ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" /> Exact Match ({q.expectedNumericAnswer})
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" /> Expected: {q.expectedNumericAnswer}
                          </>
                        )}
                      </span>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setShowSolutions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className="px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    {isSolutionOpen
                      ? "Hide Step-by-Step Solution"
                      : "Show Step-by-Step CBSE Solution"}
                  </button>

                  {q.section !== "A" && (
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="text-slate-500 dark:text-slate-400">Self-Award Marks:</span>
                      {Array.from({ length: q.marks + 1 }, (_, m) => m).map((mVal) => (
                        <button
                          key={mVal}
                          type="button"
                          onClick={() =>
                            setSelfMarks((prev) => ({ ...prev, [q.id]: mVal }))
                          }
                          className={`w-7 h-7 rounded-md font-mono text-xs font-semibold border transition-colors ${
                            (selfMarks[q.id] ?? (numMatched ? q.marks : -1)) === mVal
                              ? "bg-blue-700 dark:bg-sky-600 text-white border-blue-700 dark:border-sky-500"
                              : "bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                          }`}
                        >
                          {mVal}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {isSolutionOpen && (
                  <div className="pt-3 mt-2 border-t border-slate-200/70 dark:border-slate-800/80 space-y-2">
                    <div className="text-xs font-semibold text-blue-800 dark:text-sky-300">
                      CBSE Marking Scheme ({q.markingBreakdown})
                    </div>
                    <div className="space-y-2">
                      {q.solutionSteps.map((step, i) => (
                        <div key={i} className="text-sm">
                          <MathMarkdown content={step} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
