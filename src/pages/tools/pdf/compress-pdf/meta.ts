import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('pdf', {
  path: 'compress-pdf',
  icon: 'material-symbols:compress',

  keywords: [
    'reduce',
    'size',
    'optimize',
    'shrink',
    'file',
    'ghostscript',
    'secure',
    'private',
    'browser',
    'webassembly',
    '压缩',
    'pdf 压缩',
    '减小',
    '体积',
    '瘦身',
    'pdf压缩'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'pdf:compressPdf.title',
    description: 'pdf:compressPdf.description',
    shortDescription: 'pdf:compressPdf.shortDescription',
    userTypes: ['generalUsers']
  }
});
