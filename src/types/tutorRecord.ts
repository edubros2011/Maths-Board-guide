export interface VoiceTranscriptItem {
  id: string;
  speaker: "You" | "Tutor";
  text: string;
  timestamp: string; // HH:MM:SS or offset
}

export interface VoiceTutorRecord {
  id: string;
  type: "voice";
  chapterNumber: number;
  chapterTitle: string;
  startedAt: string; // ISO string
  durationSeconds: number;
  transcripts: VoiceTranscriptItem[];
  hasAudio: boolean;
  audioKey?: string; // Key for IndexedDB blob
  audioMimeType?: string;
  topicSummary?: string;
}

export interface TextTutorMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string; // ISO string
}

export interface TextTutorRecord {
  id: string;
  type: "text";
  chapterNumber: number;
  chapterTitle: string;
  startedAt: string; // ISO string
  updatedAt: string;
  messages: TextTutorMessage[];
  topicSummary?: string;
}

export type TutorRecord = VoiceTutorRecord | TextTutorRecord;
