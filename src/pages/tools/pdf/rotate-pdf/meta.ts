import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('pdf', {
  i18n: {
    name: 'pdf:rotatePdf.title',
    description: 'pdf:rotatePdf.description',
    shortDescription: 'pdf:rotatePdf.shortDescription',
    longDescription: 'pdf:rotatePdf.longDescription',
    userTypes: ['generalUsers']
  },

  path: 'rotate-pdf',
  icon: 'carbon:rotate',

  keywords: [
    'rotation',
    'document',
    'pages',
    'orientation',
    'oritent',
    'spin',
    'flip',
    '旋转',
    'pdf旋转',
    '转方向',
    '横向',
    '纵向'
  ],
  component: lazy(() => import('./index'))
});
