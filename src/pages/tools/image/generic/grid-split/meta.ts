import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('image-generic', {
  path: 'grid-split',

  icon: 'mdi:grid-large',

  keywords: [
    'grid',
    'nine grid',
    '3x3',
    '拼图',
    '九宫格',
    '九宫格切图',
    '朋友圈',
    '切九图',
    '图片九等分'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'image:gridSplit.title',
    description: 'image:gridSplit.description',
    shortDescription: 'image:gridSplit.shortDescription',
    userTypes: ['generalUsers']
  }
});
