import { useEffect, useRef, useState } from "react";
import {
  Download,
  History,
  Loader2,
  Mic,
  MicOff,
  PhoneOff,
  Radio,
  Send,
  Volume2,
  X,
} from "lucide-react";
import { VoiceTranscriptItem } from "../types/tutorRecord";
import { downloadRecordAsMarkdown, saveVoiceSessionRecord } from "../utils/tutorRecordsDb";

interface VoiceTutorModalProps {
  isOpen: boolean;
  onClose: () => void;
  chapterNumber: number;
  chapterTitle: string;
  onOpenRecords?: () => void;
}

function float32ToBase64Pcm16(float32: Float32Array): string {
  const int16 = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    int16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  const bytes = new Uint8Array(int16.buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64Pcm16ToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const int16 = new Int16Array(bytes.buffer);
  const float32 = new Float32Array(int16.length);
  for (let i = 0; i < int16.length; i++) {
    float32[i] = int16[i] / 32768.0;
  }
  return float32;
}

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function VoiceTutorModal({
  isOpen,
  onClose,
  chapterNumber,
  chapterTitle,
  onOpenRecords,
}: VoiceTutorModalProps) {
  const [status, setStatus] = useState<"idle" | "connecting" | "connected" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [muted, setMuted] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [transcripts, setTranscripts] = useState<VoiceTranscriptItem[]>([]);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [recordSavedFeedback, setRecordSavedFeedback] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const scheduledSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const mutedRef = useRef(false);

  // Audio recording refs
  const mixDestRef = useRef<MediaStreamAudioDestinationNode | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const sessionStartTimeRef = useRef<string | null>(null);
  const timerIntervalRef = useRef<number | null>(null);
  const transcriptsRef = useRef<VoiceTranscriptItem[]>([]);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    transcriptsRef.current = transcripts;
  }, [transcripts]);

  const stopScheduledAudio = () => {
    for (const src of scheduledSourcesRef.current) {
      try {
        src.stop();
        src.disconnect();
      } catch {
        // ignore
      }
    }
    scheduledSourcesRef.current = [];
    if (outputCtxRef.current) {
      nextStartTimeRef.current = outputCtxRef.current.currentTime;
    }
  };

  const finalizeAndSaveRecord = async (durationSec: number) => {
    const currentTranscripts = transcriptsRef.current;
    const startedAt = sessionStartTimeRef.current || new Date().toISOString();

    // Only save if there was actual spoken dialogue or at least 4 seconds of session
    if (currentTranscripts.length === 0 && durationSec < 4) {
      return;
    }

    let audioBlob: Blob | undefined;
    if (audioChunksRef.current.length > 0) {
      try {
        const mimeType = mediaRecorderRef.current?.mimeType || "audio/webm";
        audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
      } catch {
        // fallback to transcript only
      }
    }

    try {
      const rec = await saveVoiceSessionRecord(
        {
          chapterNumber,
          chapterTitle,
          startedAt,
          durationSeconds: durationSec,
          transcripts: currentTranscripts,
        },
        audioBlob
      );
      setRecordSavedFeedback(`Session record saved (ID: ${rec.id.slice(0, 15)}...)`);
      setTimeout(() => setRecordSavedFeedback(null), 4000);
    } catch (err) {
      console.warn("Could not auto-save voice tutor session record:", err);
    }
  };

  const disconnectSession = () => {
    stopScheduledAudio();

    if (timerIntervalRef.current) {
      window.clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    const finalDuration = sessionSeconds;

    // Stop MediaRecorder if recording
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }

    if (processorRef.current) {
      try {
        processorRef.current.disconnect();
      } catch {
        // ignore
      }
      processorRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (inputCtxRef.current) {
      try {
        inputCtxRef.current.close();
      } catch {
        // ignore
      }
      inputCtxRef.current = null;
    }
    if (outputCtxRef.current) {
      try {
        outputCtxRef.current.close();
      } catch {
        // ignore
      }
      outputCtxRef.current = null;
    }
    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // ignore
      }
      wsRef.current = null;
    }

    if (status === "connected") {
      finalizeAndSaveRecord(finalDuration);
    }

    setStatus("idle");
    setSessionSeconds(0);
    mixDestRef.current = null;
  };

  useEffect(() => {
    if (!isOpen) {
      disconnectSession();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Update Live API context seamlessly if student switches chapters mid-call
  useEffect(() => {
    if (status === "connected" && wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ contextChapter: chapterNumber }));
    }
  }, [chapterNumber, status]);

  const appendTranscript = (speaker: "You" | "Tutor", text: string) => {
    if (!text.trim()) return;
    const timeFormatted = formatDuration(sessionSeconds);
    setTranscripts((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.speaker === speaker) {
        return [...prev.slice(0, -1), { ...last, text: `${last.text} ${text}`.trim() }];
      }
      return [
        ...prev,
        {
          id: `${Date.now()}-${Math.random()}`,
          speaker,
          text: text.trim(),
          timestamp: timeFormatted,
        },
      ];
    });
  };

  const playPcmChunk = (base64Audio: string) => {
    const outCtx = outputCtxRef.current;
    if (!outCtx) return;
    const samples = base64Pcm16ToFloat32(base64Audio);
    const buffer = outCtx.createBuffer(1, samples.length, 24000);
    buffer.getChannelData(0).set(samples);

    const source = outCtx.createBufferSource();
    source.buffer = buffer;
    source.connect(outCtx.destination);

    // Also feed into MediaRecorder mix destination for complete audio recording
    if (mixDestRef.current) {
      try {
        source.connect(mixDestRef.current);
      } catch {
        // ignore
      }
    }

    const now = outCtx.currentTime;
    const startAt = Math.max(now, nextStartTimeRef.current);
    source.start(startAt);
    nextStartTimeRef.current = startAt + buffer.duration;
    scheduledSourcesRef.current.push(source);

    source.onended = () => {
      scheduledSourcesRef.current = scheduledSourcesRef.current.filter((s) => s !== source);
    };
  };

  const startLiveSession = async () => {
    disconnectSession();
    setStatus("connecting");
    setErrorMsg(null);
    setTranscripts([]);
    setSessionSeconds(0);
    audioChunksRef.current = [];
    sessionStartTimeRef.current = new Date().toISOString();

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

      const inputCtx = new AudioCtx({ sampleRate: 16000 });
      const outputCtx = new AudioCtx({ sampleRate: 24000 });
      inputCtxRef.current = inputCtx;
      outputCtxRef.current = outputCtx;
      nextStartTimeRef.current = outputCtx.currentTime;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // Setup audio mixing destination to record both mic and tutor speech into one stream
      try {
        const mixDest = outputCtx.createMediaStreamDestination();
        mixDestRef.current = mixDest;

        const micInMix = outputCtx.createMediaStreamSource(stream);
        micInMix.connect(mixDest); // Do NOT connect to outputCtx.destination (avoids user hearing echo)

        let mimeType = "audio/webm";
        if (typeof MediaRecorder !== "undefined") {
          if (!MediaRecorder.isTypeSupported("audio/webm")) {
            if (MediaRecorder.isTypeSupported("audio/ogg")) mimeType = "audio/ogg";
            else if (MediaRecorder.isTypeSupported("audio/mp4")) mimeType = "audio/mp4";
            else mimeType = "";
          }
          const recorder = mimeType
            ? new MediaRecorder(mixDest.stream, { mimeType })
            : new MediaRecorder(mixDest.stream);

          recorder.ondataavailable = (e) => {
            if (e.data && e.data.size > 0) {
              audioChunksRef.current.push(e.data);
            }
          };
          recorder.start(500);
          mediaRecorderRef.current = recorder;
        }
      } catch (recErr) {
        console.warn("MediaRecorder setup error (will record transcript only):", recErr);
      }

      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const ws = new WebSocket(`${protocol}//${window.location.host}/live?chapter=${chapterNumber}`);
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.error) {
            setErrorMsg(msg.error);
            setStatus("error");
            return;
          }
          if (msg.ready) {
            setStatus("connected");
            // Start timer
            if (!timerIntervalRef.current) {
              timerIntervalRef.current = window.setInterval(() => {
                setSessionSeconds((s) => s + 1);
              }, 1000);
            }
          }
          if (msg.audio) {
            playPcmChunk(msg.audio);
          }
          if (msg.interrupted) {
            stopScheduledAudio();
          }
          if (msg.inputTranscript) {
            appendTranscript("You", msg.inputTranscript);
          }
          if (msg.outputTranscript) {
            appendTranscript("Tutor", msg.outputTranscript);
          }
        } catch {
          // ignore
        }
      };

      ws.onerror = () => {
        setErrorMsg("Live voice WebSocket connection failed.");
        setStatus("error");
      };

      ws.onclose = () => {
        setStatus((prev) => (prev === "error" ? "error" : "idle"));
      };

      const source = inputCtx.createMediaStreamSource(stream);
      const processor = inputCtx.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;

      processor.onaudioprocess = (e) => {
        if (mutedRef.current || ws.readyState !== WebSocket.OPEN) return;
        const floatData = e.inputBuffer.getChannelData(0);
        const base64 = float32ToBase64Pcm16(floatData);
        ws.send(JSON.stringify({ audio: base64 }));
      };

      source.connect(processor);
      processor.connect(inputCtx.destination);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Microphone access is required for real-time voice tutoring."
      );
      setStatus("error");
    }
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim() || wsRef.current?.readyState !== WebSocket.OPEN) return;
    const msg = textInput.trim();
    wsRef.current.send(JSON.stringify({ text: msg }));
    appendTranscript("You", msg);
    setTextInput("");
  };

  const handleExportCurrentTranscript = () => {
    downloadRecordAsMarkdown({
      id: `current-${Date.now()}`,
      type: "voice",
      chapterNumber,
      chapterTitle,
      startedAt: sessionStartTimeRef.current || new Date().toISOString(),
      durationSeconds: sessionSeconds,
      transcripts,
      hasAudio: audioChunksRef.current.length > 0,
    });
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Live Voice Maths Tutor"
    >
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-700 dark:text-blue-300">
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                Live Voice Maths Tutor
                {status === "connected" && (
                  <span
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300"
                    aria-label="Live voice active"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    LIVE
                  </span>
                )}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Active Context: Ch. {chapterNumber} · {chapterTitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {onOpenRecords && (
              <button
                type="button"
                onClick={() => {
                  disconnectSession();
                  onClose();
                  onOpenRecords();
                }}
                title="Open Saved Tutor Records"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
              >
                <History className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Records</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                disconnectSession();
                onClose();
              }}
              aria-label="Close voice tutor"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Recording Status Indicator */}
        {status === "connected" && (
          <div className="bg-red-500/10 border-b border-red-500/20 px-6 py-2 flex items-center justify-between text-xs text-red-700 dark:text-red-300">
            <div className="flex items-center gap-2 font-mono font-semibold">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping inline-block" />
              <span>REC {formatDuration(sessionSeconds)}</span>
              <span className="text-slate-400 font-normal">·</span>
              <span className="font-sans font-normal text-slate-600 dark:text-slate-300">
                Recording audio &amp; transcript log
              </span>
            </div>
            {transcripts.length > 0 && (
              <button
                type="button"
                onClick={handleExportCurrentTranscript}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:underline"
              >
                <Download className="w-3 h-3" />
                Export .md
              </button>
            )}
          </div>
        )}

        {recordSavedFeedback && (
          <div className="bg-emerald-500/10 border-b border-emerald-500/20 px-6 py-2 text-xs font-medium text-emerald-800 dark:text-emerald-300 flex items-center justify-between">
            <span>{recordSavedFeedback}</span>
            {onOpenRecords && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenRecords();
                }}
                className="underline font-semibold"
              >
                View in Records
              </button>
            )}
          </div>
        )}

        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          {errorMsg && (
            <div className="rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-xs text-red-700 dark:text-red-300">
              {errorMsg}
            </div>
          )}

          {status === "idle" && (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 mx-auto flex items-center justify-center">
                <Radio className="w-6 h-6" />
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 max-w-md mx-auto">
                Start a real-time conversational voice session to drill theorems, mental math shortcuts, or step-marking doubts for <strong>Ch. {chapterNumber}: {chapterTitle}</strong>.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={startLiveSession}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-700 hover:bg-blue-800 text-white transition-colors"
                >
                  <Mic className="w-4 h-4" />
                  Start &amp; Record Voice Session
                </button>
                {onOpenRecords && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenRecords();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
                  >
                    <History className="w-4 h-4" />
                    Past Records
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Your session voice audio and line-by-line transcript will be preserved in your Tutor Records.
              </p>
            </div>
          )}

          {status === "connecting" && (
            <div className="py-10 flex flex-col items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
              <Loader2 className="w-6 h-6 animate-spin text-blue-700 dark:text-blue-400" />
              <span>Connecting real-time audio stream &amp; starting recorder...</span>
            </div>
          )}

          {status === "connected" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/30 px-4 py-3">
                <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-200">
                  {muted ? "Microphone Muted — Listening Paused" : "Listening Live — Speak your maths doubt aloud"}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  >
                    {muted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    {muted ? "Unmute" : "Mute"}
                  </button>
                  <button
                    type="button"
                    onClick={disconnectSession}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-600 hover:bg-red-700 text-white"
                  >
                    <PhoneOff className="w-3.5 h-3.5" />
                    End &amp; Save Call
                  </button>
                </div>
              </div>

              <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                {transcripts.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400 text-center py-6">
                    Say something like: &ldquo;Quiz me on Basic Proportionality Theorem&rdquo; or &ldquo;How do I avoid traps in Circles?&rdquo;
                  </p>
                ) : (
                  transcripts.map((line) => (
                    <div
                      key={line.id}
                      className={`rounded-lg px-3.5 py-2.5 text-sm ${
                        line.speaker === "You"
                          ? "bg-blue-50 dark:bg-blue-950/50 text-blue-950 dark:text-blue-100 ml-8"
                          : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 mr-8"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-semibold opacity-70 mb-0.5">
                        <span>{line.speaker}</span>
                        <span className="font-mono text-[10px]">{line.timestamp}</span>
                      </div>
                      <div>{line.text}</div>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleSendText} className="flex items-center gap-2 pt-2">
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Or type a question into the live voice session..."
                  className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="submit"
                  className="p-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white"
                  aria-label="Send text to live session"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
