import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('string', {
  path: 'md-editor',

  icon: 'mdi:language-markdown-outline',

  keywords: [
    'markdown',
    'wechat',
    '公众号',
    '排版',
    '编辑器',
    '微信编辑器',
    'markdown 转微信',
    '文章排版'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'string:mdEditor.title',
    description: 'string:mdEditor.description',
    shortDescription: 'string:mdEditor.shortDescription',
    userTypes: ['generalUsers']
  }
});
