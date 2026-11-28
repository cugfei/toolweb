import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('string', {
  path: 'sensitive-check',

  icon: 'mdi:shield-alert',

  keywords: [
    'sensitive',
    'banned words',
    'ad law',
    '审查',
    '敏感词',
    '违禁词',
    '广告法',
    '极限词',
    '违禁词检测',
    '敏感词检测',
    '广告法违禁词',
    '稿件审查',
    '合规检测'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'string:sensitiveCheck.title',
    description: 'string:sensitiveCheck.description',
    shortDescription: 'string:sensitiveCheck.shortDescription',
    userTypes: ['generalUsers']
  }
});
