import { describe, expect, it } from 'vitest';
import { cleanTypography, formatReport } from './service';
import { InitialValuesType } from './types';

const baseOptions: InitialValuesType = {
  spacing: false,
  punctuation: false,
  ellipsis: false,
  dedupePunct: false,
  invisible: false,
  trimLines: false,
  blankLines: false,
  quotes: 'keep',
  showReport: false
};

describe('cn-typography service', () => {
  it('adds spaces between CJK and latin/digits', () => {
    const { cleaned, rules } = cleanTypography('记者昨日在北京采访了CEO。', {
      ...baseOptions,
      spacing: true
    });
    expect(cleaned).toBe('记者昨日在北京采访了 CEO。');
    expect(rules[0].label).toBe('中英文/数字之间加空格');
  });

  it('does not touch numbers inside latin words', () => {
    const { cleaned } = cleanTypography('售价V2版399元', {
      ...baseOptions,
      spacing: true
    });
    expect(cleaned).toBe('售价 V2 版 399 元');
  });

  it('converts half-width punctuation after CJK only and keeps file extensions', () => {
    const { cleaned } = cleanTypography(
      '他说:今天3.14是好日子!附件见报告.pdf',
      {
        ...baseOptions,
        punctuation: true
      }
    );
    expect(cleaned).toBe('他说：今天3.14是好日子！附件见报告.pdf');
  });

  it('normalizes ellipsis', () => {
    const { cleaned } = cleanTypography('然后呢...这真是……离谱。。。', {
      ...baseOptions,
      ellipsis: true
    });
    expect(cleaned).toBe('然后呢……这真是……离谱……');
  });

  it('collapses repeated punctuation', () => {
    const { cleaned } = cleanTypography('真的吗???太好了!!!', {
      ...baseOptions,
      punctuation: true,
      dedupePunct: true
    });
    expect(cleaned).toBe('真的吗？太好了！');
  });

  it('removes invisible characters', () => {
    const { cleaned, rules } = cleanTypography('秘密​合同﻿条款', {
      ...baseOptions,
      invisible: true
    });
    expect(cleaned).toBe('秘密合同条款');
    expect(rules[0].label).toBe('清除零宽字符等不可见字符');
    expect(rules[0].count).toBe(2);
  });

  it('trims line edges and collapses blank lines', () => {
    const { cleaned } = cleanTypography('  第一行  \n\n\n\n第二行　', {
      ...baseOptions,
      trimLines: true,
      blankLines: true
    });
    expect(cleaned).toBe('第一行\n\n第二行');
  });

  it('unifies quotes to corner style', () => {
    const { cleaned } = cleanTypography('这是"引号"和「直角」测试', {
      ...baseOptions,
      quotes: 'corner'
    });
    expect(cleaned).toBe('这是「引号」和「直角」测试');
  });

  it('unifies quotes to curly style', () => {
    const { cleaned } = cleanTypography("「直角」和'单引'", {
      ...baseOptions,
      quotes: 'curly'
    });
    expect(cleaned).toBe('“直角”和‘单引’');
  });

  it('runs the full pipeline and formats a report', () => {
    const { cleaned, rules } = cleanTypography(
      '  调研显示:75%的用户选择了"满意"...\n\n\n\n结论:约8成受访者认可!!!  ',
      {
        ...baseOptions,
        spacing: true,
        punctuation: true,
        ellipsis: true,
        dedupePunct: true,
        trimLines: true,
        blankLines: true,
        quotes: 'corner',
        showReport: true
      }
    );
    expect(cleaned).toBe(
      '调研显示：75%的用户选择了「满意」……\n\n结论：约 8 成受访者认可！'
    );
    expect(rules.length).toBeGreaterThanOrEqual(5);
    const report = formatReport(rules);
    expect(report).toContain('条规则生效');
    expect(report).toContain('中英文/数字之间加空格');
  });

  it('returns unchanged text with empty rules for clean input', () => {
    const { cleaned, rules } = cleanTypography('规范文本。', baseOptions);
    expect(cleaned).toBe('规范文本。');
    expect(rules).toHaveLength(0);
    expect(formatReport(rules)).toContain('未做任何修改');
  });
});
