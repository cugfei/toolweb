import { tool as stringRemoveDuplicateLines } from './remove-duplicate-lines/meta';
import { tool as stringReverse } from './reverse/meta';
import { tool as stringUppercase } from './uppercase/meta';
import { tool as stringSplit } from './split/meta';
import { tool as stringJoin } from './join/meta';
import { tool as stringReplace } from './text-replacer/meta';
import { tool as stringStatistic } from './statistic/meta';
import { tool as stringCompare } from './text-compare/meta';
import { tool as stringEmailExtractor } from './email-extractor/meta';

export const stringTools = [
  stringSplit,
  stringJoin,
  stringRemoveDuplicateLines,
  stringReplace,
  stringStatistic,
  stringUppercase,
  stringCompare,
  stringEmailExtractor
];
