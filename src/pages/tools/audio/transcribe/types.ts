export interface InitialValuesType {
  language: 'auto' | 'zh' | 'en';
  timestamps: boolean;
}

export interface WorkerStatus {
  stage: 'idle' | 'loading-model' | 'model-ready' | 'transcribing' | 'done';
  progress?: number;
  detail?: string;
}

export interface TranscriptChunk {
  text: string;
  timestamp: [number, number | null] | null;
}

export interface TranscribeResultPayload {
  text: string;
  chunks: TranscriptChunk[] | null;
}
