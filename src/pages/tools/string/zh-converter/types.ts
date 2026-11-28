export const ZH_VARIANTS = [
  's2t',
  's2tw',
  's2hk',
  't2s',
  'tw2s',
  'hk2s'
] as const;

export type ZhVariant = (typeof ZH_VARIANTS)[number];

export interface InitialValuesType {
  variant: ZhVariant;
}
