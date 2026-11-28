import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('string', {
  path: 'zh-converter',

  icon: 'mdi:swap-horizontal',

  keywords: [
    'chinese converter',
    'opencc',
    'simplified',
    'traditional',
    '繁简转换',
    '简繁转换',
    '繁体字',
    '简体字',
    '台湾正体',
    '香港繁体',
    '两岸用词'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'string:zhConverter.title',
    description: 'string:zhConverter.description',
    shortDescription: 'string:zhConverter.shortDescription',
    userTypes: ['generalUsers']
  }
});
