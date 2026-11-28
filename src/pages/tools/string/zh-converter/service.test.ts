import { describe, expect, it } from 'vitest';
import { convertChinese } from './service';

describe('zh-converter service', () => {
  it('converts simplified to traditional', () => {
    expect(convertChinese('汉语简体测试', 's2t')).toBe('漢語簡體測試');
  });

  it('converts traditional to simplified', () => {
    expect(convertChinese('漢語簡體測試', 't2s')).toBe('汉语简体测试');
  });

  it('uses Taiwan character standards for simplified to Taiwanese', () => {
    // 里面 -> 裡面 under the Taiwan character standard
    expect(convertChinese('里面，于是，潜水艇', 's2tw')).toBe(
      '裡面，於是，潛水艇'
    );
  });

  it('converts Taiwan vocabulary back to simplified', () => {
    expect(convertChinese('軟體，滑鼠，記憶體', 'tw2s')).toBe(
      '软体，滑鼠，记忆体'
    );
  });

  it('handles mixed punctuation and numbers', () => {
    expect(convertChinese('2026年，视频质量很好。', 's2t')).toBe(
      '2026年，視頻質量很好。'
    );
  });

  it('returns empty string for empty input', () => {
    expect(convertChinese('', 's2t')).toBe('');
  });
});
