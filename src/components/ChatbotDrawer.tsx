import { useEffect, useRef, useState } from "react";
import {
  Download,
  History,
  Loader2,
  MessageSquare,
  RotateCcw,
  Save,
  Send,
  X,
} from "lucide-react";
import { MathMarkdown } from "./MathMarkdown";
import { TextTutorMessage } from "../types/tutorRecord";
import { downloadRecordAsMarkdown, saveOrUpdateTextTutorRecord } from "../utils/tutorRecordsDb";

interface ChatbotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  contextSummary: string;
  chapterNumber: number;
  chapterTitle: string;
  onOpenRecords?: () => void;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}

export function ChatbotDrawer({
  isOpen,
  onClose,
  contextSummary,
  chapterNumber,
  chapterTitle,
  onOpenRecords,
}: ChatbotDrawerProps) {
  const [sessionId] = useState(() => `chat-${Date.now()}`);
  const [recordId] = useState(() => `text-rec-${Date.now()}`);
  const [startedAt] = useState(() => new Date().toISOString());
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Hello! I'm your CBSE Class 10 Maths (041) study coach. I remember our full conversation and know you're currently on **Chapter ${chapterNumber}: ${chapterTitle}**. Ask me any step-marking doubt, NCERT proof, or study schedule question! All conversations are recorded in your Tutor Records.`,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  // Auto-record text messages whenever a completed reply arrives
  const syncToRecords = async (currentMsgs: ChatMessage[]) => {
    const userCount = currentMsgs.filter((m) => m.role === "user").length;
    if (userCount === 0) return;

    const formatted: TextTutorMessage[] = currentMsgs.map((m) => ({
      id: m.id,
      role: m.role,
      content: m.content,
      timestamp: m.timestamp || new Date().toISOString(),
    }));

    try {
      await saveOrUpdateTextTutorRecord({
        recordId,
        chapterNumber,
        chapterTitle,
        startedAt,
        messages: formatted,
      });
    } catch (err) {
      console.warn("Could not auto-save text tutor session:", err);
    }
  };

  const sendMessage = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || streaming) return;

    setError(null);
    const nowIso = new Date().toISOString();
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: nowIso,
    };
    const assistantId = `a-${Date.now()}`;
    const nextMessages: ChatMessage[] = [
      ...messages,
      userMsg,
      { id: assistantId, role: "assistant", content: "", timestamp: nowIso },
    ];
    setMessages(nextMessages);
    setInput("");
    setStreaming(true);

    let fullAssistantContent = "";

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          message: trimmed,
          contextSummary,
        }),
      });

      if (!res.ok || !res.body) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error || "Failed to connect to study coach.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split("\n\n");
        buffer = events.pop() ?? "";

        for (const ev of events) {
          const line = ev.trim();
          if (!line.startsWith("data:")) continue;
          const payload = JSON.parse(line.slice(5).trim());
          if (payload.error) throw new Error(payload.error);
          if (payload.text) {
            fullAssistantContent += payload.text;
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, content: fullAssistantContent } : m
              )
            );
          }
        }
      }

      // Auto-save completed exchange
      const finalMsgs: ChatMessage[] = nextMessages.map((m) =>
        m.id === assistantId ? { ...m, content: fullAssistantContent } : m
      );
      await syncToRecords(finalMsgs);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Chat request failed.");
    } finally {
      setStreaming(false);
    }
  };

  const handleManualSave = async () => {
    await syncToRecords(messages);
    setSavedFeedback("Conversation recorded!");
    setTimeout(() => setSavedFeedback(null), 2500);
  };

  const handleExportMarkdown = () => {
    downloadRecordAsMarkdown({
      id: recordId,
      type: "text",
      chapterNumber,
      chapterTitle,
      startedAt,
      updatedAt: new Date().toISOString(),
      messages: messages.map((m) => ({
        id: m.id,
        role: m.role,
        content: m.content,
        timestamp: m.timestamp || new Date().toISOString(),
      })),
    });
  };

  const handleReset = async () => {
    await fetch("/api/chat/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    }).catch(() => {});
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: "assistant",
        content: `Conversation reset. Ready to help with **Chapter ${chapterNumber}: ${chapterTitle}** or your 2027 CBSE mock exam prep! Previous sessions remain safely stored in your Tutor Records.`,
        timestamp: new Date().toISOString(),
      },
    ]);
    setError(null);
  };

  if (!isOpen) return null;

  return (
    <aside
      className="fixed inset-y-0 right-0 z-50 w-full max-w-md border-l border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl shadow-2xl flex flex-col"
      aria-label="Context-Aware Maths Tutor Chatbot"
    >
      <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-700 dark:text-blue-300 shrink-0">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
              Board Examiner Study Coach
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              Ch. {chapterNumber} · {chapterTitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {onOpenRecords && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenRecords();
              }}
              title="View Tutor Records"
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1"
            >
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">Records</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleExportMarkdown}
            title="Download Chat Log (.md)"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Download className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleReset}
            title="New Conversation"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close chatbot"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {savedFeedback && (
        <div className="bg-emerald-500/10 border-b border-emerald-500/20 px-4 py-1.5 text-xs font-medium text-emerald-800 dark:text-emerald-300 flex items-center justify-between">
          <span>{savedFeedback}</span>
          {onOpenRecords && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenRecords();
              }}
              className="underline font-semibold"
            >
              View Records
            </button>
          )}
        </div>
      )}

      {/* Quick Context Prompts */}
      <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto">
        {[
          `Key 5-mark proof in Ch. ${chapterNumber}`,
          "Common board traps to avoid",
          "Give me a 2-mark practice numerical",
        ].map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => sendMessage(q)}
            disabled={streaming}
            className="px-2.5 py-1 text-[11px] font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-400 whitespace-nowrap shrink-0"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`rounded-xl px-4 py-3 text-sm ${
              m.role === "user"
                ? "bg-blue-700 text-white ml-8"
                : "bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 mr-4"
            }`}
          >
            {m.role === "user" ? (
              <p className="leading-relaxed">{m.content}</p>
            ) : m.content ? (
              <MathMarkdown content={m.content} />
            ) : (
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Thinking...
              </div>
            )}
          </div>
        ))}
        {error && (
          <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-3 py-2 text-xs text-red-700 dark:text-red-300">
            {error}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input & Record controls */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a follow-up doubt or request a study plan..."
            className="flex-1 px-3.5 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <button
            type="submit"
            disabled={streaming || !input.trim()}
            aria-label="Send message"
            className="p-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 px-1">
          <span>Auto-logging session to Tutor Records</span>
          <button
            type="button"
            onClick={handleManualSave}
            className="inline-flex items-center gap-1 font-semibold text-blue-700 dark:text-sky-400 hover:underline"
          >
            <Save className="w-3 h-3" />
            Save Now
          </button>
        </div>
      </div>
    </aside>
  );
}
