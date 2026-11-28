export interface InitialValuesType {
  language: 'auto' | 'zh' | 'en';
  timestamps: boolean;
}

export interface WorkerStatus {
  stage: 'idle' | 'loading-model' | 'model-ready' | 'transcribing' | 'done';
  progress?: number;
  detail?: string;
}

export interface TranscribeResultPayload {
  text: string;
  chunks: { text: string; timestamp: [number, number] | null }[] | null;
}
