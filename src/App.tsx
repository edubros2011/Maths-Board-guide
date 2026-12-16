import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Download,
  FileText,
  FlaskConical,
  Headphones,
  History,
  ListChecks,
  Loader2,
  MessageSquare,
  Mic,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";
import { CBSE_UNITS, MATHS_CHAPTERS } from "./data/syllabus";
import { parseChapterMarkdown } from "./utils/parseChapterMarkdown";
import { MathMarkdown } from "./components/MathMarkdown";
import { ChapterVisualizer } from "./components/ChapterVisualizer";
import { ChapterAudioStudio } from "./components/ChapterAudioStudio";
import { McqEvaluatorPanel } from "./components/McqEvaluatorPanel";
import { PyqBankView } from "./components/PyqBankView";
import { MockExamView } from "./components/MockExamView";
import { VoiceTutorModal } from "./components/VoiceTutorModal";
import { ChatbotDrawer } from "./components/ChatbotDrawer";
import { TutorRecordsModal } from "./components/TutorRecordsModal";

type ActiveTab = "chapters" | "pyq" | "mock" | "audio";
type ChapterSectionTab = "all" | "notes" | "lab" | "audio" | "mcq";
type WallpaperStyle = "pro" | "sacred";
type BgPalette = "aurora" | "sandstone" | "cobalt" | "amethyst";

const BG_PALETTES: Array<{
  id: BgPalette;
  label: string;
  swatch: string;
}> = [
  { id: "aurora", label: "Electric Prism", swatch: "linear-gradient(135deg, #2dd4bf, #38bdf8, #f472b6)" },
  { id: "sandstone", label: "Sunset Coral", swatch: "linear-gradient(135deg, #fbbf24, #f43f5e, #c084fc)" },
  { id: "cobalt", label: "Cyan & Cobalt", swatch: "linear-gradient(135deg, #22d3ee, #3b82f6, #6366f1)" },
  { id: "amethyst", label: "Orchid Neon", swatch: "linear-gradient(135deg, #a855f7, #ec4899, #38bdf8)" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("chapters");
  const [chapterSubTab, setChapterSubTab] = useState<ChapterSectionTab>("all");
  const [selectedChapter, setSelectedChapter] = useState<number>(6);
  const [wallpaperStyle, setWallpaperStyle] = useState<WallpaperStyle>(() => {
    if (typeof window === "undefined") return "pro";
    return localStorage.getItem("maths_wallpaper") === "sacred" ? "sacred" : "pro";
  });
  const [bgPalette, setBgPalette] = useState<BgPalette>(() => {
    if (typeof window === "undefined") return "aurora";
    const saved = localStorage.getItem("maths_bg_palette");
    if (saved === "sandstone" || saved === "cobalt" || saved === "amethyst") return saved;
    return "aurora";
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("maths_theme") === "dark";
  });

  const [chapterMarkdowns, setChapterMarkdowns] = useState<Record<number, string>>(() => {
    const initial: Record<number, string> = {};
    for (const ch of MATHS_CHAPTERS) {
      initial[ch.number] = ch.starterMarkdown;
    }
    return initial;
  });

  const [savedFiles, setSavedFiles] = useState<
    Record<number, { filename: string; updatedAt: string }>
  >({});
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [focusTopic, setFocusTopic] = useState("");
  const [justGenerated, setJustGenerated] = useState(false);
  const [recentMcqSummary, setRecentMcqSummary] = useState("");

  const [voiceOpen, setVoiceOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [recordsOpen, setRecordsOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("maths_wallpaper", wallpaperStyle);
  }, [wallpaperStyle]);

  useEffect(() => {
    localStorage.setItem("maths_bg_palette", bgPalette);
  }, [bgPalette]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("maths_theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("maths_theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    fetch("/api/chapters/saved")
      .then((r) => r.json())
      .then((data) => {
        if (data?.saved) {
          setSavedFiles(data.saved);
        }
      })
      .catch(() => {});
  }, []);

  const handleSelectChapter = async (chapterNum: number) => {
    setSelectedChapter(chapterNum);
    setGenError(null);
    setJustGenerated(false);
    if (savedFiles[chapterNum]) {
      try {
        const res = await fetch(`/api/chapters/saved/${chapterNum}`);
        if (res.ok) {
          const data = await res.json();
          if (data?.content) {
            setChapterMarkdowns((prev) => ({ ...prev, [chapterNum]: data.content }));
          }
        }
      } catch {
        // Fallback cleanly to starter content
      }
    }
  };

  const activeChapterObj =
    MATHS_CHAPTERS.find((c) => c.number === selectedChapter) || MATHS_CHAPTERS[0];
  const currentMarkdown = chapterMarkdowns[selectedChapter] || activeChapterObj.starterMarkdown;
  const parsed = useMemo(() => parseChapterMarkdown(currentMarkdown), [currentMarkdown]);

  const handleGenerateChapter = async () => {
    setGenerating(true);
    setGenError(null);
    setJustGenerated(false);

    let streamedText = "";

    try {
      const res = await fetch("/api/chapters/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chapterNumber: selectedChapter,
          focusMode: focusTopic,
        }),
      });

      if (!res.ok || !res.body) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || "Failed to generate chapter notes.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const chunks = buffer.split("\n\n");
        buffer = chunks.pop() ?? "";

        for (const chunk of chunks) {
          const trimmed = chunk.trim();
          if (!trimmed.startsWith("data:")) continue;
          const payload = JSON.parse(trimmed.slice(5).trim());
          if (payload.error) throw new Error(payload.error);
          if (payload.text) {
            streamedText += payload.text;
            setChapterMarkdowns((prev) => ({
              ...prev,
              [selectedChapter]: streamedText,
            }));
          }
          if (payload.done && payload.filename) {
            setSavedFiles((prev) => ({
              ...prev,
              [selectedChapter]: {
                filename: payload.filename,
                updatedAt: new Date().toISOString(),
              },
            }));
          }
        }
      }

      setJustGenerated(true);
      setChapterSubTab((prev) => (prev === "lab" || prev === "audio" ? "all" : prev));
      window.setTimeout(() => {
        document.getElementById("mcq-drill-section")?.scrollIntoView({ behavior: "smooth" });
      }, 250);
    } catch (err) {
      setGenError(err instanceof Error ? err.message : "Generation interrupted.");
    } finally {
      setGenerating(false);
    }
  };

  const handleDownloadMarkdown = () => {
    const blob = new Blob([currentMarkdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = activeChapterObj.filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const chatContextSummary = `View: ${activeTab}; Active Chapter: Ch. ${activeChapterObj.number} - ${activeChapterObj.title} (Unit ${activeChapterObj.unitRoman}); ${
    recentMcqSummary ? `Recent 5-MCQ Drill: ${recentMcqSummary}` : ""
  }`;

  const paletteClass = `bg-palette-${bgPalette}`;
  const wallpaperLayerClass =
    wallpaperStyle === "pro" ? "wallpaper-layer-pro" : "wallpaper-layer-sacred";

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-slate-100 transition-colors">
      {/* Fixed Coloured Mathematical Backdrop Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className={`absolute inset-0 ${paletteClass} transition-all duration-500`} />
        <div className={`absolute inset-0 ${wallpaperLayerClass} transition-opacity duration-500`} />
      </div>

      <div className="relative z-10">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200/75 dark:border-slate-800/80 studio-surface">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-3.5 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActiveTab("chapters")}
            className="text-xl font-display font-semibold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            Maths Master 041
          </button>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
            {(
              [
                { id: "chapters", label: "Chapters" },
                { id: "pyq", label: "PYQ Bank" },
                { id: "mock", label: "2027 Mock" },
                { id: "audio", label: "Audio Studio" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  activeTab === item.id
                    ? "border-blue-700 dark:border-amber-400 text-slate-900 dark:text-white font-semibold"
                    : "border-transparent hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setRecordsOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
              title="View Voice & Text Tutor Records"
            >
              <History className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
              <span className="hidden sm:inline">Records</span>
            </button>
            <button
              type="button"
              onClick={() => setVoiceOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-700 dark:bg-sky-600 hover:bg-blue-800 dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Mic className="w-3.5 h-3.5" />
              Voice Tutor
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Strip */}
      <div className="md:hidden border-b border-slate-200 dark:border-slate-800 studio-surface px-4 py-2 flex items-center justify-around gap-2">
        {(
          [
            { id: "chapters", label: "Chapters" },
            { id: "pyq", label: "PYQs" },
            { id: "mock", label: "2027 Mock" },
            { id: "audio", label: "Audio" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveTab(item.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
              activeTab === item.id
                ? "bg-blue-700 dark:bg-sky-600 text-white"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Lightweight Utility Strip (keeps wallpaper visible while exposing Theme Toggle, Wallpaper Switch & AI Coach) */}
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 pt-5">
        <div className="studio-surface rounded-xl border border-slate-200/80 dark:border-slate-700/70 px-5 py-2.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
            <span className="font-semibold text-slate-900 dark:text-white">
              CBSE Class 10 Mathematics (041)
            </span>
            <span aria-hidden="true">·</span>
            <span>Rationalized NCERT 2026–27</span>
            <span aria-hidden="true">·</span>
            <span className="text-blue-700 dark:text-amber-300 font-medium">
              Active: Ch. {activeChapterObj.number} — {activeChapterObj.title}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80"
              role="group"
              aria-label="Background colour theme"
            >
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mr-0.5">
                Backdrop:
              </span>
              {BG_PALETTES.map((p) => {
                const selected = bgPalette === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setBgPalette(p.id)}
                    title={p.label}
                    aria-label={`Background colour ${p.label}`}
                    aria-pressed={selected}
                    style={{ backgroundImage: p.swatch }}
                    className={`w-4 h-4 rounded-full transition-transform ${
                      selected
                        ? "ring-2 ring-offset-1 ring-slate-900 dark:ring-white scale-110"
                        : "opacity-75 hover:opacity-100 hover:scale-105"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                setWallpaperStyle((w) => (w === "pro" ? "sacred" : "pro"))
              }
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
            >
              Wallpaper: {wallpaperStyle === "pro" ? "Theorem Drafting" : "Golden Geometry"}
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  Light Paper
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-blue-700" />
                  Dark Blueprint
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-blue-200 dark:border-sky-500/40 bg-blue-50/80 dark:bg-sky-950/50 text-blue-800 dark:text-sky-200 hover:bg-blue-100 dark:hover:bg-sky-900/60 transition-colors whitespace-nowrap shrink-0"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              AI Study Coach
            </button>

            <button
              type="button"
              onClick={() => setRecordsOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-purple-200 dark:border-purple-800/60 bg-purple-50/80 dark:bg-purple-950/50 text-purple-800 dark:text-purple-200 hover:bg-purple-100 dark:hover:bg-purple-900/60 transition-colors whitespace-nowrap shrink-0"
            >
              <History className="w-3.5 h-3.5" />
              Tutor Records
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Stage */}
      <main className="max-w-[1320px] mx-auto px-6 sm:px-10 py-6 pb-16">
        {activeTab === "chapters" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Editorial Chapter Index Rail */}
            <aside className="lg:col-span-4 xl:col-span-3 studio-surface rounded-2xl border border-slate-200/80 dark:border-slate-700/70 overflow-hidden lg:sticky lg:top-20">
              <div className="px-5 py-4 border-b border-slate-200/75 dark:border-slate-800/80">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  NCERT Syllabus Index
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  14 chapters · 80 theory marks
                </p>
              </div>

              <div className="divide-y divide-slate-200/60 dark:divide-slate-800/70 max-h-[66vh] overflow-y-auto">
                {MATHS_CHAPTERS.map((ch) => {
                  const isActive = ch.number === selectedChapter;
                  const isSaved = Boolean(savedFiles[ch.number]);
                  return (
                    <button
                      key={ch.number}
                      type="button"
                      onClick={() => handleSelectChapter(ch.number)}
                      className={`w-full text-left px-5 py-3 transition-colors flex items-baseline gap-3 ${
                        isActive
                          ? "bg-blue-700 dark:bg-sky-600/25 text-white dark:text-white"
                          : "hover:bg-white/60 dark:hover:bg-slate-800/50 text-slate-800 dark:text-slate-200"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                          isActive
                            ? "text-blue-100 dark:text-amber-300"
                            : "text-slate-400 dark:text-slate-500"
                        }`}
                      >
                        {String(ch.number).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold truncate">{ch.title}</div>
                        <div
                          className={`text-[11px] mt-0.5 tabular-nums ${
                            isActive
                              ? "text-blue-100 dark:text-sky-200"
                              : "text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          Unit {ch.unitRoman} · {ch.unitMarks}M{isSaved ? " · Saved .md" : ""}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Broadsheet Chapter Monograph */}
            <div className="lg:col-span-8 xl:col-span-9 space-y-7">
              {/* Editorial Masthead Split */}
              <section className="studio-surface-elevated rounded-2xl border border-slate-200/80 dark:border-slate-700/70 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch shadow-sm">
                <div className="md:col-span-7 p-7 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        Unit {activeChapterObj.unitRoman} ({activeChapterObj.unitName}) ·{" "}
                        {activeChapterObj.unitMarks} Marks · {activeChapterObj.ncertExercises}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-4xl sm:text-5xl font-bold text-blue-700/25 dark:text-amber-300/30 tabular-nums select-none">
                        {String(activeChapterObj.number).padStart(2, "0")}
                      </span>
                      <h1 className="text-3xl sm:text-4xl font-display font-semibold text-slate-900 dark:text-white leading-tight text-balance">
                        {activeChapterObj.title}
                      </h1>
                    </div>

                    <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                      {activeChapterObj.coreFocus}
                    </p>
                  </div>

                  {/* Action Dock */}
                  <div className="space-y-2.5 pt-2 border-t border-slate-200/70 dark:border-slate-800/80">
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={focusTopic}
                        onChange={(e) => setFocusTopic(e.target.value)}
                        placeholder="Optional AI focus (e.g. BPT proof, Case Study)..."
                        className="flex-1 min-w-[200px] px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                      />
                      <button
                        type="button"
                        onClick={handleGenerateChapter}
                        disabled={generating}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 dark:bg-sky-600 hover:bg-blue-800 dark:hover:bg-sky-500 text-white transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
                      >
                        {generating ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            Streaming &amp; Saving...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5" />
                            Generate AI Notes &amp; 5 MCQs
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadMarkdown}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" />
                        {activeChapterObj.filename}
                      </button>
                    </div>

                    {savedFiles[selectedChapter] && (
                      <div className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-300">
                        <FileText className="w-3.5 h-3.5" />
                        <span>
                          Saved on server as{" "}
                          <code className="font-mono">{savedFiles[selectedChapter].filename}</code>
                        </span>
                      </div>
                    )}
                    {genError && (
                      <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50/90 dark:bg-red-950/40 px-3 py-2 text-xs text-red-700 dark:text-red-300">
                        {genError}
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-5 relative min-h-[220px] bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <img
                    src="/src/assets/images/hero_math_studio_1796919339808.jpg"
                    alt="Precision drafting compass and geometric prism on coordinate grid"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex items-end p-5">
                    <div className="space-y-0.5 text-white">
                      <div className="text-[11px] font-mono text-amber-300">
                        CBSE 2027 EDITION
                      </div>
                      <div className="text-xs font-medium text-white/95">
                        One-Page NCERT Sheet · Live Lab · Spoken Recall
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* CBSE 80-Mark Unit Weightage Strip */}
              <section className="studio-surface rounded-xl border border-slate-200/80 dark:border-slate-700/70 px-5 py-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  80-Mark Unit Blueprint:
                </span>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs tabular-nums">
                  {CBSE_UNITS.map((u) => {
                    const isCurrentUnit = u.roman === activeChapterObj.unitRoman;
                    const firstChapterOfUnit =
                      MATHS_CHAPTERS.find((c) => c.unitRoman === u.roman)?.number || 1;
                    return (
                      <button
                        key={u.roman}
                        type="button"
                        onClick={() => handleSelectChapter(firstChapterOfUnit)}
                        className={`transition-colors whitespace-nowrap ${
                          isCurrentUnit
                            ? "font-semibold text-blue-700 dark:text-amber-300 underline underline-offset-4"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        {u.roman}. {u.name} ({u.marks}M)
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Chapter Workspace Focus Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl studio-surface border border-slate-200/80 dark:border-slate-700/70">
                  {(
                    [
                      { id: "all", label: "Full One-Page Sheet", icon: BookOpen },
                      { id: "notes", label: "Notes & Vault", icon: FileText },
                      { id: "lab", label: "Interactive Lab", icon: FlaskConical },
                      { id: "audio", label: "Audio Recall", icon: Headphones },
                      { id: "mcq", label: "5-MCQ Drill", icon: ListChecks },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setChapterSubTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                          chapterSubTab === tab.id
                            ? "bg-slate-900 dark:bg-sky-600 text-white shadow-sm"
                            : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Audio Studio */}
              {(chapterSubTab === "all" || chapterSubTab === "audio") && (
                <ChapterAudioStudio
                  chapterNumber={selectedChapter}
                  chapterTitle={activeChapterObj.title}
                  notesMarkdown={currentMarkdown}
                />
              )}

              {/* Unified Broadsheet One-Page Notes + Formula Vault (No Nested Cards) */}
              {(chapterSubTab === "all" || chapterSubTab === "notes") && (
                <section className="studio-surface-elevated rounded-2xl border border-slate-200/80 dark:border-slate-700/70 overflow-hidden grid grid-cols-1 xl:grid-cols-12">
                  <div className="xl:col-span-7 p-7 space-y-5 xl:border-r border-slate-200/75 dark:border-slate-800/80">
                    <div className="flex items-center justify-between border-b border-slate-200/75 dark:border-slate-800/80 pb-3">
                      <h2 className="text-xl font-display font-semibold text-slate-900 dark:text-white">
                        One-Page NCERT Master Notes
                      </h2>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        Ch. {activeChapterObj.number}
                      </span>
                    </div>

                    {parsed.bigPicture && (
                      <div className="pb-4 border-b border-slate-200/70 dark:border-slate-800/70">
                        <div className="text-xs font-semibold text-blue-700 dark:text-amber-300 mb-2">
                          60-Second Big Picture
                        </div>
                        <MathMarkdown content={parsed.bigPicture} />
                      </div>
                    )}

                    {parsed.highYieldNotes ? (
                      <MathMarkdown content={parsed.highYieldNotes} />
                    ) : (
                      <MathMarkdown content={currentMarkdown} />
                    )}
                  </div>

                  <div className="xl:col-span-5 p-7 bg-slate-50/55 dark:bg-slate-900/45 space-y-7">
                    {parsed.formulaVault && (
                      <div className="space-y-3">
                        <h2 className="text-xl font-display font-semibold text-slate-900 dark:text-white border-b border-slate-200/75 dark:border-slate-800/80 pb-3">
                          Formula Vault &amp; Board Traps
                        </h2>
                        <MathMarkdown content={parsed.formulaVault} />
                      </div>
                    )}

                    {parsed.easyRecap && (
                      <div className="pt-5 border-t border-slate-200/75 dark:border-slate-800/80 space-y-3">
                        <h3 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
                          30-Second Easy Recap
                        </h3>
                        <MathMarkdown content={parsed.easyRecap} />
                      </div>
                    )}
                  </div>
                </section>
              )}

              {/* Interactive Mathematical Sandbox */}
              {(chapterSubTab === "all" || chapterSubTab === "lab") && (
                <section className="studio-surface rounded-2xl border border-slate-200/80 dark:border-slate-700/70 p-7">
                  <ChapterVisualizer chapterNumber={selectedChapter} />
                </section>
              )}

              {/* 5-MCQ Drill & Mistake Evaluator */}
              {(chapterSubTab === "all" || chapterSubTab === "mcq") && (
                <McqEvaluatorPanel
                  chapterNumber={selectedChapter}
                  mcqs={parsed.mcqs}
                  answers={parsed.answers}
                  justGeneratedPrompt={justGenerated}
                  onScoreChange={(summary) => setRecentMcqSummary(summary)}
                />
              )}
            </div>
          </div>
        )}

        {activeTab === "pyq" && <PyqBankView />}

        {activeTab === "mock" && <MockExamView />}

        {activeTab === "audio" && (
          <div className="space-y-7">
            <section className="studio-surface-elevated rounded-2xl border border-slate-200/80 dark:border-slate-700/70 p-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Audio Recall Library · All 14 NCERT Chapters
                </div>
                <h2 className="text-3xl font-display font-semibold text-slate-900 dark:text-white mt-0.5">
                  Listen &amp; Recall Audio Studio
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                  Select any chapter below to synthesize spoken NCERT revision audio with read-along transcript and soothing background study music.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-amber-300">
                <Headphones className="w-4 h-4" />
                <span>Loaded: Ch. {activeChapterObj.number}</span>
              </div>
            </section>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {MATHS_CHAPTERS.map((ch) => (
                <button
                  key={ch.number}
                  type="button"
                  onClick={() => handleSelectChapter(ch.number)}
                  className={`p-3.5 rounded-xl border text-left transition-colors ${
                    ch.number === selectedChapter
                      ? "border-blue-600 dark:border-amber-400 bg-blue-700 dark:bg-amber-400/20 text-white dark:text-amber-100"
                      : "studio-surface border-slate-200/80 dark:border-slate-700/70 text-slate-800 dark:text-slate-200 hover:border-blue-400 dark:hover:border-sky-500"
                  }`}
                >
                  <div className="font-mono text-xs font-bold tabular-nums">
                    Ch. {String(ch.number).padStart(2, "0")}
                  </div>
                  <div className="text-xs font-semibold mt-0.5 truncate">{ch.title}</div>
                </button>
              ))}
            </div>

            <ChapterAudioStudio
              chapterNumber={selectedChapter}
              chapterTitle={activeChapterObj.title}
              notesMarkdown={currentMarkdown}
            />
          </div>
        )}
      </main>

      <VoiceTutorModal
        isOpen={voiceOpen}
        onClose={() => setVoiceOpen(false)}
        chapterNumber={selectedChapter}
        chapterTitle={activeChapterObj.title}
        onOpenRecords={() => setRecordsOpen(true)}
      />

      <ChatbotDrawer
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        contextSummary={chatContextSummary}
        chapterNumber={selectedChapter}
        chapterTitle={activeChapterObj.title}
        onOpenRecords={() => setRecordsOpen(true)}
      />

      <TutorRecordsModal
        isOpen={recordsOpen}
        onClose={() => setRecordsOpen(false)}
        onLaunchVoice={(chNum) => {
          handleSelectChapter(chNum);
          setVoiceOpen(true);
        }}
        onLaunchChat={(chNum) => {
          handleSelectChapter(chNum);
          setChatOpen(true);
        }}
      />
      </div>
    </div>
  );
}
