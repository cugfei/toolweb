import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('image-generic', {
  i18n: {
    name: 'image:rotate.title',
    description: 'image:rotate.description',
    shortDescription: 'image:rotate.shortDescription'
  },

  path: 'rotate',
  icon: 'mdi:rotate-clockwise',

  keywords: [
    'rotate',
    'image',
    'angle',
    'jpg',
    'png',
    '旋转',
    '翻转',
    '转方向',
    '图片旋转',
    '倒过来',
    '镜像'
  ],
  component: lazy(() => import('./index'))
});
