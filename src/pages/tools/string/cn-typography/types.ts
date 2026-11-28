export type QuoteStyle = 'keep' | 'corner' | 'curly';

export interface InitialValuesType {
  spacing: boolean;
  punctuation: boolean;
  ellipsis: boolean;
  dedupePunct: boolean;
  invisible: boolean;
  trimLines: boolean;
  blankLines: boolean;
  quotes: QuoteStyle;
  showReport: boolean;
}

export interface RuleResult {
  label: string;
  count: number;
}
