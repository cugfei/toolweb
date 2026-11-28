import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('image-generic', {
  i18n: {
    name: 'image:changeOpacity.title',
    description: 'image:changeOpacity.description',
    shortDescription: 'image:changeOpacity.shortDescription'
  },

  path: 'change-opacity',
  icon: 'material-symbols:opacity',

  keywords: [
    'opacity',
    'transparency',
    'png',
    'alpha',
    'jpg',
    'jpeg',
    'image',
    '透明',
    '透明度',
    '不透明度',
    '调透明',
    '半透明'
  ],
  component: lazy(() => import('./index'))
});
