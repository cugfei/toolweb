import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('string', {
  i18n: {
    name: 'string:textReplacer.title',
    description: 'string:textReplacer.description',
    shortDescription: 'string:textReplacer.shortDescription',
    userTypes: ['generalUsers', 'developers']
  },

  path: 'replacer',

  icon: 'material-symbols-light:find-replace',

  keywords: [
    'text',
    'replace',
    '替换',
    '查找替换',
    '批量替换',
    '文本替换',
    '查找',
    '替换文字'
  ],
  component: lazy(() => import('./index'))
});
