import { useMemo, useState } from "react";
import {
  BarChart3,
  CheckCircle2,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Filter,
  Loader2,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  AUDIT_CHAPTER_NAMES,
  AUDIT_COHORT_LABELS,
  AUDIT_PAPERS,
  AUDIT_ROWS,
  AUDIT_TO_NCERT_CHAPTER,
  AuditTrackCohort,
  OFFICIAL_UNIT_WEIGHTAGE,
  RECURRING_METHOD_FAMILIES,
  SPECIMEN_SECTIONS_2027,
  THINKING_SKILL_WEIGHTS,
  computeChapterAuditMatrix,
} from "../data/decadeAuditData";
import { MathMarkdown } from "./MathMarkdown";

type AnalyticsSubView = "overview" | "families" | "register" | "sources";

export function DecadeAuditAnalytics({
  onJumpToPredictedBank,
}: {
  onJumpToPredictedBank?: (chapterNumber: number) => void;
}) {
  const [subView, setSubView] = useState<AnalyticsSubView>("overview");
  const [track, setTrack] = useState<AuditTrackCohort>(1); // Default Standard (041)

  // Register filters
  const [searchQuery, setSearchQuery] = useState("");
  const [regTrack, setRegTrack] = useState<string>("");
  const [regChapter, setRegChapter] = useState<string>("");
  const [regYear, setRegYear] = useState<string>("");
  const [regMarks, setRegMarks] = useState<string>("");
  const [visibleLimit, setVisibleLimit] = useState<number>(40);

  // AI Grounded Audit Analysis state
  const [aiChapter, setAiChapter] = useState<string>("ALL");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiReport, setAiReport] = useState<string>("");
  const [aiError, setAiError] = useState<string | null>(null);

  const matrix = useMemo(() => computeChapterAuditMatrix(track), [track]);

  const activeSyllabusRows = useMemo(
    () => matrix.rows.filter((r) => r.chapterCode !== "OUT" && r.chapterCode !== "MIX"),
    [matrix]
  );

  const outRow = useMemo(
    () => matrix.rows.find((r) => r.chapterCode === "OUT"),
    [matrix]
  );

  const mixRow = useMemo(
    () => matrix.rows.find((r) => r.chapterCode === "MIX"),
    [matrix]
  );

  const topChapters = useMemo(
    () => [...activeSyllabusRows].sort((a, b) => b.meanOutOf80 - a.meanOutOf80).slice(0, 5),
    [activeSyllabusRows]
  );

  // Register filtering
  const filteredSlots = useMemo(() => {
    const terms = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return AUDIT_ROWS.filter((r) => {
      if (regTrack !== "" && String(r.cohort) !== regTrack) return false;
      if (regChapter && r.chapter !== regChapter) return false;
      if (regYear && r.year !== regYear) return false;
      if (regMarks && String(Math.round(r.marks)) !== regMarks) return false;
      if (terms.length > 0) {
        const haystack = [
          r.year,
          r.set,
          `q${r.question}`,
          r.topic,
          r.chapter,
          AUDIT_CHAPTER_NAMES[r.chapter] || "",
          AUDIT_COHORT_LABELS[r.cohort],
        ]
          .join(" ")
          .toLowerCase();
        if (!terms.every((t) => haystack.includes(t))) return false;
      }
      return true;
    });
  }, [searchQuery, regTrack, regChapter, regYear, regMarks]);

  const handleDownloadCsv = () => {
    const csvEsc = (s: unknown) => `"${String(s).replaceAll('"', '""')}"`;
    const headers = [
      "Year",
      "Track",
      "Paper Kind",
      "Paper Set",
      "Question",
      "Marks",
      "Chapter Code",
      "Chapter",
      "Audited Topic",
      "Source URL",
    ];
    const lines = [
      headers,
      ...filteredSlots.map((r) => [
        r.year,
        AUDIT_COHORT_LABELS[r.cohort],
        r.kind,
        r.set,
        r.question,
        r.marks,
        r.chapter,
        AUDIT_CHAPTER_NAMES[r.chapter] || r.chapter,
        r.topic,
        AUDIT_PAPERS[r.paper]?.url || "",
      ]),
    ]
      .map((row) => row.map(csvEsc).join(","))
      .join("\r\n");

    const blob = new Blob(["\ufeff", lines], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cbse-class10-maths-2017-2026-audit.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleRunAuditAnalysis = async () => {
    setAiLoading(true);
    setAiError(null);
    try {
      const selectedStats =
        aiChapter === "ALL"
          ? activeSyllabusRows
          : activeSyllabusRows.filter((r) => r.chapterCode === aiChapter);

      const recent2026Topics = AUDIT_ROWS.filter(
        (r) =>
          r.year === "2026" &&
          r.cohort === (track === 0 ? 1 : track) &&
          (aiChapter === "ALL" || r.chapter === aiChapter)
      ).map((r) => `Q${r.question} (${r.marks}M, ${r.chapter}): ${r.topic}`);

      const res = await fetch("/api/pyq/audit-analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          trackLabel: AUDIT_COHORT_LABELS[track],
          chapterScope:
            aiChapter === "ALL" ? "All 14 Chapters" : `${aiChapter} (${AUDIT_CHAPTER_NAMES[aiChapter]})`,
          statsSummary: selectedStats,
          recent2026Topics,
          recurringFamilies:
            aiChapter === "ALL"
              ? RECURRING_METHOD_FAMILIES
              : RECURRING_METHOD_FAMILIES.filter((f) => f.auditChapter === aiChapter),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Audit analysis failed.");
      setAiReport(data.analysis || "");
    } catch (err) {
      setAiError(err instanceof Error ? err.message : "Could not generate audit analysis.");
    } finally {
      setAiLoading(false);
    }
  };

  const inspectChapterSlots = (chapterCode: string) => {
    setRegChapter(chapterCode);
    setRegTrack(String(track));
    setVisibleLimit(50);
    setSubView("register");
  };

  const availableYears = [
    "2017",
    "2018",
    "2019",
    "2020",
    "2022-T1",
    "2022-T2",
    "2023",
    "2024",
    "2025",
    "2026",
  ];

  return (
    <div className="space-y-6">
      {/* Sub-navigation & Track Selector */}
      <section className="studio-surface rounded-2xl border border-slate-200/80 dark:border-slate-700/70 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/90">
            {(
              [
                { id: "overview", label: "Chapter Marks & Trends", icon: BarChart3 },
                { id: "families", label: "15 Recurring Families", icon: TrendingUp },
                { id: "register", label: "553-Slot Register & CSV", icon: FileSpreadsheet },
                { id: "sources", label: "Official Sources (16 Sets)", icon: CheckCircle2 },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSubView(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    subView === tab.id
                      ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {subView !== "register" && (
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-500 dark:text-slate-400 font-medium mr-1">Track:</span>
              {(
                [
                  { id: 1, label: "Standard (041)" },
                  { id: 2, label: "Basic (241)" },
                  { id: 0, label: "Common (2017–19)" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTrack(t.id)}
                  className={`px-3 py-1.5 rounded-lg border font-semibold transition-colors whitespace-nowrap ${
                    track === t.id
                      ? "border-blue-600 dark:border-amber-400 bg-blue-700 dark:bg-amber-400/20 text-white dark:text-amber-200"
                      : "border-slate-200 dark:border-slate-700 bg-white/75 dark:bg-slate-800/75 text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Concise Evidence Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          <div className="rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-white/70 dark:bg-slate-900/50 p-3.5">
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              AUDITED QUESTION SLOTS
            </div>
            <div className="text-2xl font-display font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
              553 Slots
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              16 official sets (2017–2026) · 2021 cancelled
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-white/70 dark:bg-slate-900/50 p-3.5">
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              HIGHEST {track === 2 ? "BASIC 241" : track === 0 ? "COMMON" : "STANDARD 041"} MEAN
            </div>
            <div className="text-lg font-display font-semibold text-blue-700 dark:text-amber-300 mt-1 truncate">
              {topChapters[0]?.chapterName} ({topChapters[0]?.meanOutOf80}M)
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 truncate">
              Next: {topChapters[1]?.chapterName} ({topChapters[1]?.meanOutOf80}M)
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-white/70 dark:bg-slate-900/50 p-3.5">
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              DELETED TOPICS (OUT)
            </div>
            <div className="text-lg font-display font-semibold text-emerald-700 dark:text-emerald-300 mt-1 tabular-nums">
              {track === 1
                ? "23M (2020) → 0M (2023–26)"
                : track === 2
                  ? "12M (2020) → 0M (2024–26)"
                  : "13–15M / paper"}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              Rationalization strictly enforced since 2023
            </div>
          </div>

          <div className="rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-white/70 dark:bg-slate-900/50 p-3.5">
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              THINKING SKILL SPLIT (80M)
            </div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white mt-1 tabular-nums">
              {track === 2 ? "60 Recall · 12 Apply · 8 HOTS" : "43 Recall · 19 Apply · 18 HOTS"}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              {track === 2 ? "Basic 241 CBSE 2026–27" : "Standard 041 CBSE 2026–27"}
            </div>
          </div>
        </div>
      </section>

      {/* AI Evidence-Grounded Examiner Analysis Box */}
      <section className="studio-surface rounded-2xl border border-slate-200/80 dark:border-slate-700/70 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
              AI Board Examiner Analysis (Grounded in Audited 553 Slots)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              Synthesizes real 2017–2026 chapter weights, marks-wise slots, and 2026 questions without guessing or fabricating stats.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={aiChapter}
              onChange={(e) => setAiChapter(e.target.value)}
              aria-label="Select chapter for audit analysis"
              className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
            >
              <option value="ALL">All 14 Chapters (Full Audit)</option>
              {Object.entries(AUDIT_CHAPTER_NAMES)
                .filter(([code]) => code !== "OUT" && code !== "MIX")
                .map(([code, name]) => (
                  <option key={code} value={code}>
                    {code}: {name}
                  </option>
                ))}
            </select>

            <button
              type="button"
              onClick={handleRunAuditAnalysis}
              disabled={aiLoading}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 dark:bg-sky-600 hover:bg-blue-800 dark:hover:bg-sky-500 text-white transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              {aiLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Auditing 2017–2026 Patterns...
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  Run Deep PYQ Audit
                </>
              )}
            </button>
          </div>
        </div>

        {aiError && (
          <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50/90 dark:bg-red-950/40 px-3 py-2 text-xs text-red-700 dark:text-red-300">
            {aiError}
          </div>
        )}

        {aiReport && (
          <div className="pt-4 border-t border-slate-200/75 dark:border-slate-800/80">
            <MathMarkdown content={aiReport} />
          </div>
        )}
      </section>

      {/* SUBVIEW 1: OVERVIEW (UNIT WEIGHTAGE + CHAPTER AUDIT MATRIX + MARKS-WISE SLOTS) */}
      {subView === "overview" && (
        <div className="space-y-6">
          {/* Official Blueprint & Thinking Skills */}
          <section className="studio-surface rounded-2xl border border-slate-200/80 dark:border-slate-700/70 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 space-y-3">
              <h3 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
                Official 80-Mark Unit Allocation (2026–27)
              </h3>
              <div className="space-y-2.5">
                {OFFICIAL_UNIT_WEIGHTAGE.map((u) => (
                  <div key={u.unit} className="grid grid-cols-12 items-center gap-3 text-xs">
                    <span className="col-span-5 font-medium text-slate-700 dark:text-slate-200 truncate">
                      {u.unit}
                    </span>
                    <div className="col-span-6 h-2.5 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-blue-700 dark:bg-amber-400"
                        style={{ width: `${(u.marks / 20) * 100}%` }}
                      />
                    </div>
                    <span className="col-span-1 text-right font-mono font-semibold text-slate-900 dark:text-white tabular-nums">
                      {u.marks}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <h3 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
                2026–27 Specimen Paper &amp; Skill Split
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-700/70">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Sec</th>
                      <th className="px-3 py-2 font-semibold">Slots</th>
                      <th className="px-3 py-2 font-semibold">Marks</th>
                      <th className="px-3 py-2 font-semibold">Format</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                    {SPECIMEN_SECTIONS_2027.map((s) => (
                      <tr key={s.section} className="bg-white/60 dark:bg-slate-900/40">
                        <td className="px-3 py-2 font-mono font-bold text-blue-700 dark:text-amber-300">
                          {s.section}
                        </td>
                        <td className="px-3 py-2 font-mono tabular-nums">{s.range}</td>
                        <td className="px-3 py-2 font-mono font-semibold tabular-nums">
                          {s.marks}
                        </td>
                        <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.format}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-700/70">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Thinking-Skill Group</th>
                      <th className="px-3 py-2 font-semibold">Std (041)</th>
                      <th className="px-3 py-2 font-semibold">Basic (241)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                    {THINKING_SKILL_WEIGHTS.map((row) => (
                      <tr key={row.group} className="bg-white/60 dark:bg-slate-900/40">
                        <td className="px-3 py-2 font-medium">{row.group}</td>
                        <td className="px-3 py-2 font-mono tabular-nums">{row.standard041} / 80</td>
                        <td className="px-3 py-2 font-mono tabular-nums">{row.basic241} / 80</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Chapter-by-Chapter Marks Matrix + Marks-Wise Distribution */}
          <section className="studio-surface-elevated rounded-2xl border border-slate-200/80 dark:border-slate-700/70 overflow-hidden">
            <div className="p-6 border-b border-slate-200/75 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-display font-semibold text-slate-900 dark:text-white">
                  {AUDIT_COHORT_LABELS[track]} — Chapter-Wise Marks &amp; Question-Slot Audit
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Raw marks per audited annual set ({matrix.years.join(", ")}), normalized 80-mark mean, observed min–max range, and exact slot counts across 1M–5M questions. Click any chapter to inspect its board questions.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left tabular-nums">
                <thead className="bg-slate-100/85 dark:bg-slate-800/85 text-slate-700 dark:text-slate-200">
                  <tr>
                    <th className="px-4 py-3 font-semibold sticky left-0 bg-slate-100/95 dark:bg-slate-800/95">
                      Chapter
                    </th>
                    {matrix.years.map((yr) => (
                      <th key={yr} className="px-3 py-3 font-mono font-semibold text-right">
                        {yr === "2017" ? "2017/90" : yr}
                      </th>
                    ))}
                    <th className="px-3 py-3 font-semibold text-right">Seen</th>
                    <th className="px-3 py-3 font-semibold text-right">Mean¹</th>
                    <th className="px-3 py-3 font-semibold text-right">Range¹</th>
                    <th className="px-4 py-3 font-semibold">Marks-Wise Slots (1M · 2M · 3M · 4M · 5M)</th>
                    <th className="px-3 py-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                  {activeSyllabusRows.map((row) => {
                    const ncertNum = AUDIT_TO_NCERT_CHAPTER[row.chapterCode];
                    return (
                      <tr
                        key={row.chapterCode}
                        className="hover:bg-blue-50/50 dark:hover:bg-slate-800/50 transition-colors"
                      >
                        <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white sticky left-0 bg-white/90 dark:bg-slate-900/90">
                          <span className="font-mono text-[11px] text-slate-400 mr-1.5">
                            {row.chapterCode}
                          </span>
                          {row.chapterName}
                        </td>
                        {matrix.years.map((yr) => (
                          <td
                            key={yr}
                            className={`px-3 py-2.5 text-right font-mono ${
                              row.yearlyRaw[yr] === 0
                                ? "text-slate-400 dark:text-slate-600"
                                : "text-slate-800 dark:text-slate-200"
                            }`}
                          >
                            {row.yearlyRaw[yr]}
                          </td>
                        ))}
                        <td className="px-3 py-2.5 text-right font-mono">
                          {row.yearsSeen}/{row.totalYears}
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono font-bold text-blue-700 dark:text-amber-300">
                          {row.meanOutOf80}
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono text-slate-600 dark:text-slate-300">
                          {row.minNormalized}–{row.maxNormalized}
                        </td>
                        <td className="px-4 py-2.5 font-mono text-[11px] text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {([1, 2, 3, 4, 5] as const).map((m) => (
                            <span
                              key={m}
                              className={`inline-block mr-2 ${
                                row.slotCountsByMarks[m] > 0
                                  ? "text-slate-900 dark:text-slate-100 font-semibold"
                                  : "text-slate-400 dark:text-slate-600"
                              }`}
                            >
                              {m}M:{row.slotCountsByMarks[m]}
                            </span>
                          ))}
                        </td>
                        <td className="px-3 py-2.5 text-right whitespace-nowrap space-x-2">
                          <button
                            type="button"
                            onClick={() => inspectChapterSlots(row.chapterCode)}
                            className="text-[11px] font-semibold text-blue-700 dark:text-sky-400 hover:underline"
                          >
                            Slots
                          </button>
                          {onJumpToPredictedBank && ncertNum && (
                            <button
                              type="button"
                              onClick={() => onJumpToPredictedBank(ncertNum)}
                              className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                            >
                              Solved PYQs
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}

                  {[outRow, mixRow].filter(Boolean).map((row) =>
                    row ? (
                      <tr
                        key={row.chapterCode}
                        className="bg-slate-50/70 dark:bg-slate-900/50 text-slate-600 dark:text-slate-400"
                      >
                        <td className="px-4 py-2.5 font-medium sticky left-0 bg-slate-50/95 dark:bg-slate-900/95">
                          <span className="font-mono text-[11px] mr-1.5">{row.chapterCode}</span>
                          {row.chapterName}
                        </td>
                        {matrix.years.map((yr) => (
                          <td key={yr} className="px-3 py-2.5 text-right font-mono">
                            {row.yearlyRaw[yr]}
                          </td>
                        ))}
                        <td className="px-3 py-2.5 text-right font-mono">
                          {row.yearsSeen}/{row.totalYears}
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono font-semibold">
                          {row.meanOutOf80}
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono">
                          {row.minNormalized}–{row.maxNormalized}
                        </td>
                        <td className="px-4 py-2.5 font-mono text-[11px] whitespace-nowrap">
                          {([1, 2, 3, 4, 5] as const).map((m) => (
                            <span key={m} className="inline-block mr-2">
                              {m}M:{row.slotCountsByMarks[m]}
                            </span>
                          ))}
                        </td>
                        <td className="px-3 py-2.5 text-right">
                          <button
                            type="button"
                            onClick={() => inspectChapterSlots(row.chapterCode)}
                            className="text-[11px] font-semibold text-blue-700 dark:text-sky-400 hover:underline"
                          >
                            Slots
                          </button>
                        </td>
                      </tr>
                    ) : null
                  )}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-3 text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-200/75 dark:border-slate-800/80">
              ¹ Each annual sitting is normalized onto an 80-mark scale (raw × 80 ÷ printed maximum). Note: First printed OR-branch is audited; an absent chapter in a sample set remains in the official CBSE syllabus.
            </div>
          </section>
        </div>
      )}

      {/* SUBVIEW 2: 15 RECURRING METHOD FAMILIES */}
      {subView === "families" && (
        <section className="studio-surface-elevated rounded-2xl border border-slate-200/80 dark:border-slate-700/70 overflow-hidden">
          <div className="p-6 border-b border-slate-200/75 dark:border-slate-800/80">
            <h3 className="text-xl font-display font-semibold text-slate-900 dark:text-white">
              15 Recurring Mathematical Method Families (2017–2026)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              Paraphrased method matches across Historical Common, Standard (041), and Basic (241) annual papers. A year counts once per track even if multiple slots used that method.
            </p>
          </div>
          <div className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
            {RECURRING_METHOD_FAMILIES.map((fam) => (
              <div
                key={fam.id}
                className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-white/40 dark:hover:bg-slate-800/30 transition-colors"
              >
                <div className="space-y-1 max-w-xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-blue-700 dark:text-amber-300">
                      {fam.auditChapter} · {AUDIT_CHAPTER_NAMES[fam.auditChapter]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">
                      Typical: {fam.typicalMarks}
                    </span>
                  </div>
                  <h4 className="text-base font-display font-semibold text-slate-900 dark:text-white">
                    {fam.family}
                  </h4>
                  <div className="text-xs text-slate-600 dark:text-slate-300 space-x-3">
                    <span>
                      <strong>Standard:</strong> {fam.standardYears.join(", ")}
                    </span>
                    <span>
                      <strong>Basic:</strong> {fam.basicYears.join(", ")}
                    </span>
                    <span>
                      <strong>Common:</strong> {fam.commonYears.join(", ")}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {fam.references.map((ref) => (
                    <button
                      key={ref}
                      type="button"
                      onClick={() => {
                        const isStd = ref.includes("Std");
                        const qMatch = ref.match(/Q(\d+)/);
                        const yMatch = ref.match(/(\d{4})/);
                        setRegTrack(isStd ? "1" : "2");
                        setRegYear(yMatch ? yMatch[1] : "");
                        setRegChapter(fam.auditChapter);
                        setSearchQuery(qMatch ? `q${qMatch[1]}` : "");
                        setSubView("register");
                      }}
                      className="px-2.5 py-1 text-[11px] font-mono font-semibold rounded-md border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:border-blue-500 dark:hover:border-sky-400"
                    >
                      {ref}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => inspectChapterSlots(fam.auditChapter)}
                    className="px-3 py-1 text-xs font-semibold text-blue-700 dark:text-sky-400 hover:underline"
                  >
                    View all {fam.auditChapter} slots →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SUBVIEW 3: FULL 553-SLOT SEARCHABLE REGISTER + CSV EXPORT */}
      {subView === "register" && (
        <section className="studio-surface-elevated rounded-2xl border border-slate-200/80 dark:border-slate-700/70 overflow-hidden">
          <div className="p-6 border-b border-slate-200/75 dark:border-slate-800/80 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-display font-semibold text-slate-900 dark:text-white">
                  553-Slot Audited Question Register (2017–2026)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Filter by track, chapter, sitting, marks, or topic keyword (e.g. &ldquo;tangent&rdquo;, &ldquo;BPT&rdquo;, &ldquo;q34&rdquo;) and export filtered rows to CSV.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-700 dark:bg-emerald-600 hover:bg-emerald-800 text-white transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Export Filtered CSV ({filteredSlots.length})
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setVisibleLimit(40);
                  }}
                  placeholder="Search topic, 2026, q34..."
                  className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                />
              </div>

              <select
                value={regTrack}
                onChange={(e) => {
                  setRegTrack(e.target.value);
                  setVisibleLimit(40);
                }}
                aria-label="Filter register by track"
                className="px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
              >
                <option value="">All Tracks (553)</option>
                <option value="1">Standard (041)</option>
                <option value="2">Basic (241)</option>
                <option value="0">Historical Common</option>
              </select>

              <select
                value={regChapter}
                onChange={(e) => {
                  setRegChapter(e.target.value);
                  setVisibleLimit(40);
                }}
                aria-label="Filter register by chapter"
                className="px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
              >
                <option value="">All Chapters</option>
                {Object.entries(AUDIT_CHAPTER_NAMES).map(([code, name]) => (
                  <option key={code} value={code}>
                    {code}: {name}
                  </option>
                ))}
              </select>

              <select
                value={regYear}
                onChange={(e) => {
                  setRegYear(e.target.value);
                  setVisibleLimit(40);
                }}
                aria-label="Filter register by sitting"
                className="px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
              >
                <option value="">All Sittings</option>
                {availableYears.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>

              <select
                value={regMarks}
                onChange={(e) => {
                  setRegMarks(e.target.value);
                  setVisibleLimit(40);
                }}
                aria-label="Filter register by marks"
                className="px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
              >
                <option value="">All Marks (1M–5M)</option>
                <option value="1">1 Mark</option>
                <option value="2">2 Marks</option>
                <option value="3">3 Marks</option>
                <option value="4">4 Marks</option>
                <option value="5">5 Marks</option>
              </select>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5" />
                Showing {Math.min(visibleLimit, filteredSlots.length)} of {filteredSlots.length}{" "}
                matching slots
              </span>
              {(searchQuery || regTrack || regChapter || regYear || regMarks) && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setRegTrack("");
                    setRegChapter("");
                    setRegYear("");
                    setRegMarks("");
                  }}
                  className="text-blue-700 dark:text-sky-400 font-semibold hover:underline"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left tabular-nums">
              <thead className="bg-slate-100/85 dark:bg-slate-800/85 text-slate-700 dark:text-slate-200">
                <tr>
                  <th className="px-4 py-3 font-semibold">Sitting / Set</th>
                  <th className="px-3 py-3 font-semibold">Track</th>
                  <th className="px-3 py-3 font-semibold">Q#</th>
                  <th className="px-3 py-3 font-semibold">Marks</th>
                  <th className="px-3 py-3 font-semibold">Chapter</th>
                  <th className="px-4 py-3 font-semibold">Audited Topic Summary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                {filteredSlots.slice(0, visibleLimit).map((r, idx) => (
                  <tr
                    key={`${r.paper}-${r.question}-${idx}`}
                    className="hover:bg-blue-50/40 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-4 py-2.5 font-mono whitespace-nowrap font-semibold text-slate-900 dark:text-white">
                      {r.year} · {r.set}
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      {AUDIT_COHORT_LABELS[r.cohort]}
                    </td>
                    <td className="px-3 py-2.5 font-mono">Q{r.question}</td>
                    <td className="px-3 py-2.5 font-mono font-semibold text-blue-700 dark:text-amber-300">
                      {r.marks}M
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <span className="font-mono text-[11px] text-slate-500 mr-1">
                        {r.chapter}
                      </span>
                      {AUDIT_CHAPTER_NAMES[r.chapter]}
                    </td>
                    <td className="px-4 py-2.5 text-slate-700 dark:text-slate-200">{r.topic}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredSlots.length > visibleLimit && (
            <div className="p-4 text-center border-t border-slate-200/75 dark:border-slate-800/80">
              <button
                type="button"
                onClick={() => setVisibleLimit((v) => v + 50)}
                className="px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Show 50 More ({filteredSlots.length - visibleLimit} remaining)
              </button>
            </div>
          )}
        </section>
      )}

      {/* SUBVIEW 4: OFFICIAL SOURCE ARCHIVE VERIFICATION TABLE */}
      {subView === "sources" && (
        <section className="studio-surface-elevated rounded-2xl border border-slate-200/80 dark:border-slate-700/70 overflow-hidden">
          <div className="p-6 border-b border-slate-200/75 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-display font-semibold text-slate-900 dark:text-white">
                Verified Official Paper Register (16 Audited Sets · 2017–2026)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Every statistic in this audit traces back to a concrete printed CBSE paper set. 2021 regular Class X exams were cancelled; 2022 Term I/II sets are catalogued separately from annual ranges.
              </p>
            </div>
            <a
              href="/assets/aistudio/CBSE-Class-10-Mathematics-Decade-Audit__1__202c289c.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-blue-700 dark:text-sky-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap"
            >
              Open Full Source Audit HTML
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left tabular-nums">
              <thead className="bg-slate-100/85 dark:bg-slate-800/85 text-slate-700 dark:text-slate-200">
                <tr>
                  <th className="px-4 py-3 font-semibold">Sitting</th>
                  <th className="px-3 py-3 font-semibold">Track</th>
                  <th className="px-3 py-3 font-semibold">Set Code</th>
                  <th className="px-3 py-3 font-semibold">Format</th>
                  <th className="px-3 py-3 font-semibold">Audited Size</th>
                  <th className="px-4 py-3 font-semibold">Official Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/80">
                {Object.values(AUDIT_PAPERS)
                  .sort((a, b) => a.year.localeCompare(b.year) || a.cohort - b.cohort)
                  .map((p) => (
                    <tr key={p.key} className="hover:bg-blue-50/40 dark:hover:bg-slate-800/40">
                      <td className="px-4 py-2.5 font-mono font-bold">{p.year}</td>
                      <td className="px-3 py-2.5">{AUDIT_COHORT_LABELS[p.cohort]}</td>
                      <td className="px-3 py-2.5 font-mono">{p.set}</td>
                      <td className="px-3 py-2.5 capitalize">{p.kind}</td>
                      <td className="px-3 py-2.5 font-mono">
                        {p.n} rows / {p.max} marks{p.offered ? ` (${p.offered} offered)` : ""}
                      </td>
                      <td className="px-4 py-2.5">
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-blue-700 dark:text-sky-400 font-medium hover:underline"
                        >
                          {p.origin}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
