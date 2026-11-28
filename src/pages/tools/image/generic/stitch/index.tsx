import { Box } from '@mui/material';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as Yup from 'yup';
import ToolMultiImageInput, {
  MultiImageInput
} from '@components/input/ToolMultipleImageInput';
import ToolFileResult from '@components/result/ToolFileResult';
import { GetGroupsType } from '@components/options/ToolOptions';
import TextFieldWithDesc from '@components/options/TextFieldWithDesc';
import SelectWithDesc from '@components/options/SelectWithDesc';
import SimpleRadio from '@components/options/SimpleRadio';
import ToolContent from '@components/ToolContent';
import { ToolComponentProps } from '@tools/defineTool';
import { debounce } from 'lodash';
import { InitialValuesType } from './types';
import { stitchImages } from './service';

const initialValues: InitialValuesType = {
  direction: 'vertical',
  widthMode: 'first',
  customWidth: '1080',
  gap: '0',
  background: '#ffffff'
};

const validationSchema = Yup.object({
  customWidth: Yup.number().min(1, '至少 1 像素').required('必填'),
  gap: Yup.number().min(0, '间距不能为负').required('必填')
});

export default function Stitch({ title }: ToolComponentProps) {
  const [input, setInput] = useState<MultiImageInput[]>([]);
  const [result, setResult] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string>('');
  const requestIdRef = useRef(0);

  const debouncedCompute = useMemo(
    () =>
      debounce(
        async (
          optionsValues: InitialValuesType,
          filesInput: MultiImageInput[]
        ) => {
          const reqId = ++requestIdRef.current;
          if (!filesInput || filesInput.length < 2) {
            setResult(null);
            setIsProcessing(false);
            setError(filesInput?.length === 1 ? '再添加一张图片即可拼接' : '');
            return;
          }
          setIsProcessing(true);
          setError('');
          try {
            const files = [...filesInput]
              .sort((a, b) => a.order - b.order)
              .map((item) => item.file);
            const stitched = await stitchImages(files, optionsValues);
            if (reqId !== requestIdRef.current) return;
            setResult(stitched);
          } catch (err) {
            if (reqId !== requestIdRef.current) return;
            setResult(null);
            setError(err instanceof Error ? err.message : '拼接失败');
          } finally {
            if (reqId === requestIdRef.current) {
              setIsProcessing(false);
            }
          }
        },
        600
      ),
    []
  );

  useEffect(() => {
    return () => {
      requestIdRef.current += 1;
      debouncedCompute.cancel();
    };
  }, [debouncedCompute]);

  const getGroups: GetGroupsType<InitialValuesType> = ({
    values,
    updateField
  }) => [
    {
      title: '拼接方向',
      component: (
        <Box>
          <SimpleRadio
            onClick={() => updateField('direction', 'vertical')}
            checked={values.direction === 'vertical'}
            description="从上到下堆叠，适合聊天记录、截图合集"
            title="纵向长图"
          />
          <SimpleRadio
            onClick={() => updateField('direction', 'horizontal')}
            checked={values.direction === 'horizontal'}
            description="从左到右排列，适合对比图、横幅"
            title="横向长图"
          />
        </Box>
      )
    },
    {
      title: '对齐尺寸',
      component: (
        <Box>
          <Box mb={1} fontSize={12} color="text.secondary">
            各图片会等比缩放到统一宽度（横向时为统一高度）再拼接
          </Box>
          <SelectWithDesc
            selected={values.widthMode}
            onChange={(val) => updateField('widthMode', val)}
            description="以哪张图的尺寸为基准"
            options={[
              { value: 'first', label: '第一张图' },
              { value: 'min', label: '最窄（最小的一张）' },
              { value: 'max', label: '最宽（最大的一张）' },
              { value: 'custom', label: '自定义宽度' }
            ]}
          />
          {values.widthMode === 'custom' && (
            <TextFieldWithDesc
              value={values.customWidth}
              onOwnChange={(val) => updateField('customWidth', val)}
              description="目标宽度（像素）"
              inputProps={{ type: 'number', min: 1 }}
            />
          )}
        </Box>
      )
    },
    {
      title: '间距与底色',
      component: (
        <Box>
          <TextFieldWithDesc
            value={values.gap}
            onOwnChange={(val) => updateField('gap', val)}
            description="图片之间的间距（像素，0 为无缝）"
            inputProps={{ type: 'number', min: 0 }}
          />
          <TextFieldWithDesc
            value={values.background}
            onOwnChange={(val) => updateField('background', val)}
            description="间距处的底色（十六进制，如 #ffffff）"
          />
        </Box>
      )
    }
  ];

  return (
    <ToolContent
      title={title}
      initialValues={initialValues}
      getGroups={getGroups}
      compute={debouncedCompute}
      input={input}
      validationSchema={validationSchema}
      inputComponent={
        <ToolMultiImageInput
          value={input}
          onChange={setInput}
          accept={['image/*']}
          type="image"
          title="输入图片（按添加顺序拼接）"
        />
      }
      resultComponent={
        <Box>
          {error && (
            <Box mb={1} fontSize={13} color="warning.main">
              {error}
            </Box>
          )}
          <ToolFileResult
            title="拼接结果"
            extension="png"
            value={result}
            loading={isProcessing}
            loadingText="正在拼接长图…"
          />
        </Box>
      }
      toolInfo={{
        title: '长图拼接',
        description:
          '把多张图片按顺序拼成一张长图，适合聊天记录、多屏截图、对比图等场景。支持纵向/横向拼接、按第一张/最窄/最宽/自定义宽度对齐、自定义间距与底色。全部处理在浏览器本地完成，图片不会上传。'
      }}
    />
  );
}
