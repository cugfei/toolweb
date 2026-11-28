import { tool as splitImage } from './split/meta';
import { tool as resizeImage } from './resize/meta';
import { tool as compressImage } from './compress/meta';
import { tool as cropImage } from './crop/meta';
import { tool as changeOpacity } from './change-opacity/meta';
import { tool as qrCodeGenerator } from './qr-code/meta';
import { tool as rotateImage } from './rotate/meta';
import { tool as watermark } from './watermark/meta';
import { tool as createTransparent } from './create-transparent/meta';
import { tool as gridSplit } from './grid-split/meta';
import { tool as stitch } from './stitch/meta';

export const imageGenericTools = [
  gridSplit,
  stitch,
  resizeImage,
  compressImage,
  cropImage,
  changeOpacity,
  createTransparent,
  qrCodeGenerator,
  rotateImage,
  watermark,
  splitImage
];
