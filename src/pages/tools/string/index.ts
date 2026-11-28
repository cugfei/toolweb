import { tool as stringRemoveDuplicateLines } from './remove-duplicate-lines/meta';
import { tool as stringUppercase } from './uppercase/meta';
import { tool as stringSplit } from './split/meta';
import { tool as stringJoin } from './join/meta';
import { tool as stringReplace } from './text-replacer/meta';
import { tool as stringStatistic } from './statistic/meta';
import { tool as stringCompare } from './text-compare/meta';
import { tool as stringEmailExtractor } from './email-extractor/meta';
import { tool as stringSensitiveCheck } from './sensitive-check/meta';
import { tool as stringPinyin } from './pinyin/meta';
import { tool as stringZhConverter } from './zh-converter/meta';
import { tool as stringCnTypography } from './cn-typography/meta';
import { tool as stringMdEditor } from './md-editor/meta';

export const stringTools = [
  stringSensitiveCheck,
  stringMdEditor,
  stringCnTypography,
  stringStatistic,
  stringZhConverter,
  stringPinyin,
  stringCompare,
  stringReplace,
  stringRemoveDuplicateLines,
  stringJoin,
  stringSplit,
  stringUppercase,
  stringEmailExtractor
];
