import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('string', {
  path: 'statistics',

  icon: 'fluent:document-landscape-data-24-filled',

  keywords: [
    'text',
    'statistics',
    'count',
    'lines',
    'words',
    'characters',
    '字数',
    '字数统计',
    '统计',
    '字符数',
    '行数',
    '词频',
    '计数',
    '统计字数',
    '字数统计工具'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'string:statistic.title',
    description: 'string:statistic.description',
    shortDescription: 'string:statistic.shortDescription',
    userTypes: ['generalUsers', 'developers']
  }
});
