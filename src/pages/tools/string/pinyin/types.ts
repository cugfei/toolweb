export type PinyinFormat = 'annotate' | 'inline' | 'html';
export type PinyinToneType = 'symbol' | 'num' | 'none';

export interface InitialValuesType {
  toneType: PinyinToneType;
  format: PinyinFormat;
}
