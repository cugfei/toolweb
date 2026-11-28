import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('string', {
  i18n: {
    name: 'string:textCompare.title',
    description: 'string:textCompare.description',
    shortDescription: 'string:textCompare.shortDescription',
    longDescription: 'string:textCompare.longDescription'
  },
  path: 'text-compare',
  icon: 'ic:twotone-difference',
  keywords: [
    'text',
    'compare',
    '比较',
    '对比',
    '文本比较',
    '文本对比',
    '比对',
    '差异',
    '查不同',
    'diff'
  ],
  component: lazy(() => import('./index'))
});
