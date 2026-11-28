import { Box } from '@mui/material';
import { useState } from 'react';
import ToolTextResult from '@components/result/ToolTextResult';
import { GetGroupsType } from '@components/options/ToolOptions';
import { checkSensitiveWords } from './service';
import ToolTextInput from '@components/input/ToolTextInput';
import { InitialValuesType } from './types';
import ToolContent from '@components/ToolContent';
import { CardExampleType } from '@components/examples/ToolExamples';
import { ToolComponentProps } from '@tools/defineTool';
import TextFieldWithDesc from '@components/options/TextFieldWithDesc';
import CheckboxWithDesc from '@components/options/CheckboxWithDesc';

const initialValues: InitialValuesType = {
  adLaw: true,
  ads: true,
  politics: true,
  porn: true,
  violence: true,
  cult: true,
  abuse: true,
  customWords: '',
  showFiltered: true
};

const exampleCards: CardExampleType<InitialValuesType>[] = [
  {
    title: '产品推广文案体检',
    description: '检测文案中的广告法极限词，避免违反《广告法》绝对化用语禁令。',
    sampleText:
      '本公司推出的全新智能水杯，采用最先进的恒温技术，是行业第一的领军品牌，纯天然无副作用，100%有效，买过都说好。',
    sampleResult: `检测完成：命中 5 处，涉及 5 个词

【广告法极限词】共 5 处
  · 最先进
  · 行业第一
  · 领军品牌
  · 纯天然
  · 无副作用

――― 掩码替换后文本 ―――
本公司推出的全新智能水杯，采用***的恒温技术，是****的****，*******，100%有效，买过都说好。`,
    sampleOptions: initialValues
  },
  {
    title: '自定义词库检测',
    description:
      '除了内置词库，还可以添加自定义敏感词（如内部代号、项目名等）。',
    sampleText: '天琴计划将于下月启动，请相关部门做好保密工作。',
    sampleResult: `检测完成：命中 1 处，涉及 1 个词

【自定义词库】共 1 处
  · 天琴计划`,
    sampleOptions: {
      ...initialValues,
      customWords: '天琴计划',
      showFiltered: false
    }
  }
];

export default function SensitiveCheck({ title }: ToolComponentProps) {
  const [input, setInput] = useState<string>('');
  const [result, setResult] = useState<string>('');

  const compute = (optionsValues: InitialValuesType, input: any) => {
    if (!input) {
      setResult('');
      return;
    }
    const { report, filtered, totalHits } = checkSensitiveWords(
      input,
      optionsValues
    );
    if (optionsValues.showFiltered && totalHits > 0) {
      setResult(`${report}\n\n――― 掩码替换后文本 ―――\n${filtered}`);
    } else {
      setResult(report);
    }
  };

  const getGroups: GetGroupsType<InitialValuesType> = ({
    values,
    updateField
  }) => [
    {
      title: '检测词库',
      component: (
        <Box>
          <CheckboxWithDesc
            checked={values.adLaw}
            onChange={(val) => updateField('adLaw', val)}
            description="《广告法》绝对化用语与虚假承诺用语，如“最”“第一”“国家级”“纯天然无副作用”等"
            title="广告法极限词"
          />
          <CheckboxWithDesc
            checked={values.politics}
            onChange={(val) => updateField('politics', val)}
            description="政治敏感类词汇"
            title="政治类"
          />
          <CheckboxWithDesc
            checked={values.ads}
            onChange={(val) => updateField('ads', val)}
            description="兼职代购、引流导流等推广类词汇"
            title="广告引流词"
          />
          <CheckboxWithDesc
            checked={values.porn}
            onChange={(val) => updateField('porn', val)}
            description="色情低俗类词汇"
            title="色情类"
          />
          <CheckboxWithDesc
            checked={values.violence}
            onChange={(val) => updateField('violence', val)}
            description="暴力恐怖类词汇"
            title="暴力类"
          />
          <CheckboxWithDesc
            checked={values.cult}
            onChange={(val) => updateField('cult', val)}
            description="邪教迷信类词汇"
            title="邪教类"
          />
          <CheckboxWithDesc
            checked={values.abuse}
            onChange={(val) => updateField('abuse', val)}
            description="辱骂攻击类词汇"
            title="辱骂类"
          />
          <TextFieldWithDesc
            value={values.customWords}
            onOwnChange={(val) => updateField('customWords', val)}
            description="自定义敏感词，用逗号、顿号或换行分隔"
            placeholder="词1，词2，词3"
          />
          <CheckboxWithDesc
            checked={values.showFiltered}
            onChange={(val) => updateField('showFiltered', val)}
            description="在结果末尾附带星号掩码替换后的文本，方便直接复制使用"
            title="输出替换后文本"
          />
        </Box>
      )
    }
  ];

  const renderCustomInput = () => (
    <ToolTextInput
      title="输入待检测文本"
      placeholder="粘贴稿件、标题或文案，输入后自动检测"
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
      resultComponent={<ToolTextResult title="检测结果" value={result} />}
      toolInfo={{
        title: '敏感词 / 违禁词检测',
        description:
          '检测文本中的广告法极限词、广告引流词、政治、色情、暴力、邪教、辱骂等类别的敏感词，支持自定义词库。全部检测在浏览器本地完成，文本不会上传到任何服务器。词库仅供参考，最终发布前请以人工审核为准。'
      }}
    />
  );
}
