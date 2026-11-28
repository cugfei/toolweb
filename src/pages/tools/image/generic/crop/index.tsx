import { Box } from '@mui/material';
import React, { useEffect, useState } from 'react';
import * as Yup from 'yup';
import ToolImageInput from '@components/input/ToolImageInput';
import ToolFileResult from '@components/result/ToolFileResult';
import { GetGroupsType, UpdateField } from '@components/options/ToolOptions';
import TextFieldWithDesc from '@components/options/TextFieldWithDesc';
import ToolContent from '@components/ToolContent';
import { ToolComponentProps } from '@tools/defineTool';
import SimpleRadio from '@components/options/SimpleRadio';

const initialValues = {
  xPosition: '0',
  yPosition: '0',
  cropWidth: '100',
  cropHeight: '100',
  cropShape: 'rectangular' as 'rectangular' | 'circular'
};
type InitialValuesType = typeof initialValues;

/** 新媒体封面预设：名称 + 目标比例（用典型尺寸表达） */
const COVER_PRESETS: {
  name: string;
  description: string;
  width: number;
  height: number;
}[] = [
  {
    name: '公众号头图 2.35:1',
    description: '900×383，公众号文章封面大图',
    width: 900,
    height: 383
  },
  {
    name: '方图 1:1',
    description: '1080×1080，公众号次图 / 小红书横图',
    width: 1080,
    height: 1080
  },
  {
    name: '小红书 3:4',
    description: '1080×1440，小红书图片推荐比例',
    width: 1080,
    height: 1440
  },
  {
    name: '横版 16:9',
    description: '1280×720，微博配图 / B站封面',
    width: 1280,
    height: 720
  },
  {
    name: '竖版 9:16',
    description: '1080×1920，视频号 / 抖音 / 快手封面',
    width: 1080,
    height: 1920
  }
];

const validationSchema = Yup.object({
  xPosition: Yup.number()
    .min(0, 'X position must be positive')
    .required('X position is required'),
  yPosition: Yup.number()
    .min(0, 'Y position must be positive')
    .required('Y position is required'),
  cropWidth: Yup.number()
    .min(1, 'Width must be at least 1px')
    .required('Width is required'),
  cropHeight: Yup.number()
    .min(1, 'Height must be at least 1px')
    .required('Height is required')
});

export default function CropImage({ title }: ToolComponentProps) {
  const [input, setInput] = useState<File | null>(null);
  const [result, setResult] = useState<File | null>(null);
  const [imageSize, setImageSize] = useState<{
    width: number;
    height: number;
  } | null>(null);

  // Track the loaded image dimensions so ratio presets can compute a
  // centered crop rectangle from the actual image size.
  useEffect(() => {
    if (!input) {
      setImageSize(null);
      return;
    }
    let cancelled = false;
    const blobURL = URL.createObjectURL(input);
    const img = new Image();
    img.onload = () => {
      if (!cancelled) {
        setImageSize({ width: img.width, height: img.height });
      }
      URL.revokeObjectURL(blobURL);
    };
    img.onerror = () => URL.revokeObjectURL(blobURL);
    img.src = blobURL;
    return () => {
      cancelled = true;
    };
  }, [input]);

  /** 取图片内能容纳的最大居中区域，并按预设比例换算成像素值 */
  const applyPreset = (
    preset: (typeof COVER_PRESETS)[number],
    updateField: UpdateField<InitialValuesType>
  ) => {
    if (!imageSize) return;
    const scale = Math.min(
      imageSize.width / preset.width,
      imageSize.height / preset.height
    );
    const width = Math.max(
      1,
      Math.min(Math.round(preset.width * scale), imageSize.width)
    );
    const height = Math.max(
      1,
      Math.min(Math.round(preset.height * scale), imageSize.height)
    );
    const x = Math.round((imageSize.width - width) / 2);
    const y = Math.round((imageSize.height - height) / 2);
    updateField('xPosition', String(Math.max(0, x)));
    updateField('yPosition', String(Math.max(0, y)));
    updateField('cropWidth', String(width));
    updateField('cropHeight', String(height));
  };

  const compute = (optionsValues: InitialValuesType, input: any) => {
    if (!input) return;

    const { xPosition, yPosition, cropWidth, cropHeight, cropShape } =
      optionsValues;
    const x = parseInt(xPosition);
    const y = parseInt(yPosition);
    const width = parseInt(cropWidth);
    const height = parseInt(cropHeight);
    const isCircular = cropShape === 'circular';

    const processImage = async (
      file: File,
      x: number,
      y: number,
      width: number,
      height: number,
      isCircular: boolean
    ) => {
      // Create source canvas
      const sourceCanvas = document.createElement('canvas');
      const sourceCtx = sourceCanvas.getContext('2d');
      if (sourceCtx == null) return;

      // Create destination canvas
      const destCanvas = document.createElement('canvas');
      const destCtx = destCanvas.getContext('2d');
      if (destCtx == null) return;

      // Load image
      const img = new Image();
      img.src = URL.createObjectURL(file);
      await img.decode();

      // Set source canvas dimensions
      sourceCanvas.width = img.width;
      sourceCanvas.height = img.height;

      // Draw original image on source canvas
      sourceCtx.drawImage(img, 0, 0);

      // Set destination canvas dimensions to crop size
      destCanvas.width = width;
      destCanvas.height = height;

      if (isCircular) {
        // For circular crop
        destCtx.beginPath();
        // Create a circle with center at half width/height and radius of half the smaller dimension
        const radius = Math.min(width, height) / 2;
        destCtx.arc(width / 2, height / 2, radius, 0, Math.PI * 2);
        destCtx.closePath();
        destCtx.clip();

        // Draw the cropped portion centered in the circle
        destCtx.drawImage(img, x, y, width, height, 0, 0, width, height);
      } else {
        // For rectangular crop, simply draw the specified region
        destCtx.drawImage(img, x, y, width, height, 0, 0, width, height);
      }

      // Convert canvas to blob and create file
      destCanvas.toBlob((blob) => {
        if (blob) {
          const newFile = new File([blob], file.name, {
            type: file.type
          });
          setResult(newFile);
        }
      }, file.type);
    };

    processImage(input, x, y, width, height, isCircular);
  };
  const handleCropChange =
    (values: InitialValuesType, updateField: UpdateField<InitialValuesType>) =>
    (
      position: { x: number; y: number },
      size: { width: number; height: number }
    ) => {
      updateField('xPosition', position.x.toString());
      updateField('yPosition', position.y.toString());
      updateField('cropWidth', size.width.toString());
      updateField('cropHeight', size.height.toString());
    };

  const getGroups: GetGroupsType<InitialValuesType> = ({
    values,
    updateField
  }) => [
    {
      title: '封面尺寸预设',
      component: (
        <Box>
          <Box mb={1} fontSize={12} color={'text.secondary'}>
            {imageSize
              ? `已加载图片 ${imageSize.width}×${imageSize.height}，点击预设自动框选最大居中区域`
              : '先导入图片后，点击预设即可按比例框选封面区域'}
          </Box>
          {COVER_PRESETS.map((preset) => (
            <SimpleRadio
              key={preset.name}
              onClick={() => applyPreset(preset, updateField)}
              checked={false}
              description={preset.description}
              title={preset.name}
            />
          ))}
        </Box>
      )
    },
    {
      title: 'Crop Position and Size',
      component: (
        <Box>
          <TextFieldWithDesc
            value={values.xPosition}
            onOwnChange={(val) => updateField('xPosition', val)}
            description={'X position (in pixels)'}
            inputProps={{
              'data-testid': 'x-position-input',
              type: 'number',
              min: 0
            }}
          />
          <TextFieldWithDesc
            value={values.yPosition}
            onOwnChange={(val) => updateField('yPosition', val)}
            description={'Y position (in pixels)'}
            inputProps={{
              'data-testid': 'y-position-input',
              type: 'number',
              min: 0
            }}
          />
          <TextFieldWithDesc
            value={values.cropWidth}
            onOwnChange={(val) => updateField('cropWidth', val)}
            description={'Crop width (in pixels)'}
            inputProps={{
              'data-testid': 'crop-width-input',
              type: 'number',
              min: 1
            }}
          />
          <TextFieldWithDesc
            value={values.cropHeight}
            onOwnChange={(val) => updateField('cropHeight', val)}
            description={'Crop height (in pixels)'}
            inputProps={{
              'data-testid': 'crop-height-input',
              type: 'number',
              min: 1
            }}
          />
        </Box>
      )
    },
    {
      title: 'Crop Shape',
      component: (
        <Box>
          <SimpleRadio
            onClick={() => updateField('cropShape', 'rectangular')}
            checked={values.cropShape == 'rectangular'}
            description={'Crop a rectangular fragment from an image.'}
            title={'Rectangular Crop Shape'}
          />
          <SimpleRadio
            onClick={() => updateField('cropShape', 'circular')}
            checked={values.cropShape == 'circular'}
            description={'Crop a circular fragment from an image.'}
            title={'Circular Crop Shape'}
          />
        </Box>
      )
    }
  ];
  const renderCustomInput = (
    values: InitialValuesType,
    updateField: UpdateField<InitialValuesType>
  ) => (
    <ToolImageInput
      value={input}
      onChange={setInput}
      accept={['image/*']}
      title={'Input image'}
      showCropOverlay={!!input}
      cropShape={values.cropShape as 'rectangular' | 'circular'}
      cropPosition={{
        x: parseInt(values.xPosition || '0'),
        y: parseInt(values.yPosition || '0')
      }}
      cropSize={{
        width: parseInt(values.cropWidth || '100'),
        height: parseInt(values.cropHeight || '100')
      }}
      onCropChange={handleCropChange(values, updateField)}
    />
  );
  return (
    <ToolContent
      title={title}
      initialValues={initialValues}
      getGroups={getGroups}
      compute={compute}
      input={input}
      validationSchema={validationSchema}
      renderCustomInput={renderCustomInput}
      resultComponent={
        <ToolFileResult title={'Cropped image'} value={result} />
      }
      toolInfo={{
        title: '裁剪图片',
        description:
          '按位置、尺寸和形状裁剪图片，内置新媒体封面尺寸预设（公众号头图 2.35:1、次图 1:1、小红书 3:4、微博 16:9、视频号 9:16），点击预设自动框选图片内最大的居中区域。所有处理在浏览器本地完成。'
      }}
    />
  );
}
