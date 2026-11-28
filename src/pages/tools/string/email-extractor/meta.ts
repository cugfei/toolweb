import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('string', {
  path: 'email-extractor',
  icon: 'material-symbols-light:alternate-email',
  keywords: [
    'email',
    'extract',
    'address',
    'mail',
    '邮箱',
    '提取邮箱',
    '邮箱提取',
    '邮件地址',
    '提取邮件',
    '找出邮箱',
    '邮件'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'string:emailExtractor.title',
    description: 'string:emailExtractor.description',
    shortDescription: 'string:emailExtractor.shortDescription',
    userTypes: ['generalUsers', 'developers']
  }
});
