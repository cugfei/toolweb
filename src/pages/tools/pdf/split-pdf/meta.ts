import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const meta = defineTool('pdf', {
  icon: 'material-symbols-light:call-split-rounded',
  component: lazy(() => import('./index')),
  keywords: [
    'extract',
    'pages',
    'range',
    'document',
    'remove',
    '拆分',
    '分割',
    'pdf拆分',
    '提取页面',
    '抽取页面',
    '分页'
  ],
  path: 'split-pdf',
  i18n: {
    name: 'pdf:splitPdf.title',
    description: 'pdf:splitPdf.description',
    shortDescription: 'pdf:splitPdf.shortDescription',
    userTypes: ['generalUsers']
  }
});
