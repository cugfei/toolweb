import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('pdf', {
  path: 'protect-pdf',
  icon: 'material-symbols:lock',

  keywords: [
    'password',
    'secure',
    'encrypt',
    'lock',
    'private',
    'confidential',
    'security',
    'browser',
    'encryption',
    '加密',
    '密码',
    '加密码',
    '保护',
    'pdf加密',
    '设密码'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'pdf:protectPdf.title',
    description: 'pdf:protectPdf.description',
    shortDescription: 'pdf:protectPdf.shortDescription',
    userTypes: ['generalUsers']
  }
});
