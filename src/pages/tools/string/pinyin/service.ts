import { html as pinyinHtml, pinyin } from 'pinyin-pro';
import { InitialValuesType, PinyinToneType } from './types';

const toLibToneType = (toneType: PinyinToneType) =>
  toneType === 'none' ? ('none' as const) : toneType;

/** 非中文字符按原样保留，与拼音之间以空格分隔 */
function annotateLines(text: string, toneType: PinyinToneType): string {
  const lines = text.split('\n');
  const blocks = lines.map((line) => {
    if (line.trim() === '') return '';
    return `${line}\n${pinyin(line, {
      toneType: toLibToneType(toneType),
      type: 'string',
      nonZh: 'consecutive'
    })}`;
  });
  return blocks.join('\n').trimEnd();
}

export function convertToPinyin(
  text: string,
  options: InitialValuesType
): string {
  if (!text) return '';
  const toneType = toLibToneType(options.toneType);
  switch (options.format) {
    case 'inline':
      return pinyin(text, { toneType, type: 'string', nonZh: 'consecutive' });
    case 'html':
      return pinyinHtml(text, { toneType });
    case 'annotate':
    default:
      return annotateLines(text, options.toneType);
  }
}
