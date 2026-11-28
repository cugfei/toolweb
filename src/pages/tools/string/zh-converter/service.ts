import OpenCC from 'opencc-js';
import { InitialValuesType, ZhVariant } from './types';

type Converter = ReturnType<typeof OpenCC.Converter>;

const converterConfigs: Record<
  ZhVariant,
  { from: 'cn' | 't' | 'tw' | 'hk'; to: 'cn' | 't' | 'tw' | 'hk' }
> = {
  s2t: { from: 'cn', to: 't' },
  s2tw: { from: 'cn', to: 'tw' },
  s2hk: { from: 'cn', to: 'hk' },
  t2s: { from: 't', to: 'cn' },
  tw2s: { from: 'tw', to: 'cn' },
  hk2s: { from: 'hk', to: 'cn' }
};

const converterCache = new Map<ZhVariant, Converter>();

function getConverter(variant: ZhVariant): Converter {
  let converter = converterCache.get(variant);
  if (!converter) {
    const config = converterConfigs[variant];
    converter = OpenCC.Converter({ from: config.from, to: config.to });
    converterCache.set(variant, converter);
  }
  return converter;
}

export function convertChinese(text: string, variant: ZhVariant): string {
  if (!text) return '';
  return getConverter(variant)(text);
}

export const getVariantConfig = (variant: ZhVariant) =>
  converterConfigs[variant];

export type { InitialValuesType };
