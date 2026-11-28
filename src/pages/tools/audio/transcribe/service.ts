import { InitialValuesType, TranscribeResultPayload } from './types';
import { convertChinese } from '../../string/zh-converter/service';

export interface DecodedAudio {
  audio: Float32Array;
  duration: number;
}

/**
 * 解码任意浏览器支持的音频文件为 16kHz 单声道 Float32 PCM，并返回时长（秒）。
 * 采访录音常见的 mp3/m4a/wav/aac/ogg 都走这条路。
 */
export async function decodeToMono16k(file: File): Promise<DecodedAudio> {
  const arrayBuffer = await file.arrayBuffer();
  const ctx = new AudioContext();
  let decoded: AudioBuffer;
  try {
    decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
  } finally {
    await ctx.close();
  }

  const targetRate = 16000;
  const duration = Number.isFinite(decoded.duration) ? decoded.duration : 0;
  const targetLength = Math.max(1, Math.ceil(duration * targetRate));
  const offline = new OfflineAudioContext(1, targetLength, targetRate);
  const source = offline.createBufferSource();
  source.buffer = decoded;
  source.connect(offline.destination);
  source.start(0);
  const rendered = await offline.startRendering();
  return {
    audio: rendered.getChannelData(0),
    duration
  };
}

export function formatTimestamp(seconds: number): string {
  const safe = Math.max(0, Number.isFinite(seconds) ? seconds : 0);
  const m = Math.floor(safe / 60);
  const s = Math.floor(safe % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** 中文语境下去掉汉字之间的空格（whisper 输出常见），英文和数字之间保留 */
export function collapseCjkSpaces(text: string): string {
  return text
    .replace(
      /([\u4e00-\u9fff\u3000-\u303f\uff00-\uffef])[ ]+(?=[\u4e00-\u9fff])/g,
      '$1'
    )
    .replace(/([\u4e00-\u9fff])[ ]+(?=[\u3000-\u303f\uff00-\uffef])/g, '$1');
}

/**
 * Whisper 中文输出常在汉字之间夹空格（"记者 昨天 下午"），
 * 同时常输出繁体：用 OpenCC 词库统一回简体（英文原样通过），再去掉字间空格。
 */
function postProcessText(
  text: string,
  language: InitialValuesType['language']
): string {
  if (language === 'en') {
    return text.trim();
  }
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
  const clean = (t: string) => postProcessText(t, options.language);
  if (options.timestamps && result.chunks && result.chunks.length) {
    const lines = result.chunks.map((chunk) => {
      const content = clean(chunk.text);
      if (chunk.timestamp) {
        const [start, end] = chunk.timestamp;
        const startStr = formatTimestamp(start);
        const range =
          end !== null && Number.isFinite(end)
            ? `${startStr} → ${formatTimestamp(end)}`
            : `${startStr} → …`;
        return `[${range}] ${content}`;
      }
      return content;
    });
    return { text: lines.join('\n') };
  }
  return { text: clean(result.text) };
}

export function createTranscriber() {
  return new Worker(new URL('./worker.ts', import.meta.url), {
    type: 'module'
  });
}
