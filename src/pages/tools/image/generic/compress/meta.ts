import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('image-generic', {
  i18n: {
    name: 'image:compress.title',
    description: 'image:compress.description',
    shortDescription: 'image:compress.shortDescription',
    userTypes: ['generalUsers']
  },

  path: 'compress',
  icon: 'material-symbols-light:compress-rounded',

  keywords: [
    'image',
    'compress',
    'reduce',
    'quality',
    '图片压缩',
    '压缩图片',
    '图片 压缩',
    '压缩',
    'png压缩',
    'jpg压缩',
    '减小体积',
    '图片压缩器'
  ],
  component: lazy(() => import('./index'))
});
