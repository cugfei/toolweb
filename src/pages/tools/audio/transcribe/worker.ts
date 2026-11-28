// Web Worker：加载本地 Whisper 模型并转写音频。
// 模型与 ORT wasm 全部走本地路径（env.allowRemoteModels = false），零外网请求。
import { pipeline, env } from '@xenova/transformers';
import { InitialValuesType, TranscriptChunk } from './types';

env.allowLocalModels = true;
env.allowRemoteModels = false;
env.localModelPath = '/models/';
env.backends.onnx.wasm.wasmPaths = '/wasm/transformers/';
// Vite dev/build 不带 COOP/COEP 响应头，多线程不可用，固定单线程
env.backends.onnx.wasm.numThreads = 1;

const MODEL_ID = 'Xenova/whisper-tiny';

type Pipeline = Awaited<
  ReturnType<typeof pipeline<'automatic-speech-recognition'>>
>;
let transcriber: Pipeline | null = null;

const WHISPER_LANGUAGE: Record<string, string | undefined> = {
  auto: undefined,
  zh: 'chinese',
  en: 'english'
};

async function loadModel() {
  if (transcriber) return transcriber;
  postMessage({ type: 'status', stage: 'loading-model', progress: 0 });
  transcriber = await pipeline('automatic-speech-recognition', MODEL_ID, {
    quantized: true,
    progress_callback: (p: {
      status?: string;
      progress?: number;
      file?: string;
    }) => {
      if (p.status === 'progress') {
        postMessage({
          type: 'status',
          stage: 'loading-model',
          progress: Math.round(p.progress ?? 0),
          detail: String(p.file ?? '')
        });
      }
    }
  });
  postMessage({ type: 'status', stage: 'model-ready' });
  return transcriber;
}

self.onmessage = async (event: MessageEvent) => {
  const { type, runId, audio, options, duration } = event.data as {
    type: string;
    runId: number;
    audio: Float32Array;
    options: InitialValuesType;
    duration: number;
  };
  if (type !== 'transcribe') return;

  try {
    const pipe = await loadModel();
    postMessage({ type: 'status', runId, stage: 'transcribing', progress: 0 });

    const totalChunks = Math.max(1, Math.ceil(duration / 30));
    let finishedChunks = 0;

    // 始终返回分段时间戳，转写完成后切换“输出时间戳”可即时重排而无需重跑模型
    const output = (await pipe(audio, {
      chunk_length_s: 30,
      stride_length_s: 5,
      language: WHISPER_LANGUAGE[options.language],
      task: 'transcribe',
      return_timestamps: true,
      chunk_callback: () => {
        finishedChunks++;
        postMessage({
          type: 'status',
          runId,
          stage: 'transcribing',
          progress: Math.min(
            99,
            Math.round((finishedChunks / totalChunks) * 100)
          )
        });
      }
    })) as {
      text: string;
      chunks?: TranscriptChunk[];
    };

    postMessage({
      type: 'status',
      runId,
      stage: 'done'
    });
    postMessage({
      type: 'result',
      runId,
      text: output.text ?? '',
      chunks: output.chunks ?? null
    });
  } catch (err) {
    postMessage({
      type: 'error',
      runId,
      message: err instanceof Error ? err.message : String(err)
    });
  }
};
