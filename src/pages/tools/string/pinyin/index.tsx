import { Box } from '@mui/material';
import { useState } from 'react';
import ToolTextResult from '@components/result/ToolTextResult';
import { GetGroupsType } from '@components/options/ToolOptions';
import { convertToPinyin } from './service';
import ToolTextInput from '@components/input/ToolTextInput';
import { InitialValuesType } from './types';
import ToolContent from '@components/ToolContent';
import { CardExampleType } from '@components/examples/ToolExamples';
import { ToolComponentProps } from '@tools/defineTool';
import SelectWithDesc from '@components/options/SelectWithDesc';

const initialValues: InitialValuesType = {
  toneType: 'symbol',
  format: 'annotate'
};

const exampleCards: CardExampleType<InitialValuesType>[] = [
  {
    title: '逐行对照注音',
    description: '每一行原文下方附拼音行，适合播音稿、朗读稿校对。',
    sampleText: '蚌埠住了\n长治久安',
    sampleResult: `蚌埠住了
bèng bù zhù le

长治久安
cháng zhì jiǔ ān`,
    sampleOptions: initialValues
  },
  {
    title: '网页注音 HTML',
    description:
      '生成带 ruby 注音标签的 HTML，可直接用于网页或公众号源码模式。',
    sampleText: '汉语',
    sampleResult:
      '<span class="py-result-item"><ruby><span class="py-chinese-item">汉</span><rp>(</rp><rt class="py-pinyin-item">hàn</rt><rp>)</rp></ruby>…',
    sampleOptions: { ...initialValues, format: 'html' }
  }
];

export default function Pinyin({ title }: ToolComponentProps) {
  const [input, setInput] = useState<string>('');
  const [result, setResult] = useState<string>('');

  const compute = (optionsValues: InitialValuesType, input: any) => {
    if (!input) {
      setResult('');
      return;
    }
    setResult(convertToPinyin(input, optionsValues));
  };

  const getGroups: GetGroupsType<InitialValuesType> = ({
    values,
    updateField
  }) => [
    {
      title: '注音设置',
      component: (
        <Box>
          <SelectWithDesc
            selected={values.format}
            options={[
              { label: '逐行对照（原文 + 拼音行）', value: 'annotate' },
              { label: '仅拼音（整段）', value: 'inline' },
              { label: '网页注音 HTML（ruby 标签）', value: 'html' }
            ]}
            onChange={(val) => updateField('format', val)}
            description="对照模式适合校对朗读稿；HTML 模式可粘贴到公众号编辑器源码里显示注音"
          />
          <SelectWithDesc
            selected={values.toneType}
            options={[
              { label: '声调符号（mā má mǎ mà）', value: 'symbol' },
              { label: '声调数字（ma1 ma2 ma3 ma4）', value: 'num' },
              { label: '无声调（ma）', value: 'none' }
            ]}
            onChange={(val) => updateField('toneType', val)}
            description="自动识别多音字，如“睡着了 → shuì zháo le”"
          />
        </Box>
      )
    }
  ];

  const renderCustomInput = () => (
    <ToolTextInput
      title="输入汉字文本"
      placeholder="粘贴需要标注拼音的文本，每行一段"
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
      resultComponent={<ToolTextResult title="注音结果" value={result} />}
      toolInfo={{
        title: '拼音标注',
        description:
          '为汉字文本添加拼音，支持逐行对照、纯拼音和网页 ruby 注音三种输出，自动识别多音字。基于开源词库在浏览器本地转换，文本不会上传。'
      }}
    />
  );
}
