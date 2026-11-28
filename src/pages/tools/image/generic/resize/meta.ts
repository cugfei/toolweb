import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('image-generic', {
  i18n: {
    name: 'image:resize.title',
    description: 'image:resize.description',
    shortDescription: 'image:resize.shortDescription',
    userTypes: ['generalUsers']
  },

  path: 'resize',
  icon: 'mdi:resize', // Iconify icon as a string

  keywords: [
    'resize',
    'image',
    'scale',
    'jpg',
    'png',
    'svg',
    'gif',
    'dimensions',
    '调整大小',
    '调整尺寸',
    '改尺寸',
    '缩放',
    '图片大小',
    '改大小',
    '像素',
    '尺寸',
    '图片压缩'
  ],
  component: lazy(() => import('./index'))
});
