import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('pdf', {
  i18n: {
    name: 'pdf:pdfToPng.title',
    description: 'pdf:pdfToPng.description',
    shortDescription: 'pdf:pdfToPng.shortDescription',
    longDescription: 'pdf:pdfToPng.longDescription',
    userTypes: ['generalUsers']
  },

  path: 'pdf-to-png',
  icon: 'mdi:image-multiple', // Iconify icon ID

  keywords: [
    'pdf',
    'png',
    'convert',
    'image',
    'extract',
    'pages',
    'pdf转png',
    'pdf转图片',
    '转图片',
    '导出图片',
    'pdf转图像',
    'pdf to png'
  ],
  component: lazy(() => import('./index'))
});
