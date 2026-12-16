import { useEffect, useMemo, useRef, useState } from "react";
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  FileText,
  Filter,
  MessageSquare,
  Mic,
  Music,
  Pause,
  Play,
  RotateCcw,
  Search,
  Trash2,
  Volume2,
  X,
} from "lucide-react";
import { MATHS_CHAPTERS } from "../data/syllabus";
import {
  TextTutorRecord,
  TutorRecord,
  VoiceTutorRecord,
} from "../types/tutorRecord";
import {
  clearAllTutorRecords,
  deleteTutorRecord,
  downloadRecordAsMarkdown,
  downloadVoiceAudioFile,
  getAllTutorRecords,
  getAudioBlob,
} from "../utils/tutorRecordsDb";
import { MathMarkdown } from "./MathMarkdown";

interface TutorRecordsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchVoice?: (chapterNum: number) => void;
  onLaunchChat?: (chapterNum: number) => void;
}

export function TutorRecordsModal({
  isOpen,
  onClose,
  onLaunchVoice,
  onLaunchChat,
}: TutorRecordsModalProps) {
  const [records, setRecords] = useState<TutorRecord[]>([]);
  const [typeFilter, setTypeFilter] = useState<"all" | "voice" | "text">("all");
  const [chapterFilter, setChapterFilter] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [confirmClear, setConfirmClear] = useState(false);

  // Audio Player State for voice records
  const [playingRecordId, setPlayingRecordId] = useState<string | null>(null);
  const [audioUrlMap, setAudioUrlMap] = useState<Record<string, string>>({});
  const [audioCurrentTime, setAudioCurrentTime] = useState<number>(0);
  const [audioDuration, setAudioDuration] = useState<number>(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const loadRecords = () => {
    const list = getAllTutorRecords();
    setRecords(list);
  };

  useEffect(() => {
    if (isOpen) {
      loadRecords();
      setConfirmClear(false);
    } else {
      // Pause audio when modal is closed
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setPlayingRecordId(null);
    }
  }, [isOpen]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDelete = async (id: string) => {
    if (playingRecordId === id && audioRef.current) {
      audioRef.current.pause();
      setPlayingRecordId(null);
    }
    await deleteTutorRecord(id);
    loadRecords();
  };

  const handleClearAll = async () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setPlayingRecordId(null);
    }
    await clearAllTutorRecords();
    setConfirmClear(false);
    loadRecords();
  };

  const handlePlayVoice = async (rec: VoiceTutorRecord) => {
    if (!rec.audioKey) return;

    if (playingRecordId === rec.id && audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
        setPlayingRecordId(null);
      }
      return;
    }

    let url = audioUrlMap[rec.id];
    if (!url) {
      const blob = await getAudioBlob(rec.audioKey);
      if (!blob) return;
      url = URL.createObjectURL(blob);
      setAudioUrlMap((prev) => ({ ...prev, [rec.id]: url }));
    }

    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.onended = () => setPlayingRecordId(null);
      audioRef.current.ontimeupdate = () => {
        if (audioRef.current) {
          setAudioCurrentTime(audioRef.current.currentTime);
          setAudioDuration(audioRef.current.duration || 0);
        }
      };
    }

    audioRef.current.src = url;
    audioRef.current.play().then(() => {
      setPlayingRecordId(rec.id);
    }).catch((err) => {
      console.warn("Failed to play audio recording:", err);
    });
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
      setAudioCurrentTime(val);
    }
  };

  const filteredRecords = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return records.filter((r) => {
      if (typeFilter !== "all" && r.type !== typeFilter) return false;
      if (chapterFilter !== 0 && r.chapterNumber !== chapterFilter) return false;

      if (!q) return true;

      const titleMatch = r.chapterTitle.toLowerCase().includes(q);
      const chMatch = `ch ${r.chapterNumber}`.includes(q);

      if (r.type === "voice") {
        const transcriptMatch = r.transcripts.some((t) => t.text.toLowerCase().includes(q));
        const summaryMatch = r.topicSummary?.toLowerCase().includes(q);
        return titleMatch || chMatch || transcriptMatch || summaryMatch;
      } else {
        const msgMatch = r.messages.some((m) => m.content.toLowerCase().includes(q));
        const summaryMatch = r.topicSummary?.toLowerCase().includes(q);
        return titleMatch || chMatch || msgMatch || summaryMatch;
      }
    });
  }, [records, typeFilter, chapterFilter, searchQuery]);

  const voiceCount = useMemo(() => records.filter((r) => r.type === "voice").length, [records]);
  const textCount = useMemo(() => records.filter((r) => r.type === "text").length, [records]);

  const formatSeconds = (sec: number): string => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Tutor Session Records"
    >
      <div className="w-full max-w-4xl rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-semibold text-blue-700 dark:text-amber-300">
                CBSE 041 TUTOR LOGS
              </span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {records.length} {records.length === 1 ? "Record" : "Records"} Saved
              </span>
            </div>
            <h2 className="text-2xl font-display font-semibold text-slate-900 dark:text-white">
              Voice &amp; Text Tutor Session Records
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Listen to audio recordings of your live voice conversations, inspect spoken transcripts, review AI study coach Q&amp;A sessions, and export markdown revision sheets.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {records.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear All
              </button>
            )}

            {confirmClear && (
              <div className="flex items-center gap-1.5 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 px-2.5 py-1 rounded-lg">
                <span className="text-xs text-red-700 dark:text-red-300">Clear all records?</span>
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="px-2 py-0.5 text-xs font-bold bg-red-600 text-white rounded"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-2 py-0.5 text-xs text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filters and Search Strip */}
        <div className="px-6 py-3.5 bg-slate-50/70 dark:bg-slate-800/50 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setTypeFilter("all")}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                typeFilter === "all"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              All ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setTypeFilter("voice")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                typeFilter === "voice"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Mic className="w-3.5 h-3.5" />
              Voice ({voiceCount})
            </button>
            <button
              type="button"
              onClick={() => setTypeFilter("text")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                typeFilter === "text"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Text ({textCount})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 flex-1 max-w-md justify-end">
            <select
              value={chapterFilter}
              onChange={(e) => setChapterFilter(Number(e.target.value))}
              aria-label="Filter by Chapter"
              className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
            >
              <option value={0}>All Chapters</option>
              {MATHS_CHAPTERS.map((ch) => (
                <option key={ch.number} value={ch.number}>
                  Ch. {ch.number}: {ch.title}
                </option>
              ))}
            </select>

            <div className="relative min-w-[170px] flex-1">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dialogue, proofs..."
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>
        </div>

        {/* Content List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {filteredRecords.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mx-auto">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
                {records.length === 0
                  ? "No Tutor Records Saved Yet"
                  : "No Records Match Your Filter"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                {records.length === 0
                  ? "Any conversation you have with the Live Voice Tutor or the AI Study Coach is automatically recorded here with audio, transcripts, and step solutions."
                  : "Try clearing your search query or switching chapter/type filters."}
              </p>
              {records.length === 0 && (
                <div className="flex items-center justify-center gap-3 pt-2">
                  {onLaunchVoice && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onLaunchVoice(6);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 text-white"
                    >
                      <Mic className="w-3.5 h-3.5" />
                      Start Voice Session
                    </button>
                  )}
                  {onLaunchChat && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onLaunchChat(6);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Open Study Coach
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : (
            filteredRecords.map((record) => {
              const isVoice = record.type === "voice";
              const isOpenRecord = Boolean(expandedIds[record.id]);
              const dateStr = new Date(record.startedAt).toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short",
              });

              return (
                <div
                  key={record.id}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-white/70 dark:bg-slate-850/60 overflow-hidden shadow-xs space-y-0"
                >
                  {/* Card Header Strip */}
                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px] ${
                            isVoice
                              ? "bg-purple-100 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300"
                              : "bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300"
                          }`}
                        >
                          {isVoice ? <Mic className="w-3 h-3" /> : <MessageSquare className="w-3 h-3" />}
                          {isVoice ? "Live Voice Session" : "Text Study Coach"}
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          Ch. {record.chapterNumber} · {record.chapterTitle}
                        </span>
                        <span className="text-slate-300 dark:text-slate-700">·</span>
                        <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                          {dateStr}
                        </span>
                        {isVoice && (
                          <>
                            <span className="text-slate-300 dark:text-slate-700">·</span>
                            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 font-mono">
                              <Clock className="w-3 h-3" />
                              {formatSeconds(record.durationSeconds)}
                            </span>
                          </>
                        )}
                        {!isVoice && (
                          <>
                            <span className="text-slate-300 dark:text-slate-700">·</span>
                            <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                              {record.messages.length} messages
                            </span>
                          </>
                        )}
                      </div>

                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200 line-clamp-1">
                        {record.topicSummary ||
                          (isVoice
                            ? `Voice conversation on Chapter ${record.chapterNumber}`
                            : `Study chat on Chapter ${record.chapterNumber}`)}
                      </p>
                    </div>

                    {/* Actions Dock */}
                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      {isVoice && record.hasAudio && (
                        <button
                          type="button"
                          onClick={() => handlePlayVoice(record)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                            playingRecordId === record.id
                              ? "bg-amber-500 text-white"
                              : "bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 hover:bg-blue-100"
                          }`}
                        >
                          {playingRecordId === record.id ? (
                            <>
                              <Pause className="w-3.5 h-3.5" />
                              Pause Audio
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5" />
                              Play Audio
                            </>
                          )}
                        </button>
                      )}

                      {isVoice && record.hasAudio && (
                        <button
                          type="button"
                          onClick={() => downloadVoiceAudioFile(record)}
                          title="Download Audio File (.webm)"
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                          <Music className="w-3.5 h-3.5" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => downloadRecordAsMarkdown(record)}
                        title="Download Markdown Log (.md)"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">.md</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleExpand(record.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
                      >
                        {isOpenRecord ? (
                          <>
                            <ChevronUp className="w-3.5 h-3.5" />
                            Hide Log
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-3.5 h-3.5" />
                            View Log
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(record.id)}
                        title="Delete record"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Audio Player Bar (Active playback for this voice record) */}
                  {isVoice && record.hasAudio && playingRecordId === record.id && (
                    <div className="px-5 py-3 bg-blue-50/80 dark:bg-blue-950/40 border-t border-blue-200/60 dark:border-blue-900/40 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handlePlayVoice(record)}
                        className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center shrink-0 shadow-sm"
                        aria-label="Pause audio playback"
                      >
                        <Pause className="w-4 h-4" />
                      </button>

                      <div className="flex-1 flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold tabular-nums text-slate-700 dark:text-slate-300">
                          {formatSeconds(audioCurrentTime)}
                        </span>
                        <input
                          type="range"
                          min={0}
                          max={audioDuration || record.durationSeconds || 1}
                          step={0.1}
                          value={audioCurrentTime}
                          onChange={handleSeek}
                          aria-label="Seek audio"
                          className="flex-1 accent-blue-600 h-1.5 rounded-lg cursor-pointer"
                        />
                        <span className="font-mono text-xs text-slate-500 tabular-nums">
                          {formatSeconds(audioDuration || record.durationSeconds)}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Expanded Dialogue / Transcript Log */}
                  {isOpenRecord && (
                    <div className="p-5 border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 space-y-3">
                      {isVoice ? (
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            Full Spoken Voice Transcript
                          </h4>
                          {record.transcripts.length === 0 ? (
                            <p className="text-xs text-slate-500">
                              No spoken lines were captured during this call.
                            </p>
                          ) : (
                            <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                              {record.transcripts.map((t) => (
                                <div
                                  key={t.id}
                                  className={`rounded-lg px-3.5 py-2.5 text-xs ${
                                    t.speaker === "You"
                                      ? "bg-blue-50 dark:bg-blue-950/60 text-blue-950 dark:text-blue-100 ml-6"
                                      : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 mr-6 border border-slate-200/80 dark:border-slate-700"
                                  }`}
                                >
                                  <div className="flex items-center justify-between font-semibold mb-1 opacity-75">
                                    <span>{t.speaker}</span>
                                    <span className="font-mono text-[10px]">{t.timestamp}</span>
                                  </div>
                                  <div className="leading-relaxed">{t.text}</div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            Conversation History
                          </h4>
                          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                            {record.messages.map((m) => (
                              <div
                                key={m.id}
                                className={`rounded-xl px-4 py-3 text-xs ${
                                  m.role === "user"
                                    ? "bg-blue-700 text-white ml-8"
                                    : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 mr-8 border border-slate-200 dark:border-slate-700"
                                }`}
                              >
                                <div className="text-[10px] font-semibold opacity-75 mb-1">
                                  {m.role === "user" ? "Student" : "Board Examiner Study Coach"}
                                </div>
                                {m.role === "user" ? (
                                  <p className="leading-relaxed">{m.content}</p>
                                ) : (
                                  <MathMarkdown content={m.content} />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
