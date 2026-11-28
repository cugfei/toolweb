import { InitialValuesType, TranscribeResultPayload } from './types';
import { convertChinese } from '../../string/zh-converter/service';

/** 音频总时长（秒） */
export function getAudioDuration(file: File): Promise<number> {
  return new Promise((resolve) => {
    const blobURL = URL.createObjectURL(file);
    const el = document.createElement('audio');
    el.preload = 'metadata';
    el.onloadedmetadata = () => {
      resolve(Number.isFinite(el.duration) ? el.duration : 0);
      URL.revokeObjectURL(blobURL);
    };
    el.onerror = () => {
      resolve(0);
      URL.revokeObjectURL(blobURL);
    };
    el.src = blobURL;
  });
}

/**
 * 解码任意浏览器支持的音频文件为 16kHz 单声道 Float32 PCM。
 * 采访录音常见的 mp3/m4a/wav/aac/ogg 都走这条路。
 */
export async function decodeToMono16k(file: File): Promise<Float32Array> {
  const arrayBuffer = await file.arrayBuffer();
  const ctx = new AudioContext();
  const decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
  await ctx.close();

  const targetRate = 16000;
  const targetLength = Math.max(1, Math.ceil(decoded.duration * targetRate));
  const offline = new OfflineAudioContext(1, targetLength, targetRate);
  const source = offline.createBufferSource();
  source.buffer = decoded;
  source.connect(offline.destination);
  source.start(0);
  const rendered = await offline.startRendering();
  return rendered.getChannelData(0);
}

function formatTimestamp(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** 中文语境下去掉汉字之间的空格（whisper 输出常见），英文和数字之间保留 */
function collapseCjkSpaces(text: string): string {
  return text
    .replace(/([一-鿿　-〿＀-￯])[ ]+([一-鿿])/g, '$1$2')
    .replace(/([一-鿿])[ ]+([　-〿＀-￯])/g, '$1$2');
}

/**
 * Whisper 中文输出常在汉字之间夹空格（"记者 昨天 下午"），
 * 同时常输出繁体：用 OpenCC 词库统一回简体（英文原样通过），再去掉字间空格。
 */
function postProcessChinese(text: string): string {
  return collapseCjkSpaces(convertChinese(text, 't2s')).trim();
}

export interface FormattedTranscript {
  text: string;
}

/** 按用户选项把转写结果格式化为文本 */
export function formatTranscript(
  result: TranscribeResultPayload,
  options: InitialValuesType
): FormattedTranscript {
  const clean = (t: string) => postProcessChinese(t);
  if (options.timestamps && result.chunks && result.chunks.length) {
    const lines = result.chunks.map((chunk) => {
      if (chunk.timestamp) {
        return `[${formatTimestamp(chunk.timestamp[0])} → ${formatTimestamp(
          chunk.timestamp[1]
        )}] ${clean(chunk.text)}`;
      }
      return clean(chunk.text);
    });
    return { text: lines.join('\n') };
  }
  return { text: clean(result.text) };
}

/** 把 worker 消息转换为可复制的最终文本（供主线程缓存最近结果） */
export function createTranscriber() {
  const worker = new Worker(new URL('./worker.ts', import.meta.url), {
    type: 'module'
  });
  return worker;
}
