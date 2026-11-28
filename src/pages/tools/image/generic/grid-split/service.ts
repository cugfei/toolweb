import { GRID_LIMITS } from './types';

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
      reject(new Error('图片加载失败'));
    };
    img.src = blobURL;
  });
}

function canvasToPng(canvas: HTMLCanvasElement, name: string): Promise<File> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(new File([blob], name, { type: 'image/png' }));
      } else {
        reject(new Error('画布导出失败'));
      }
    }, 'image/png');
  });
}

/**
 * 把图片切成 rows × cols 的九宫格拼图。
 * centerSquare 为 true 时先居中裁出最大正方形再切（朋友圈九宫格习惯），
 * 否则按原图比例直接等分。
 */
export async function splitToGrid(
  file: File,
  options: { rows: number; cols: number; centerSquare: boolean }
): Promise<File[]> {
  const { rows, cols, centerSquare } = options;
  const img = await loadImage(file);

  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;
  if (centerSquare) {
    const side = Math.min(img.width, img.height);
    sx = Math.floor((img.width - side) / 2);
    sy = Math.floor((img.height - side) / 2);
    sw = side;
    sh = side;
  }

  // 余数像素丢弃，保证每块等大
  const tileW = Math.floor(sw / cols) || 1;
  const tileH = Math.floor(sh / rows) || 1;

  const base = file.name.replace(/\.[^/.]+$/, '');
  const tiles: File[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const canvas = document.createElement('canvas');
      canvas.width = tileW;
      canvas.height = tileH;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('无法创建画布');
      ctx.drawImage(
        img,
        sx + c * tileW,
        sy + r * tileH,
        tileW,
        tileH,
        0,
        0,
        tileW,
        tileH
      );
      const label =
        rows * cols === 9 ? `${r + 1}${c + 1}` : `r${r + 1}c${c + 1}`;
      tiles.push(await canvasToPng(canvas, `${base}_${label}.png`));
    }
  }
  return tiles;
}

/** 打包所有切图为 zip，供一键下载 */
export async function zipTiles(files: File[], name: string): Promise<File> {
  const JSZip = (await import('jszip')).default;
  const zip = new JSZip();
  for (const file of files) {
    zip.file(file.name, file);
  }
  const blob = await zip.generateAsync({ type: 'blob' });
  return new File([blob], `${name}.zip`, { type: 'application/zip' });
}

export { GRID_LIMITS };
