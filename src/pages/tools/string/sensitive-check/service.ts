import { FilterSensitiveWord } from 'filter-sensitive-word';
import { AD_LAW_WORDS } from './ad-law-words';
import { InitialValuesType } from './types';

export interface WordHits {
  word: string;
  count: number;
}

export interface CategoryHits {
  label: string;
  words: WordHits[];
  total: number;
}

export interface SensitiveCheckResult {
  report: string;
  filtered: string;
  totalHits: number;
  categories: CategoryHits[];
}

type BuiltinDetectType =
  | 'politics'
  | 'ads'
  | 'porn'
  | 'violence'
  | 'cult'
  | 'abuse';

let cachedAdLawFinder: FilterSensitiveWord | null = null;
const builtinFinderCache = new Map<BuiltinDetectType, FilterSensitiveWord>();

function getAdLawFinder(): FilterSensitiveWord {
  if (!cachedAdLawFinder) {
    cachedAdLawFinder = new FilterSensitiveWord({
      words: AD_LAW_WORDS,
      useDefaultWords: false
    });
  }
  return cachedAdLawFinder;
}

function getBuiltinFinder(detectType: BuiltinDetectType): FilterSensitiveWord {
  let finder = builtinFinderCache.get(detectType);
  if (!finder) {
    finder = new FilterSensitiveWord({ detectTypes: [detectType] });
    builtinFinderCache.set(detectType, finder);
  }
  return finder;
}

const splitCustomWords = (raw: string): string[] =>
  raw
    .split(/[，,、;；\s\n]+/)
    .map((word) => word.trim())
    .filter((word) => word !== '');

export function checkSensitiveWords(
  text: string,
  options: InitialValuesType
): SensitiveCheckResult {
  const banks: { label: string; finder: FilterSensitiveWord }[] = [];

  if (options.adLaw) {
    banks.push({
      label: '广告法极限词',
      finder: getAdLawFinder()
    });
  }
  const builtinCategories: {
    enabled: boolean;
    detectType: BuiltinDetectType;
    label: string;
  }[] = [
    { enabled: options.ads, detectType: 'ads', label: '广告引流词' },
    { enabled: options.politics, detectType: 'politics', label: '政治类' },
    { enabled: options.porn, detectType: 'porn', label: '色情类' },
    { enabled: options.violence, detectType: 'violence', label: '暴力类' },
    { enabled: options.cult, detectType: 'cult', label: '邪教类' },
    { enabled: options.abuse, detectType: 'abuse', label: '辱骂类' }
  ];
  for (const category of builtinCategories) {
    if (!category.enabled) continue;
    banks.push({
      label: category.label,
      finder: getBuiltinFinder(category.detectType)
    });
  }
  const customWords = splitCustomWords(options.customWords ?? '');
  if (customWords.length > 0) {
    banks.push({
      label: '自定义词库',
      finder: new FilterSensitiveWord({
        words: customWords,
        useDefaultWords: false
      })
    });
  }

  const categories: CategoryHits[] = [];
  let totalHits = 0;
  for (const bank of banks) {
    const matches = bank.finder.findAll(text);
    if (matches.length === 0) continue;
    const counter = new Map<string, number>();
    for (const match of matches) {
      counter.set(match, (counter.get(match) ?? 0) + 1);
    }
    const words = [...counter.entries()]
      .map(([word, count]) => ({ word, count }))
      .sort((a, b) => b.count - a.count);
    categories.push({
      label: bank.label,
      words,
      total: matches.length
    });
    totalHits += matches.length;
  }

  let report: string;
  if (totalHits === 0) {
    report = '检测完成：未发现敏感词。';
  } else {
    const distinctWords = categories.reduce(
      (sum, category) => sum + category.words.length,
      0
    );
    const lines: string[] = [
      `检测完成：命中 ${totalHits} 处，涉及 ${distinctWords} 个词`,
      ''
    ];
    for (const category of categories) {
      lines.push(`【${category.label}】共 ${category.total} 处`);
      for (const { word, count } of category.words) {
        lines.push(`  · ${word}${count > 1 ? ` ×${count}` : ''}`);
      }
      lines.push('');
    }
    report = lines.join('\n').trimEnd();
  }

  const enabledFinders = banks.map((bank) => bank.finder);
  let filtered = text;
  if (options.showFiltered && totalHits > 0) {
    for (const finder of enabledFinders) {
      filtered = finder.filter(filtered);
    }
  }

  return { report, filtered, totalHits, categories };
}
