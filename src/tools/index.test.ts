import { describe, it, expect } from 'vitest';
import type { TFunction } from 'i18next';
import { filterTools, getToolCategories, getToolsByCategory } from './index';
import type { DefinedTool } from './defineTool';
import type { FullI18nKey, I18nNamespaces } from '../i18n';

const mergePdfTool = {
  type: 'pdf',
  path: 'pdf/merge-pdf',
  name: 'pdf:mergePdf.title' as FullI18nKey,
  description: 'pdf:mergePdf.description' as FullI18nKey,
  shortDescription: 'pdf:mergePdf.shortDescription' as FullI18nKey,
  icon: 'icon',
  keywords: [
    'pdf',
    'merge',
    'extract',
    'pages',
    'combine',
    'document',
    'join',
    'append'
  ],
  component: (() => null) as unknown,
  userTypes: ['generalUsers']
} as unknown as DefinedTool;

const base64Tool = {
  type: 'string',
  path: 'string/base64',
  name: 'string:base64.title' as FullI18nKey,
  description: 'string:base64.description' as FullI18nKey,
  shortDescription: 'string:base64.shortDescription' as FullI18nKey,
  icon: 'icon',
  keywords: ['b64'],
  component: (() => null) as unknown,
  userTypes: ['generalUsers', 'developers']
} as unknown as DefinedTool;

const otherPdfTool = {
  type: 'pdf',
  path: 'pdf/other-pdf',
  name: 'pdf:otherPdf.title' as FullI18nKey,
  description: 'pdf:otherPdf.description' as FullI18nKey,
  shortDescription: 'pdf:otherPdf.shortDescription' as FullI18nKey,
  icon: 'icon',
  keywords: [],
  component: (() => null) as unknown,
  userTypes: ['generalUsers']
} as unknown as DefinedTool;

const pdfToolWithAlternativeCategory = {
  type: 'pdf',
  alternativeCategories: ['string'],
  path: 'pdf/pdf-to-text',
  name: 'pdf:pdfToText.title' as FullI18nKey,
  description: 'pdf:pdfToText.description' as FullI18nKey,
  shortDescription: 'pdf:pdfToText.shortDescription' as FullI18nKey,
  icon: 'icon',
  keywords: ['pdf', 'text'],
  component: (() => null) as unknown,
  userTypes: ['generalUsers']
} as unknown as DefinedTool;
type NamespacedT = TFunction<I18nNamespaces[]>;

const enTranslations: Record<string, string> = {
  'pdf:mergePdf.title': 'Merge PDF',
  'pdf:mergePdf.description': 'Merge multiple PDF files into one document',
  'pdf:mergePdf.shortDescription': 'Merge PDF files',
  'pdf:otherPdf.title': 'Document helper',
  'pdf:otherPdf.description': 'Helper for pdf tasks',
  'pdf:otherPdf.shortDescription': 'PDF helper',
  'string:base64.title': 'Base64 Encoder/Decoder',
  'string:base64.description': 'Encode or decode Base64 text',
  'string:base64.shortDescription': 'Convert text to and from Base64'
};

const esTranslations: Record<string, string> = {
  'pdf:mergePdf.title': 'Unir PDF',
  'pdf:mergePdf.description': 'Unir varios archivos PDF en un solo documento',
  'pdf:mergePdf.shortDescription': 'Unir archivos PDF'
};

const makeT = (dict: Record<string, string>): NamespacedT =>
  ((key: string) => dict[key] ?? key) as unknown as NamespacedT;

describe('filterTools token-based search', () => {
  const tools = [mergePdfTool, base64Tool, otherPdfTool];
  const tEn = makeT(enTranslations);
  const tEs = makeT(esTranslations);

  it('returns all tools when query is empty or whitespace', () => {
    expect(filterTools(tools, '', [], tEn)).toEqual(tools);
    expect(filterTools(tools, '   ', [], tEn)).toEqual(tools);
  });

  it('matches tools regardless of word order and extra whitespace', () => {
    const result1 = filterTools(tools, 'pdf merge', [], tEn);
    const result2 = filterTools(tools, '   merge   pdf  ', [], tEn);

    expect(result1).toContain(mergePdfTool);
    expect(result2).toContain(mergePdfTool);
  });

  it('matches base64 tool with different queries and is case-insensitive', () => {
    expect(filterTools(tools, 'Base64', [], tEn)).toContain(base64Tool);
    expect(filterTools(tools, 'base64 encoder', [], tEn)).toContain(base64Tool);
  });

  it('matches tools using keyword-based English synonyms', () => {
    const result = filterTools(tools, 'pdf join', [], tEn);
    expect(result).toContain(mergePdfTool);
  });

  it('matches base64 tool with spaced and short-form variants', () => {
    const resultBase64Spaced = filterTools(tools, 'base 64', [], tEn);
    const resultB64 = filterTools(tools, 'b64', [], tEn);

    expect(resultBase64Spaced).toContain(base64Tool);
    expect(resultB64).toContain(base64Tool);
  });

  it('ignores trailing spaces', () => {
    const result = filterTools(tools, 'pdf merge   ', [], tEn);
    expect(result).toContain(mergePdfTool);
  });

  it('works with non-English localized strings', () => {
    const result = filterTools(tools, 'unir pdf', [], tEs);
    expect(result).toContain(mergePdfTool);
  });

  it('tolerates single-character typos in query tokens', () => {
    const result = filterTools(tools, 'merhe pdf', [], tEn);
    expect(result[0]).toBe(mergePdfTool);
  });

  it('ranks tools with title matches above description-only matches', () => {
    const result = filterTools(tools, 'pdf', [], tEn);
    expect(result[0]).toBe(mergePdfTool);
  });
});

describe('filterTools CJK (Chinese) search', () => {
  const dedupeTool = {
    type: 'string',
    path: 'string/remove-duplicate-lines',
    name: 'string:removeDuplicateLines.title',
    description: 'string:removeDuplicateLines.description',
    shortDescription: 'string:removeDuplicateLines.shortDescription',
    icon: 'icon',
    keywords: ['去重', '重复行'],
    component: (() => null) as unknown
  } as unknown as DefinedTool;
  const watermarkTool = {
    type: 'image-generic',
    path: 'image-generic/watermark',
    name: 'image:watermark.title',
    description: 'image:watermark.description',
    shortDescription: 'image:watermark.shortDescription',
    icon: 'icon',
    keywords: ['水印'],
    component: (() => null) as unknown
  } as unknown as DefinedTool;
  const tools = [mergePdfTool, dedupeTool, watermarkTool];
  const tZh = makeT({
    'pdf:mergePdf.title': '合并 PDF',
    'pdf:mergePdf.description': '将多个 PDF 文件合并为一个文档',
    'pdf:mergePdf.shortDescription': '将多个 PDF 文件合并为一个文档',
    'string:removeDuplicateLines.title': '去除重复行',
    'string:removeDuplicateLines.description': '删除文本中重复的行',
    'string:removeDuplicateLines.shortDescription': '删除文本中重复的行',
    'image:watermark.title': '图片加水印',
    'image:watermark.description': '为图片添加文字水印',
    'image:watermark.shortDescription': '为图片添加文字水印'
  });

  it('matches Chinese substrings against titles, descriptions and keywords', () => {
    expect(filterTools(tools, '合并', [], tZh)).toEqual([mergePdfTool]);
    // "去重" is only present as a keyword, not in the translated text.
    expect(filterTools(tools, '去重', [], tZh)).toEqual([dedupeTool]);
    expect(filterTools(tools, '水印', [], tZh)).toEqual([watermarkTool]);
  });

  it('matches mixed queries with or without a space between scripts', () => {
    expect(filterTools(tools, 'PDF 合并', [], tZh)).toEqual([mergePdfTool]);
    expect(filterTools(tools, 'PDF合并', [], tZh)).toEqual([mergePdfTool]);
  });

  it('requires every Chinese run to match', () => {
    expect(filterTools(tools, '合并水印', [], tZh)).toEqual([]);
  });

  it('returns nothing when no tool matches the Chinese query', () => {
    expect(filterTools(tools, '视频剪辑', [], tZh)).toEqual([]);
  });
});

describe('alternative categories', () => {
  const tEn = makeT(enTranslations);
  const tools = [mergePdfTool, base64Tool, pdfToolWithAlternativeCategory];

  it('returns the primary category followed by the alternative ones', () => {
    expect(getToolCategories(base64Tool)).toEqual(['string']);
    expect(getToolCategories(pdfToolWithAlternativeCategory)).toEqual([
      'pdf',
      'string'
    ]);
  });

  it('lists a tool in the alternative categories it declared', () => {
    const categories = getToolsByCategory([], tEn, tools);
    const stringCategory = categories.find(({ type }) => type === 'string');

    expect(stringCategory?.tools).toContain(pdfToolWithAlternativeCategory);
  });

  it('keeps listing a tool in its primary category', () => {
    const categories = getToolsByCategory([], tEn, tools);
    const pdfCategory = categories.find(({ type }) => type === 'pdf');

    expect(pdfCategory?.tools).toContain(pdfToolWithAlternativeCategory);
  });

  it('does not duplicate a tool declaring its own category as alternative', () => {
    const duplicatedTool = {
      ...mergePdfTool,
      alternativeCategories: ['pdf']
    } as unknown as DefinedTool;

    const categories = getToolsByCategory([], tEn, [duplicatedTool]);
    const pdfCategory = categories.find(({ type }) => type === 'pdf');

    expect(
      pdfCategory?.tools.filter((tool) => tool === duplicatedTool)
    ).toHaveLength(1);
  });
});
