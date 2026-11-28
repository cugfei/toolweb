import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('string', {
  path: 'uppercase',
  icon: 'material-symbols-light:format-textdirection-l-to-r',

  keywords: [
    'uppercase',
    '大小写',
    '大小写转换',
    '大写',
    '小写',
    '转大写',
    '转小写',
    '首字母大写',
    '英文大小写'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'string:uppercase.title',
    description: 'string:uppercase.description',
    shortDescription: 'string:uppercase.shortDescription',
    userTypes: ['generalUsers', 'developers']
  }
});
