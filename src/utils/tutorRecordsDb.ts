import {
  TextTutorMessage,
  TextTutorRecord,
  TutorRecord,
  VoiceTranscriptItem,
  VoiceTutorRecord,
} from "../types/tutorRecord";

const STORAGE_KEY = "maths_tutor_records_index_v1";
const DB_NAME = "maths_tutor_audio_store_v1";
const STORE_NAME = "voice_audio_blobs";

let dbPromise: Promise<IDBDatabase> | null = null;

function getDb(): Promise<IDBDatabase> {
  if (typeof window === "undefined" || !window.indexedDB) {
    return Promise.reject(new Error("IndexedDB not available"));
  }
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  return dbPromise;
}

export async function storeAudioBlob(key: string, blob: Blob): Promise<void> {
  try {
    const db = await getDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(blob, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn("Failed to store audio blob in IndexedDB:", err);
  }
}

export async function getAudioBlob(key: string): Promise<Blob | null> {
  try {
    const db = await getDb();
    return await new Promise<Blob | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn("Failed to retrieve audio blob from IndexedDB:", err);
    return null;
  }
}

export async function deleteAudioBlob(key: string): Promise<void> {
  try {
    const db = await getDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn("Failed to delete audio blob from IndexedDB:", err);
  }
}

function loadMetaIndex(): TutorRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveMetaIndex(records: TutorRecord[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (err) {
    console.warn("Failed to save records meta to localStorage:", err);
  }
}

export async function saveVoiceSessionRecord(
  params: {
    chapterNumber: number;
    chapterTitle: string;
    startedAt: string;
    durationSeconds: number;
    transcripts: VoiceTranscriptItem[];
    topicSummary?: string;
  },
  audioBlob?: Blob
): Promise<VoiceTutorRecord> {
  const id = `voice-rec-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  let hasAudio = false;
  let audioKey: string | undefined;
  let audioMimeType: string | undefined;

  if (audioBlob && audioBlob.size > 0) {
    audioKey = `audio-${id}`;
    audioMimeType = audioBlob.type || "audio/webm";
    await storeAudioBlob(audioKey, audioBlob);
    hasAudio = true;
  }

  const record: VoiceTutorRecord = {
    id,
    type: "voice",
    chapterNumber: params.chapterNumber,
    chapterTitle: params.chapterTitle,
    startedAt: params.startedAt,
    durationSeconds: Math.max(1, Math.round(params.durationSeconds)),
    transcripts: params.transcripts,
    hasAudio,
    audioKey,
    audioMimeType,
    topicSummary:
      params.topicSummary ||
      (params.transcripts.length > 0
        ? params.transcripts[0].text.slice(0, 80) + "..."
        : `Voice session for Ch. ${params.chapterNumber}`),
  };

  const existing = loadMetaIndex();
  saveMetaIndex([record, ...existing]);
  return record;
}

export async function saveOrUpdateTextTutorRecord(params: {
  recordId?: string;
  chapterNumber: number;
  chapterTitle: string;
  startedAt?: string;
  messages: TextTutorMessage[];
  topicSummary?: string;
}): Promise<TextTutorRecord> {
  const existing = loadMetaIndex();
  const id = params.recordId || `text-rec-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const now = new Date().toISOString();

  // Find user prompt for summary
  const firstUserMsg = params.messages.find((m) => m.role === "user");
  const summary =
    params.topicSummary ||
    (firstUserMsg ? firstUserMsg.content.slice(0, 90) + "..." : `Study Coach on Ch. ${params.chapterNumber}`);

  const recordIdx = existing.findIndex((r) => r.id === id);

  if (recordIdx >= 0 && existing[recordIdx].type === "text") {
    const updated: TextTutorRecord = {
      ...(existing[recordIdx] as TextTutorRecord),
      chapterNumber: params.chapterNumber,
      chapterTitle: params.chapterTitle,
      updatedAt: now,
      messages: params.messages,
      topicSummary: summary,
    };
    existing[recordIdx] = updated;
    saveMetaIndex([...existing]);
    return updated;
  } else {
    const newRecord: TextTutorRecord = {
      id,
      type: "text",
      chapterNumber: params.chapterNumber,
      chapterTitle: params.chapterTitle,
      startedAt: params.startedAt || now,
      updatedAt: now,
      messages: params.messages,
      topicSummary: summary,
    };
    saveMetaIndex([newRecord, ...existing]);
    return newRecord;
  }
}

export function getAllTutorRecords(): TutorRecord[] {
  return loadMetaIndex();
}

export async function deleteTutorRecord(id: string): Promise<void> {
  const existing = loadMetaIndex();
  const target = existing.find((r) => r.id === id);
  if (target && target.type === "voice" && target.audioKey) {
    await deleteAudioBlob(target.audioKey);
  }
  const filtered = existing.filter((r) => r.id !== id);
  saveMetaIndex(filtered);
}

export async function clearAllTutorRecords(): Promise<void> {
  const existing = loadMetaIndex();
  for (const r of existing) {
    if (r.type === "voice" && r.audioKey) {
      await deleteAudioBlob(r.audioKey);
    }
  }
  saveMetaIndex([]);
}

export function exportRecordAsMarkdown(record: TutorRecord): string {
  const dateFormatted = new Date(record.startedAt).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  if (record.type === "voice") {
    const mins = Math.floor(record.durationSeconds / 60);
    const secs = record.durationSeconds % 60;
    const durStr = `${mins}m ${secs}s`;

    let md = `# CBSE Class 10 Maths (041) — Live Voice Tutor Session Record\n\n`;
    md += `- **Date & Time:** ${dateFormatted}\n`;
    md += `- **NCERT Chapter:** Ch. ${record.chapterNumber} — ${record.chapterTitle}\n`;
    md += `- **Session Duration:** ${durStr}\n`;
    md += `- **Recorded Audio:** ${record.hasAudio ? "Yes (Saved in app memory)" : "Transcript only"}\n`;
    md += `- **Session ID:** \`${record.id}\`\n\n`;
    md += `---\n\n`;
    md += `## Spoken Transcript Log\n\n`;

    if (record.transcripts.length === 0) {
      md += `*(No spoken dialogue captured during this session)*\n`;
    } else {
      for (const t of record.transcripts) {
        md += `### ${t.speaker} [${t.timestamp}]\n\n${t.text}\n\n`;
      }
    }

    md += `---\n\n`;
    md += `*Generated by CBSE Class 10 Maths Master (041) · Keep this record for exam revision.*`;
    return md;
  } else {
    let md = `# CBSE Class 10 Maths (041) — AI Study Coach Conversation Record\n\n`;
    md += `- **Started:** ${dateFormatted}\n`;
    md += `- **Last Updated:** ${new Date(record.updatedAt).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    })}\n`;
    md += `- **NCERT Chapter:** Ch. ${record.chapterNumber} — ${record.chapterTitle}\n`;
    md += `- **Total Messages:** ${record.messages.length}\n`;
    md += `- **Session ID:** \`${record.id}\`\n\n`;
    md += `---\n\n`;
    md += `## Conversation Thread\n\n`;

    for (const m of record.messages) {
      const speaker = m.role === "user" ? "Student" : "Board Examiner Study Coach";
      const time = m.timestamp
        ? new Date(m.timestamp).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
        : "";
      md += `### ${speaker} ${time ? `(${time})` : ""}\n\n${m.content}\n\n`;
    }

    md += `---\n\n`;
    md += `*Generated by CBSE Class 10 Maths Master (041) · Keep this record for exam revision.*`;
    return md;
  }
}

export function downloadRecordAsMarkdown(record: TutorRecord): void {
  const content = exportRecordAsMarkdown(record);
  const typeSlug = record.type === "voice" ? "voice_tutor" : "text_coach";
  const dateSlug = new Date(record.startedAt).toISOString().split("T")[0];
  const filename = `${typeSlug}_ch${record.chapterNumber}_${dateSlug}.md`;

  const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export async function downloadVoiceAudioFile(record: VoiceTutorRecord): Promise<boolean> {
  if (!record.audioKey) return false;
  const blob = await getAudioBlob(record.audioKey);
  if (!blob) return false;

  const ext = record.audioMimeType?.includes("ogg")
    ? "ogg"
    : record.audioMimeType?.includes("mp4")
    ? "mp4"
    : "webm";
  const dateSlug = new Date(record.startedAt).toISOString().split("T")[0];
  const filename = `voice_recording_ch${record.chapterNumber}_${dateSlug}.${ext}`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  return true;
}
