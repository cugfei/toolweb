import { Box } from '@mui/material';
import { useState } from 'react';
import ToolTextResult from '@components/result/ToolTextResult';
import { GetGroupsType } from '@components/options/ToolOptions';
import { cleanTypography, formatReport } from './service';
import ToolTextInput from '@components/input/ToolTextInput';
import { InitialValuesType, QuoteStyle } from './types';
import ToolContent from '@components/ToolContent';
import { CardExampleType } from '@components/examples/ToolExamples';
import { ToolComponentProps } from '@tools/defineTool';
import TextFieldWithDesc from '@components/options/TextFieldWithDesc';
import CheckboxWithDesc from '@components/options/CheckboxWithDesc';
import SelectWithDesc from '@components/options/SelectWithDesc';

const initialValues: InitialValuesType = {
  spacing: true,
  punctuation: true,
  ellipsis: true,
  dedupePunct: true,
  invisible: true,
  trimLines: true,
  blankLines: true,
  quotes: 'keep',
  showReport: true
};

const exampleCards: CardExampleType<InitialValuesType>[] = [
  {
    title: '新闻稿标点体检',
    description: '半角标点、中英文空格、连续感叹号一次性规范。',
    sampleText:
      '本报讯昨天下午3点,市政府召开了新闻发布会。会上强调,将进一步优化营商环境​,持续激发市场活力!!!',
    sampleResult: `本报讯昨天下午 3 点，市政府召开了新闻发布会。会上强调，将进一步优化营商环境，持续激发市场活力！

――― 处理报告 ―――
共 4 条规则生效：
  · 清除零宽字符等不可见字符：1 处
  · 中英文/数字之间加空格：2 处
  · 半角标点转全角：6 处
  · 压缩连续标点：1 处`,
    sampleOptions: initialValues
  },
  {
    title: '引号统一 + 空行清理',
    description: '直引号统一为直角引号「」，压缩多余空行。',
    sampleText: '他从口袋里掏出一个"神秘"盒子,打开一看……里面竟然是空的。',
    sampleResult: `他从口袋里掏出一个「神秘」盒子，打开一看……里面竟然是空的。

――― 处理报告 ―――
共 2 条规则生效：
  · 半角标点转全角：1 处
  · 引号统一为「」：2 处`,
    sampleOptions: { ...initialValues, quotes: 'corner' }
  }
];

export default function CnTypography({ title }: ToolComponentProps) {
  const [input, setInput] = useState<string>('');
  const [result, setResult] = useState<string>('');

  const compute = (optionsValues: InitialValuesType, input: any) => {
    if (!input) return;
    const { cleaned, rules } = cleanTypography(input, optionsValues);
    if (optionsValues.showReport) {
      setResult(`${cleaned}\n\n――― 处理报告 ―――\n${formatReport(rules)}`);
    } else {
      setResult(cleaned);
    }
  };

  const getGroups: GetGroupsType<InitialValuesType> = ({
    values,
    updateField
  }) => [
    {
      title: '清洗规则',
      component: (
        <Box>
          <CheckboxWithDesc
            checked={values.spacing}
            onChange={(val) => updateField('spacing', val)}
            description="汉字与英文、数字之间插入空格（盘古之白），阅读更舒适"
            title="中英文之间加空格"
          />
          <CheckboxWithDesc
            checked={values.punctuation}
            onChange={(val) => updateField('punctuation', val)}
            description="中文后面的 , . ! ? : ; 转为 ，。！？：；；不影响 3.14、1,000 这类数字"
            title="半角标点转全角"
          />
          <CheckboxWithDesc
            checked={values.ellipsis}
            onChange={(val) => updateField('ellipsis', val)}
            description="... 和 。。。 统一为规范的 ……"
            title="省略号规范"
          />
          <CheckboxWithDesc
            checked={values.dedupePunct}
            onChange={(val) => updateField('dedupePunct', val)}
            description="！！！、？？？、，，压缩为一个"
            title="压缩连续标点"
          />
          <CheckboxWithDesc
            checked={values.invisible}
            onChange={(val) => updateField('invisible', val)}
            description="删除零宽空格、零宽连接符、BOM 等复制网页时带入的隐藏字符，避免排版异常或关键词检查失效"
            title="清除不可见字符"
          />
          <CheckboxWithDesc
            checked={values.trimLines}
            onChange={(val) => updateField('trimLines', val)}
            description="删除每行开头和结尾的空格（含全角空格）"
            title="清理行首尾空格"
          />
          <CheckboxWithDesc
            checked={values.blankLines}
            onChange={(val) => updateField('blankLines', val)}
            description="连续多个空行压缩为一个空行"
            title="压缩连续空行"
          />
          <SelectWithDesc
            selected={values.quotes}
            onChange={(val) => updateField('quotes', val)}
            description={'统一引号风格；直引号 " 按出现顺序配对判断开闭'}
            options={[
              { value: 'keep', label: '保持原样' },
              { value: 'corner', label: '统一为直角引号「」' },
              { value: 'curly', label: '统一为弯引号“”' }
            ]}
          />
          <CheckboxWithDesc
            checked={values.showReport}
            onChange={(val) => updateField('showReport', val)}
            description="在结果末尾附上每条规则的命中数，方便核对"
            title="输出处理报告"
          />
        </Box>
      )
    }
  ];

  const renderCustomInput = () => (
    <ToolTextInput
      title="输入待清洗文本"
      placeholder="粘贴稿件文本，点击“执行”开始清洗"
      value={input}
      onChange={setInput}
    />
  );

  return (
    <ToolContent
      title={title}
      initialValues={initialValues}
      getGroups={getGroups}
      compute={compute}
      input={input}
      setInput={setInput}
      renderCustomInput={renderCustomInput}
      exampleCards={exampleCards}
      resultComponent={<ToolTextResult title="清洗结果" value={result} />}
      toolInfo={{
        title: '中文排版清洗',
        description:
          '一键规范中文稿件的常见排版问题：中英文之间加空格、半角标点转全角、省略号规范为……、压缩连续标点与空行、清除零宽字符等不可见字符、统一引号风格。每条规则可单独开关，并输出处理报告供核对。全部处理在浏览器本地完成，文本不会上传。'
      }}
    />
  );
}
