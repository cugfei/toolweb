import { describe, expect, it } from 'vitest';
import { convertToPinyin } from './service';
import { InitialValuesType } from './types';

const baseOptions: InitialValuesType = {
  toneType: 'symbol',
  format: 'annotate'
};

describe('pinyin service', () => {
  it('annotates line by line in annotate mode', () => {
    const result = convertToPinyin('播音稿', baseOptions);
    expect(result).toContain('播音稿');
    expect(result).toContain('bō yīn gǎo');
  });

  it('keeps blank line structure', () => {
    const result = convertToPinyin('汉字\n\n汉字', baseOptions);
    expect(result.split('\n')).toEqual([
      '汉字',
      'hàn zì',
      '',
      '汉字',
      'hàn zì'
    ]);
  });

  it('returns pinyin only in inline mode', () => {
    const result = convertToPinyin('汉语测试', {
      ...baseOptions,
      format: 'inline'
    });
    expect(result).toBe('hàn yǔ cè shì');
  });

  it('supports numbered tones', () => {
    const result = convertToPinyin('汉语', {
      ...baseOptions,
      format: 'inline',
      toneType: 'num'
    });
    expect(result).toBe('han4 yu3');
  });

  it('supports no tones', () => {
    const result = convertToPinyin('汉语', {
      ...baseOptions,
      format: 'inline',
      toneType: 'none'
    });
    expect(result).toBe('han yu');
  });

  it('generates ruby html in html mode', () => {
    const result = convertToPinyin('播', { ...baseOptions, format: 'html' });
    expect(result).toContain('<ruby>');
    expect(result).toContain('bō');
  });

  it('preserves non-Chinese text', () => {
    const result = convertToPinyin('2026年发布会', {
      ...baseOptions,
      format: 'inline'
    });
    expect(result).toContain('2026');
    expect(result).toContain('nián');
  });

  it('returns empty string for empty input', () => {
    expect(convertToPinyin('', baseOptions)).toBe('');
  });
});
