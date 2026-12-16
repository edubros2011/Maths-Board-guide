import { useMemo, useState } from "react";
import { BarChart3, BookOpenCheck, ChevronDown, ChevronUp, Loader2, Sparkles } from "lucide-react";
import {
  BOARD_YEARS_SUMMARY,
  PYQ_ARCHIVE,
  PyqItem,
} from "../data/pyqArchive";
import { MATHS_CHAPTERS } from "../data/syllabus";
import { MathMarkdown } from "./MathMarkdown";
import { DecadeAuditAnalytics } from "./DecadeAuditAnalytics";

type PyqMode = "audit" | "solved";

export function PyqBankView() {
  const [pyqMode, setPyqMode] = useState<PyqMode>("audit");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [yearFilter, setYearFilter] = useState<number | "All">("All");
  const [chapterFilter, setChapterFilter] = useState<number>(0);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [customPredicted, setCustomPredicted] = useState<PyqItem[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);

  const allItems = useMemo(
    () => [...customPredicted, ...PYQ_ARCHIVE],
    [customPredicted]
  );

  const filtered = useMemo(() => {
    return allItems.filter((item) => {
      if (categoryFilter !== "All" && item.category !== categoryFilter) return false;
      if (yearFilter !== "All" && item.year !== yearFilter) return false;
      if (chapterFilter !== 0 && item.chapterNumber !== chapterFilter) return false;
      return true;
    });
  }, [allItems, categoryFilter, yearFilter, chapterFilter]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAnalyzeAndPredict = async () => {
    setAnalyzing(true);
    setAnalyzeError(null);
    try {
      const res = await fetch("/api/predict/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chapterNumber: chapterFilter,
          focusType: "2M, 3M, 5M & Indirect Competitive Questions",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Prediction analysis failed.");

      const newItems: PyqItem[] = (data.questions || []).map(
        (
          q: {
            chapterNumber?: number;
            chapterName?: string;
            marks?: number;
            ncertSource?: string;
            question?: string;
            solution?: string;
          },
          idx: number
        ) => ({
          id: `pred-ai-${Date.now()}-${idx}`,
          year: 2027,
          chapterNumber: Number(q.chapterNumber) || chapterFilter || 6,
          chapterName: q.chapterName || "High-Yield Chapter",
          marks: ([1, 2, 3, 4, 5].includes(Number(q.marks)) ? Number(q.marks) : 3) as
            | 1
            | 2
            | 3
            | 4
            | 5,
          frequencyCount: 8,
          category: "Predicted 2027",
          ncertSource: q.ncertSource || "2017–2026 Audit Pattern Analysis",
          question: q.question || "",
          solution: q.solution || "",
        })
      );

      setCustomPredicted((prev) => [...newItems, ...prev]);
      setCategoryFilter("Predicted 2027");
      setYearFilter("All");
      setPyqMode("solved");
    } catch (err) {
      setAnalyzeError(err instanceof Error ? err.message : "Could not expand predicted bank.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Editorial Masthead */}
      <section className="studio-surface-elevated rounded-2xl border border-slate-200/80 dark:border-slate-700/70 p-7 flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            CBSE Class 10 Mathematics (041 &amp; 241) · 553 Audited Slots (2017–2026) · NCERT Mapped
          </div>
          <h2 className="text-3xl font-display font-semibold text-slate-900 dark:text-white text-balance">
            10-Year Board-Paper Audit, PYQ Analysis &amp; 2027 Forecast
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Built directly on the 2017–2026 Decade Audit covering 16 official CBSE papers across Standard (041), Basic (241), and Historical Common tracks—complete with marks-wise distributions, 15 recurring method families, and solved board questions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/75 dark:bg-slate-800/90">
            <button
              type="button"
              onClick={() => setPyqMode("audit")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                pyqMode === "audit"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              Decade Audit (553 Slots)
            </button>
            <button
              type="button"
              onClick={() => setPyqMode("solved")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                pyqMode === "solved"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <BookOpenCheck className="w-3.5 h-3.5" />
              Solved PYQs &amp; 2027 Forecast
            </button>
          </div>

          <button
            type="button"
            onClick={handleAnalyzeAndPredict}
            disabled={analyzing}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg bg-blue-700 dark:bg-sky-600 hover:bg-blue-800 dark:hover:bg-sky-500 text-white transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {analyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Analyzing 10-Year Trends...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Analyze &amp; Expand Predicted Bank
              </>
            )}
          </button>
        </div>
      </section>

      {analyzeError && (
        <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50/90 dark:bg-red-950/40 px-4 py-3 text-xs text-red-700 dark:text-red-300">
          {analyzeError}
        </div>
      )}

      {pyqMode === "audit" ? (
        <DecadeAuditAnalytics
          onJumpToPredictedBank={(chapterNum) => {
            setChapterFilter(chapterNum);
            setCategoryFilter("All");
            setYearFilter("All");
            setPyqMode("solved");
          }}
        />
      ) : (
        <>

      {/* Unified Archive Console: Year Timeline + Filters + Clean Divided List */}
      <section className="studio-surface rounded-2xl border border-slate-200/80 dark:border-slate-700/70 overflow-hidden">
        {/* Year Selector Ribbon */}
        <div className="p-6 border-b border-slate-200/70 dark:border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Select Board Examination Year (2017–2026)
            </h3>
            {yearFilter !== "All" && (
              <button
                type="button"
                onClick={() => setYearFilter("All")}
                className="text-xs font-medium text-blue-700 dark:text-sky-400 hover:underline"
              >
                Clear Year Filter
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
            {BOARD_YEARS_SUMMARY.map((yr) => {
              const active = yearFilter === yr.year;
              return (
                <button
                  key={yr.year}
                  type="button"
                  onClick={() => {
                    setYearFilter(active ? "All" : yr.year);
                    setCategoryFilter("All");
                  }}
                  title={yr.keyHighlight}
                  className={`px-3 py-2.5 rounded-lg border text-left transition-colors tabular-nums ${
                    active
                      ? "border-blue-600 dark:border-amber-400 bg-blue-700 dark:bg-amber-400/20 text-white dark:text-amber-200"
                      : "border-slate-200/80 dark:border-slate-700/80 bg-white/60 dark:bg-slate-800/50 text-slate-800 dark:text-slate-200 hover:border-blue-400 dark:hover:border-sky-500"
                  }`}
                >
                  <div className="font-mono text-sm font-bold">{yr.year}</div>
                  <div
                    className={`text-[11px] truncate ${
                      active
                        ? "text-blue-100 dark:text-amber-300/90"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {yr.year === 2026 ? "2026 Board" : "CBSE 041"}
                  </div>
                </button>
              );
            })}
          </div>
          {yearFilter !== "All" && (
            <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
              {BOARD_YEARS_SUMMARY.find((y) => y.year === yearFilter)?.examTitle} —{" "}
              {BOARD_YEARS_SUMMARY.find((y) => y.year === yearFilter)?.keyHighlight}
            </p>
          )}
        </div>

        {/* Category & Chapter Filter Bar */}
        <div className="px-6 py-4 bg-slate-50/60 dark:bg-slate-900/40 border-b border-slate-200/70 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/90">
            {(
              [
                "All",
                "Most Repeated",
                "Board PYQ",
                "Indirect / Competitive",
                "Predicted 2027",
              ] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  categoryFilter === cat
                    ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            value={chapterFilter}
            onChange={(e) => setChapterFilter(Number(e.target.value))}
            aria-label="Filter by NCERT Chapter"
            className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value={0}>All 14 NCERT Chapters</option>
            {MATHS_CHAPTERS.map((ch) => (
              <option key={ch.number} value={ch.number}>
                Ch. {ch.number}: {ch.title}
              </option>
            ))}
          </select>
        </div>

        {/* Hairline-Separated Editorial Question Rows (No Nested Cards) */}
        <div className="divide-y divide-slate-200/75 dark:divide-slate-800/80">
          {filtered.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              No questions match this exact filter combination. Try switching back to All Years or All Chapters.
            </div>
          ) : (
            filtered.map((item) => {
              const isOpen = Boolean(expandedIds[item.id]);
              return (
                <article key={item.id} className="p-6 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-slate-900 dark:text-amber-300">
                        {item.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>CBSE {item.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        Ch. {item.chapterNumber} ({item.chapterName})
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-semibold text-blue-700 dark:text-sky-300">
                        {item.marks} Marks
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>{item.ncertSource}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">Freq: {item.frequencyCount}/10 yrs</span>
                    </div>
                  </div>

                  <MathMarkdown content={item.question} />

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                    >
                      {isOpen ? (
                        <>
                          <ChevronUp className="w-3.5 h-3.5" />
                          Hide CBSE Marking Solution
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3.5 h-3.5" />
                          View Step-by-Step Solution
                        </>
                      )}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="pt-3 mt-2 border-t border-slate-200/70 dark:border-slate-800/80">
                      <MathMarkdown content={item.solution} />
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </section>
        </>
      )}
    </div>
  );
}
