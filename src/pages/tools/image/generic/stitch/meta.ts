import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('image-generic', {
  path: 'stitch',

  icon: 'mdi:arrow-expand-vertical',

  keywords: [
    'stitch',
    'merge images',
    'long screenshot',
    '长图',
    '拼接',
    '合并图片',
    '聊天记录拼接',
    '滚动截图',
    '拼长图'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'image:stitch.title',
    description: 'image:stitch.description',
    shortDescription: 'image:stitch.shortDescription',
    userTypes: ['generalUsers']
  }
});
