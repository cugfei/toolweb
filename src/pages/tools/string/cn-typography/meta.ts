import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('string', {
  path: 'cn-typography',

  icon: 'mdi:format-text',

  keywords: [
    'typography',
    'punctuation',
    'spacing',
    '清洗',
    '排版',
    '标点',
    '中英文空格',
    '盘古之白',
    '零宽字符',
    '引号统一',
    '稿件规范'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'string:cnTypography.title',
    description: 'string:cnTypography.description',
    shortDescription: 'string:cnTypography.shortDescription',
    userTypes: ['generalUsers']
  }
});
