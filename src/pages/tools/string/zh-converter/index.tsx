import { Box } from '@mui/material';
import { useState } from 'react';
import ToolTextResult from '@components/result/ToolTextResult';
import { GetGroupsType } from '@components/options/ToolOptions';
import { convertChinese } from './service';
import ToolTextInput from '@components/input/ToolTextInput';
import { InitialValuesType } from './types';
import ToolContent from '@components/ToolContent';
import { CardExampleType } from '@components/examples/ToolExamples';
import { ToolComponentProps } from '@tools/defineTool';
import SimpleRadio from '@components/options/SimpleRadio';

const initialValues: InitialValuesType = {
  variant: 's2t'
};

const exampleCards: CardExampleType<InitialValuesType>[] = [
  {
    title: '简体 → 台湾正体',
    description: '按台湾用字标准转换：里面→裡面、于是→於是。',
    sampleText: '里面，于是，潜水艇',
    sampleResult: '裡面，於是，潛水艇',
    sampleOptions: { ...initialValues, variant: 's2tw' }
  },
  {
    title: '台湾正体 → 简体',
    description: '词汇同步转换：軟體→软体、滑鼠→鼠标、記憶體→记忆体。',
    sampleText: '軟體，滑鼠，記憶體',
    sampleResult: '软体，滑鼠，记忆体',
    sampleOptions: { ...initialValues, variant: 'tw2s' }
  },
  {
    title: '繁体 → 简体（通用）',
    description: '通用繁体中文转为简体中文。',
    sampleText: '漢語繁簡轉換測試。',
    sampleResult: '汉语繁简转换测试。',
    sampleOptions: { ...initialValues, variant: 't2s' }
  }
];

const variantOptions: {
  value: InitialValuesType['variant'];
  title: string;
  description: string;
}[] = [
  {
    value: 's2t',
    title: '简体 → 繁体（通用）',
    description: '单字级转换，如 里面→裏面、软件→軟件'
  },
  {
    value: 's2tw',
    title: '简体 → 台湾正体',
    description: '按台湾用字标准，如 里面→裡面、于是→於是'
  },
  {
    value: 's2hk',
    title: '简体 → 香港繁体',
    description: '按香港用字标准，如 内存→內存、鼠标→鼠標'
  },
  {
    value: 't2s',
    title: '繁体 → 简体（通用）',
    description: '繁体中文转为简体中文'
  },
  {
    value: 'tw2s',
    title: '台湾正体 → 简体',
    description: '词汇同步转换，如 軟體→软体、滑鼠→鼠标、記憶體→记忆体'
  },
  {
    value: 'hk2s',
    title: '香港繁体 → 简体',
    description: '香港用词转大陆习惯'
  }
];

export default function ZhConverter({ title }: ToolComponentProps) {
  const [input, setInput] = useState<string>('');
  const [result, setResult] = useState<string>('');

  const compute = (optionsValues: InitialValuesType, input: any) => {
    if (!input) {
      setResult('');
      return;
    }
    setResult(convertChinese(input, optionsValues.variant));
  };

  const getGroups: GetGroupsType<InitialValuesType> = ({
    values,
    updateField
  }) => [
    {
      title: '转换方向',
      component: (
        <Box>
          {variantOptions.map((option) => (
            <SimpleRadio
              key={option.value}
              onClick={() => updateField('variant', option.value)}
              checked={values.variant === option.value}
              description={option.description}
              title={option.title}
            />
          ))}
        </Box>
      )
    }
  ];

  const renderCustomInput = () => (
    <ToolTextInput
      title="输入中文文本"
      placeholder="粘贴需要转换的文本"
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
      resultComponent={<ToolTextResult title="转换结果" value={result} />}
      toolInfo={{
        title: '繁简转换',
        description:
          '基于 OpenCC 词库的中文繁简转换，支持通用繁体、台湾正体、香港繁体之间的互转。繁转简时自动处理地区用词（軟體→软体、滑鼠→鼠标），词典内置在浏览器本地运行，文本不会上传。'
      }}
    />
  );
}
