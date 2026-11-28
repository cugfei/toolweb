import { InitialValuesType } from './types';

// 多数主流浏览器对单个 Canvas 的边长上限在 16384px 左右、像素总量上限约 268M
const MAX_CANVAS_SIDE = 16384;
const MAX_CANVAS_PIXELS = 120_000_000;

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const blobURL = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(blobURL);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(blobURL);
      reject(new Error(`图片加载失败：${file.name}`));
    };
    img.src = blobURL;
  });
}

/**
 * 把多张图片拼成一张长图。
 * - vertical：从上到下堆叠，各图缩放到统一宽度（widthMode 决定目标宽度）
 * - horizontal：从左到右排列，各图缩放到统一高度（与宽度规则同理）
 * - gap 为图与图之间的像素间距，用背景色填充
 */
export async function stitchImages(
  files: File[],
  options: InitialValuesType
): Promise<File> {
  if (files.length < 2) throw new Error('至少需要两张图片');

  const images = await Promise.all(files.map(loadImage));
  const { direction, widthMode, gap } = options;
  const gapPx = Math.max(0, parseInt(gap, 10) || 0);
  const isVertical = direction === 'vertical';

  const sizes = images.map((img) => ({
    width: img.width,
    height: img.height
  }));

  let target: number;
  if (widthMode === 'custom') {
    target = Math.max(1, parseInt(options.customWidth, 10) || 1080);
  } else if (widthMode === 'min') {
    target = Math.min(...sizes.map((s) => (isVertical ? s.width : s.height)));
  } else if (widthMode === 'max') {
    target = Math.max(...sizes.map((s) => (isVertical ? s.width : s.height)));
  } else {
    target = isVertical ? sizes[0].width : sizes[0].height;
  }

  // 每张图按统一基准等比缩放后的尺寸
  const scaled = sizes.map((s) => {
    if (isVertical) {
      const width = target;
      const height = Math.max(1, Math.round((s.height / s.width) * width));
      return { width, height };
    }
    const height = target;
    const width = Math.max(1, Math.round((s.width / s.height) * height));
    return { width, height };
  });

  const totalWidth = isVertical
    ? target
    : scaled.reduce((sum, s) => sum + s.width, 0) + gapPx * (scaled.length - 1);
  const totalHeight = isVertical
    ? scaled.reduce((sum, s) => sum + s.height, 0) + gapPx * (scaled.length - 1)
    : target;

  if (
    totalWidth > MAX_CANVAS_SIDE ||
    totalHeight > MAX_CANVAS_SIDE ||
    totalWidth * totalHeight > MAX_CANVAS_PIXELS
  ) {
    throw new Error(
      `拼接后尺寸（${totalWidth}×${totalHeight}）超出浏览器画布上限，请在“对齐尺寸”中选择“自定义宽度”调小输出尺寸（例如 1080）`
    );
  }

  const canvas = document.createElement('canvas');
  canvas.width = totalWidth;
  canvas.height = totalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('无法创建画布');
  ctx.fillStyle = options.background || '#ffffff';
  ctx.fillRect(0, 0, totalWidth, totalHeight);

  let offset = 0;
  for (let i = 0; i < images.length; i++) {
    const s = scaled[i];
    if (isVertical) {
      ctx.drawImage(images[i], 0, offset, s.width, s.height);
      offset += s.height + gapPx;
    } else {
      ctx.drawImage(images[i], offset, 0, s.width, s.height);
      offset += s.width + gapPx;
    }
  }

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/png')
  );
  if (!blob) throw new Error('画布导出失败，请尝试调小输出尺寸');
  return new File([blob], '拼接长图.png', { type: 'image/png' });
}
