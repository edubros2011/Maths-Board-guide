import { useEffect, useRef, useState } from "react";
import {
  Headphones,
  Loader2,
  Music,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";

interface ChapterAudioStudioProps {
  chapterNumber: number;
  chapterTitle: string;
  notesMarkdown: string;
}

type AmbientPreset = "off" | "warm-drone" | "alpha-focus";

interface CachedAudio {
  transcript: string;
  audioUrl: string;
}

export function ChapterAudioStudio({
  chapterNumber,
  chapterTitle,
  notesMarkdown,
}: ChapterAudioStudioProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceVol, setVoiceVol] = useState(0.9);
  const [bgVol, setBgVol] = useState(0.22);
  const [ambientPreset, setAmbientPreset] = useState<AmbientPreset>("warm-drone");
  const [showTranscript, setShowTranscript] = useState(true);
  const [audioCache, setAudioCache] = useState<Record<number, CachedAudio>>({});

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const bgCtxRef = useRef<AudioContext | null>(null);
  const bgGainRef = useRef<GainNode | null>(null);
  const bgOscsRef = useRef<OscillatorNode[]>([]);

  const currentAudio = audioCache[chapterNumber];

  const stopBackgroundMusic = () => {
    for (const osc of bgOscsRef.current) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore
      }
    }
    bgOscsRef.current = [];
    if (bgCtxRef.current) {
      try {
        bgCtxRef.current.close();
      } catch {
        // ignore
      }
      bgCtxRef.current = null;
      bgGainRef.current = null;
    }
  };

  const startBackgroundMusic = (preset: AmbientPreset, volume: number) => {
    stopBackgroundMusic();
    if (preset === "off") return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(Math.max(0.001, volume * 0.14), ctx.currentTime);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(preset === "warm-drone" ? 420 : 580, ctx.currentTime);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    const freqs =
      preset === "warm-drone" ? [130.81, 196.0, 261.63] : [200.0, 210.0, 300.0];

    const oscs: OscillatorNode[] = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      const individualGain = ctx.createGain();
      individualGain.gain.setValueAtTime(idx === 0 ? 0.5 : 0.22, ctx.currentTime);
      osc.connect(individualGain);
      individualGain.connect(filter);
      osc.start();
      return osc;
    });

    bgCtxRef.current = ctx;
    bgGainRef.current = masterGain;
    bgOscsRef.current = oscs;
  };

  useEffect(() => {
    setIsPlaying(false);
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    stopBackgroundMusic();
    setError(null);
  }, [chapterNumber]);

  useEffect(() => {
    return () => {
      stopBackgroundMusic();
      Object.values(audioCache).forEach((entry) => URL.revokeObjectURL(entry.audioUrl));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.volume = voiceVol;
    }
  }, [voiceVol]);

  useEffect(() => {
    if (bgGainRef.current && bgCtxRef.current) {
      bgGainRef.current.gain.setTargetAtTime(
        Math.max(0.001, bgVol * 0.14),
        bgCtxRef.current.currentTime,
        0.08
      );
    }
  }, [bgVol]);

  useEffect(() => {
    if (isPlaying) {
      startBackgroundMusic(ambientPreset, bgVol);
    } else {
      stopBackgroundMusic();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ambientPreset, isPlaying]);

  const handleGenerateAudio = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/chapters/audio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chapterNumber,
          notesText: notesMarkdown,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate chapter audio.");
      }

      const binaryString = atob(data.audioBase64);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: data.mimeType || "audio/wav" });
      const audioUrl = URL.createObjectURL(blob);

      setAudioCache((prev) => ({
        ...prev,
        [chapterNumber]: {
          transcript: data.transcript,
          audioUrl,
        },
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Audio generation failed.");
    } finally {
      setLoading(false);
    }
  };

  const togglePlayback = async () => {
    if (!currentAudio) {
      await handleGenerateAudio();
      return;
    }
    const el = audioElRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      el.volume = voiceVol;
      await el.play();
      setIsPlaying(true);
    }
  };

  const restartPlayback = async () => {
    const el = audioElRef.current;
    if (!el) return;
    el.currentTime = 0;
    el.volume = voiceVol;
    await el.play();
    setIsPlaying(true);
  };

  return (
    <section className="studio-surface rounded-2xl border border-slate-200/80 dark:border-slate-700/70 shadow-sm overflow-hidden">
      {/* Top Studio Deck */}
      <div className="p-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/70 dark:border-slate-800/80">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-slate-900 dark:bg-amber-400/15 border border-slate-800 dark:border-amber-400/30 flex items-center justify-center text-white dark:text-amber-300 shrink-0">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Audio Revision Deck · Spoken NCERT Script + Study Ambience
            </div>
            <h3 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
              Listen &amp; Recall — Chapter {chapterNumber}: {chapterTitle}
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!currentAudio ? (
            <button
              type="button"
              onClick={handleGenerateAudio}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 dark:bg-sky-600 hover:bg-blue-800 dark:hover:bg-sky-500 text-white transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              {loading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Synthesizing Spoken Notes...
                </>
              ) : (
                <>
                  <Headphones className="w-3.5 h-3.5" />
                  Generate Audio Edition
                </>
              )}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={togglePlayback}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-blue-700 dark:bg-sky-600 hover:bg-blue-800 dark:hover:bg-sky-500 text-white transition-colors whitespace-nowrap shrink-0"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? "Pause Audio" : "Play Notes"}
              </button>
              <button
                type="button"
                onClick={restartPlayback}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Replay
              </button>
              <button
                type="button"
                onClick={handleGenerateAudio}
                disabled={loading}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0"
              >
                {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Refresh Audio"}
              </button>
            </>
          )}
        </div>
      </div>

      {error && (
        <div className="mx-6 mt-4 rounded-lg border border-red-200 dark:border-red-900/70 bg-red-50/90 dark:bg-red-950/50 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Flat Hairline Mixer Row */}
      <div className="px-6 py-4 grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-slate-200/70 dark:border-slate-800/80">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
            <Music className="w-3.5 h-3.5 text-blue-700 dark:text-amber-300" />
            <span>Background Study Ambience</span>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100/90 dark:bg-slate-800/80">
            {(
              [
                { id: "warm-drone", label: "Warm Pad" },
                { id: "alpha-focus", label: "Alpha Focus" },
                { id: "off", label: "Off" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAmbientPreset(opt.id)}
                className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  ambientPreset === opt.id
                    ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <label className="space-y-2 block">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200 tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-blue-700 dark:text-sky-400" />
              Narrator Voice Level
            </span>
            <span className="font-mono">{Math.round(voiceVol * 100)}%</span>
          </div>
          <input
            type="range"
            min={0.2}
            max={1}
            step={0.05}
            value={voiceVol}
            onChange={(e) => setVoiceVol(Number(e.target.value))}
            className="w-full accent-blue-700 dark:accent-sky-400"
          />
        </label>

        <label className="space-y-2 block">
          <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200 tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              {ambientPreset === "off" ? (
                <VolumeX className="w-3.5 h-3.5 text-slate-400" />
              ) : (
                <Music className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              )}
              Background Music Level
            </span>
            <span className="font-mono">{Math.round(bgVol * 100)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={0.8}
            step={0.05}
            value={bgVol}
            onChange={(e) => setBgVol(Number(e.target.value))}
            disabled={ambientPreset === "off"}
            className="w-full accent-emerald-600 dark:accent-emerald-400 disabled:opacity-40"
          />
        </label>
      </div>

      {/* Audio Player & Read-Along Transcript */}
      {currentAudio ? (
        <div className="p-6 space-y-4">
          <audio
            ref={audioElRef}
            src={currentAudio.audioUrl}
            controls
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            className="w-full h-10"
          />

          <div className="pt-2 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Synchronized Spoken Transcript
              </span>
              <button
                type="button"
                onClick={() => setShowTranscript((v) => !v)}
                className="text-xs font-medium text-blue-700 dark:text-sky-400 hover:underline"
              >
                {showTranscript ? "Hide Transcript" : "Show Transcript"}
              </button>
            </div>
            {showTranscript && (
              <p className="text-sm leading-7 text-slate-700 dark:text-slate-300 max-w-4xl">
                {currentAudio.transcript}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="px-6 py-4 text-xs text-slate-500 dark:text-slate-400">
          Click &ldquo;Generate Audio Edition&rdquo; above to synthesize natural spoken audio for Chapter {chapterNumber} with optional warm study ambience.
        </div>
      )}
    </section>
  );
}
