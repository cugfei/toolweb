import { InitialValuesType, QuoteStyle, RuleResult } from './types';

/** CJK 汉字（含扩展A） */
const CJK = '\\u4e00-\\u9fff\\u3400-\\u4dbf';
const CJK_RE = new RegExp(`[${CJK}]`);

/** 不可见字符：零宽空格/连接符、BOM、软连字符、双向控制符等 */
const INVISIBLE_RE = /[\u200b-\u200f\u202a-\u202e\u2060\u2063\ufeff\u00ad]/g;

/** 半角 → 全角标点映射（仅在前一字符为中文时替换） */
const HALF_TO_FULL: Record<string, string> = {
  ',': '，',
  '.': '。',
  '!': '！',
  '?': '？',
  ':': '：',
  ';': '；'
};

const CORNER_TO_CURLY: Record<string, string> = {
  '「': '“',
  '」': '”',
  '『': '‘',
  '』': '’'
};

const CURLY_TO_CORNER: Record<string, string> = {
  '“': '「',
  '”': '」',
  '‘': '『',
  '’': '』'
};

/**
 * 直引号没有开闭之分，按出现顺序两两配对判断：第 1、3、5…个为开，2、4、6…个为闭。
 * 成对弯引号/直角引号自身带方向，直接查表。
 */
function buildQuoteMap(style: QuoteStyle): Record<string, string> {
  // style 'corner' 目标是「」，需要把弯引号转过去
  return { ...(style === 'corner' ? CURLY_TO_CORNER : CORNER_TO_CURLY) };
}

function applyQuotes(
  text: string,
  style: QuoteStyle
): { text: string; count: number } {
  if (style === 'keep') return { text, count: 0 };
  const map = buildQuoteMap(style);
  const straight: Record<string, [string, string]> =
    style === 'corner'
      ? { '"': ['「', '」'], "'": ['『', '』'] }
      : { '"': ['“', '”'], "'": ['‘', '’'] };
  const counters: Record<string, number> = { '"': 0, "'": 0 };
  let count = 0;
  const result = text.replace(/["'“”‘’「」『』]/g, (ch) => {
    const pair = straight[ch];
    let next: string | undefined;
    if (pair) {
      next = pair[counters[ch]++ % 2];
    } else {
      next = map[ch];
    }
    if (next && next !== ch) {
      count++;
      return next;
    }
    return ch;
  });
  return { text: result, count };
}

export interface CleanReport {
  cleaned: string;
  rules: RuleResult[];
}

/**
 * 中文排版清洗：中英文加空格、半角标点转全角、省略号规范、
 * 连续标点压缩、不可见字符清除、行首尾空格、多余空行、引号统一。
 * 返回清洗后的文本与每条规则的命中数，方便用户核对。
 */
export function cleanTypography(
  text: string,
  options: InitialValuesType
): CleanReport {
  const counts: Record<string, number> = {};
  let out = text;

  if (options.invisible) {
    const matches = out.match(INVISIBLE_RE);
    if (matches?.length) {
      counts['清除零宽字符等不可见字符'] = matches.length;
      out = out.replace(INVISIBLE_RE, '');
    }
  }

  if (options.trimLines) {
    let changed = 0;
    out = out
      .split('\n')
      .map((line) => {
        const trimmed = line.replace(/^[\s\u3000]+|[\s\u3000]+$/g, '');
        if (trimmed !== line) changed++;
        return trimmed;
      })
      .join('\n');
    if (changed) counts['清理行首尾空格'] = changed;
  }

  if (options.spacing) {
    let n = 0;
    out = out.replace(new RegExp(`([${CJK}])([A-Za-z0-9])`, 'g'), (_, a, b) => {
      n++;
      return `${a} ${b}`;
    });
    out = out.replace(new RegExp(`([A-Za-z0-9])([${CJK}])`, 'g'), (_, a, b) => {
      n++;
      return `${a} ${b}`;
    });
    if (n) counts['中英文/数字之间加空格'] = n;
  }

  if (options.punctuation) {
    let n = 0;
    const chars = [...out];
    const fullWidths = new Set(Object.values(HALF_TO_FULL));
    for (let i = 1; i < chars.length; i++) {
      const full = HALF_TO_FULL[chars[i]];
      // 保护类似“文件.pdf”“图片.png”中的半角扩展名分隔点
      if (
        chars[i] === '.' &&
        i + 1 < chars.length &&
        /[A-Za-z]/.test(chars[i + 1])
      ) {
        continue;
      }
      // 前一字符是中文或已是全角标点时转换（“粘住”，连续半角一并处理）
      if (full && (CJK_RE.test(chars[i - 1]) || fullWidths.has(chars[i - 1]))) {
        chars[i] = full;
        n++;
      }
    }
    if (n) {
      counts['半角标点转全角'] = n;
      out = chars.join('');
    }
  }

  if (options.ellipsis) {
    let n = 0;
    out = out
      .replace(/\.{3,}/g, () => {
        n++;
        return '……';
      })
      .replace(/。{3,}/g, () => {
        n++;
        return '……';
      })
      .replace(/…+/g, (m) => {
        if (m === '……') return m;
        n++;
        return '……';
      });
    if (n) counts['省略号规范为……'] = n;
  }

  if (options.dedupePunct) {
    let n = 0;
    out = out.replace(/([！？，,；;：:])\1+/g, (_, p) => {
      n++;
      return p;
    });
    if (n) counts['压缩连续标点'] = n;
  }

  if (options.blankLines) {
    let n = 0;
    out = out.replace(/\n{3,}/g, () => {
      n++;
      return '\n\n';
    });
    if (n) counts['压缩连续空行'] = n;
  }

  if (options.quotes !== 'keep') {
    const { text: quoted, count } = applyQuotes(out, options.quotes);
    if (count) {
      counts[options.quotes === 'corner' ? '引号统一为「」' : '引号统一为“”'] =
        count;
      out = quoted;
    }
  }

  const rules: RuleResult[] = Object.entries(counts).map(([label, count]) => ({
    label,
    count
  }));

  return { cleaned: out, rules };
}

export function formatReport(rules: RuleResult[]): string {
  if (!rules.length) return '文本已经很规范，未做任何修改。';
  return [
    `共 ${rules.length} 条规则生效：`,
    ...rules.map((r) => `  · ${r.label}：${r.count} 处`)
  ].join('\n');
}
