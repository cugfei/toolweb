import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('string', {
  path: 'join',

  icon: 'material-symbols-light:join',

  keywords: [
    'text',
    'join',
    '合并',
    '拼接',
    '连接',
    '合并文本',
    '合并行',
    '文本合并',
    '合并段落'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'string:join.title',
    description: 'string:join.description',
    shortDescription: 'string:join.shortDescription',
    userTypes: ['generalUsers']
  }
});
