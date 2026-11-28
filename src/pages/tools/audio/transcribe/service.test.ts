import { describe, expect, it } from 'vitest';
import {
  collapseCjkSpaces,
  formatTimestamp,
  formatTranscript
} from './service';

describe('audio/transcribe service', () => {
  it('formats mm:ss timestamps and clamps negative/NaN values', () => {
    expect(formatTimestamp(0)).toBe('00:00');
    expect(formatTimestamp(65.8)).toBe('01:05');
    expect(formatTimestamp(-3)).toBe('00:00');
    expect(formatTimestamp(Number.NaN)).toBe('00:00');
  });

  it('collapses spaces between CJK characters while keeping English spaces', () => {
    expect(collapseCjkSpaces('记者 昨天 下午 在 北京 采访 了 CEO')).toBe(
      '记者昨天下午在北京采访了 CEO'
    );
    expect(collapseCjkSpaces('Hello world 2026')).toBe('Hello world 2026');
  });

  it('converts Traditional Whisper Chinese output to Simplified and collapses spaces', () => {
    const out = formatTranscript(
      { text: ' 記者 採訪 了 幾位 市民 ', chunks: null },
      { language: 'zh', timestamps: false }
    );
    expect(out.text).toBe('记者采访了几位市民');
  });

  it('formats chunk timestamps and handles null end timestamp cleanly', () => {
    const out = formatTranscript(
      {
        text: '忽略总文本',
        chunks: [
          { text: ' 第一段 採訪 ', timestamp: [0, 12.4] },
          { text: ' 最後 一段 ', timestamp: [12.4, null] }
        ]
      },
      { language: 'zh', timestamps: true }
    );
    expect(out.text).toBe('[00:00 → 00:12] 第一段采访\n[00:12 → …] 最后一段');
  });

  it('keeps English transcripts untouched without OpenCC conversion', () => {
    const out = formatTranscript(
      { text: '  Hello world, this is a test.  ', chunks: null },
      { language: 'en', timestamps: false }
    );
    expect(out.text).toBe('Hello world, this is a test.');
  });
});
