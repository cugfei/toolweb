import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('string', {
  path: 'remove-duplicate-lines',
  icon: 'pepicons-print:duplicate-off',

  keywords: [
    'remove',
    'duplicate',
    'lines',
    '去重',
    '去除重复',
    '删除重复',
    '重复行',
    '去重复',
    '去重复行',
    '删重复',
    '去重工具'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'string:removeDuplicateLines.title',
    description: 'string:removeDuplicateLines.description',
    shortDescription: 'string:removeDuplicateLines.shortDescription',
    userTypes: ['generalUsers', 'developers']
  }
});
