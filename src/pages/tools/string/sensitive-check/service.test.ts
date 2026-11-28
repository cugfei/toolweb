import { describe, expect, it } from 'vitest';
import { checkSensitiveWords } from './service';
import { InitialValuesType } from './types';

const baseOptions: InitialValuesType = {
  adLaw: true,
  ads: false,
  politics: false,
  porn: false,
  violence: false,
  cult: false,
  abuse: false,
  customWords: '',
  showFiltered: false
};

describe('sensitive-check service', () => {
  it('detects ad-law banned words', () => {
    const result = checkSensitiveWords(
      '本产品是全网销量第一的最佳选择。',
      baseOptions
    );
    expect(result.totalHits).toBeGreaterThan(0);
    const labels = result.categories.map((category) => category.label);
    expect(labels).toContain('广告法极限词');
    const words = result.categories.flatMap((category) =>
      category.words.map((hit) => hit.word)
    );
    // 词库含“销量第一”，最长匹配优先，命中完整词而非子串“第一”
    expect(words).toContain('销量第一');
    expect(words).toContain('最佳');
  });

  it('reports clean text with no hits', () => {
    const result = checkSensitiveWords('今天天气不错，适合出门散步。', {
      ...baseOptions,
      politics: true,
      ads: true
    });
    expect(result.totalHits).toBe(0);
    expect(result.report).toContain('未发现敏感词');
  });

  it('counts repeated hits', () => {
    const result = checkSensitiveWords(
      '最好用的产品，效果最好，口碑也最好。',
      baseOptions
    );
    const adLaw = result.categories.find(
      (category) => category.label === '广告法极限词'
    );
    const best = adLaw?.words.find((hit) => hit.word === '最好');
    expect(best?.count).toBe(3);
  });

  it('checks custom words', () => {
    const result = checkSensitiveWords('这是内部项目代号天琴计划的内容。', {
      ...baseOptions,
      customWords: '天琴计划, 另一个词'
    });
    const custom = result.categories.find(
      (category) => category.label === '自定义词库'
    );
    expect(custom?.words.map((hit) => hit.word)).toContain('天琴计划');
  });

  it('produces masked filtered text when enabled', () => {
    const result = checkSensitiveWords('本品销量全网第一。', {
      ...baseOptions,
      showFiltered: true
    });
    expect(result.filtered).not.toContain('第一');
    expect(result.filtered).toContain('*');
  });

  it('does not check disabled categories', () => {
    const result = checkSensitiveWords('本品销量全网第一。', {
      ...baseOptions,
      adLaw: false,
      showFiltered: true
    });
    expect(result.totalHits).toBe(0);
    expect(result.filtered).toBe('本品销量全网第一。');
  });
});
