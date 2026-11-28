import { Box } from '@mui/material';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as Yup from 'yup';
import ToolImageInput from '@components/input/ToolImageInput';
import ToolMultiFileResult from '@components/result/ToolMultiFileResult';
import { GetGroupsType } from '@components/options/ToolOptions';
import TextFieldWithDesc from '@components/options/TextFieldWithDesc';
import CheckboxWithDesc from '@components/options/CheckboxWithDesc';
import ToolContent from '@components/ToolContent';
import { ToolComponentProps } from '@tools/defineTool';
import { debounce } from 'lodash';
import { InitialValuesType, GRID_LIMITS } from './types';
import { splitToGrid, zipTiles } from './service';

const initialValues: InitialValuesType = {
  rows: '3',
  cols: '3',
  centerSquare: true
};

const validationSchema = Yup.object({
  rows: Yup.number()
    .min(GRID_LIMITS.min, `至少 ${GRID_LIMITS.min} 行`)
    .max(GRID_LIMITS.max, `最多 ${GRID_LIMITS.max} 行`)
    .required('必填'),
  cols: Yup.number()
    .min(GRID_LIMITS.min, `至少 ${GRID_LIMITS.min} 列`)
    .max(GRID_LIMITS.max, `最多 ${GRID_LIMITS.max} 列`)
    .required('必填')
});

const clampGrid = (raw: string): number => {
  const parsed = parseInt(raw, 10);
  if (!Number.isFinite(parsed)) return 3;
  return Math.min(GRID_LIMITS.max, Math.max(GRID_LIMITS.min, parsed));
};

export default function GridSplit({ title }: ToolComponentProps) {
  const [input, setInput] = useState<File | null>(null);
  const [tiles, setTiles] = useState<File[]>([]);
  const [zip, setZip] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const requestIdRef = useRef(0);

  const debouncedCompute = useMemo(
    () =>
      debounce(async (optionsValues: InitialValuesType, file: File | null) => {
        const reqId = ++requestIdRef.current;
        if (!file) {
          setTiles([]);
          setZip(null);
          setIsProcessing(false);
          return;
        }
        setIsProcessing(true);
        try {
          const rows = clampGrid(optionsValues.rows);
          const cols = clampGrid(optionsValues.cols);
          const result = await splitToGrid(file, {
            rows,
            cols,
            centerSquare: optionsValues.centerSquare
          });
          if (reqId !== requestIdRef.current) return;
          const archive = await zipTiles(result, '九宫格切图');
          if (reqId !== requestIdRef.current) return;
          setTiles(result);
          setZip(archive);
        } finally {
          if (reqId === requestIdRef.current) {
            setIsProcessing(false);
          }
        }
      }, 500),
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
      title: '切图参数',
      component: (
        <Box>
          <Box mb={1} fontSize={12} color="text.secondary">
            适合发朋友圈九宫格、微博配图；图片较大时切出的每块仍保持清晰
          </Box>
          <TextFieldWithDesc
            value={values.cols}
            onOwnChange={(val) => updateField('cols', val)}
            description={`横向块数（1–${GRID_LIMITS.max}）`}
            inputProps={{
              'data-testid': 'grid-cols-input',
              type: 'number',
              min: GRID_LIMITS.min,
              max: GRID_LIMITS.max
            }}
          />
          <TextFieldWithDesc
            value={values.rows}
            onOwnChange={(val) => updateField('rows', val)}
            description={`纵向块数（1–${GRID_LIMITS.max}）`}
            inputProps={{
              'data-testid': 'grid-rows-input',
              type: 'number',
              min: GRID_LIMITS.min,
              max: GRID_LIMITS.max
            }}
          />
          <CheckboxWithDesc
            checked={values.centerSquare}
            onChange={(val) => updateField('centerSquare', val)}
            description="先居中裁出最大正方形再切图，发朋友圈不会变形；关闭则按原图比例直接等分"
            title="居中裁正方形"
          />
        </Box>
      )
    }
  ];

  const baseName = input ? input.name.replace(/\.[^/.]+$/, '') : '图片';

  return (
    <ToolContent
      title={title}
      initialValues={initialValues}
      getGroups={getGroups}
      compute={debouncedCompute}
      input={input}
      validationSchema={validationSchema}
      inputComponent={
        <ToolImageInput
          value={input}
          onChange={(file) => setInput(file)}
          accept={['image/*']}
          title="输入图片"
        />
      }
      resultComponent={
        <ToolMultiFileResult
          title={`切图结果${tiles.length ? `（${tiles.length} 块）` : ''}`}
          value={tiles}
          zipFile={zip}
          loading={isProcessing}
          loadingText={`正在切图 ${baseName}…`}
        />
      }
      toolInfo={{
        title: '九宫格切图',
        description:
          '把一张图片等分成 3×3（可自定义行列数）的多块小图，用于朋友圈九宫格、微博组图等场景。可选先居中裁出正方形再切，切出的每块自动编号（11、12…或 r1c1），支持打包成 zip 一键下载。全部处理在浏览器本地完成，图片不会上传。'
      }}
    />
  );
}
