import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('string', {
  path: 'pinyin',

  icon: 'mdi:translate',

  keywords: [
    'pinyin',
    'chinese',
    'ruby',
    '注音',
    '拼音',
    '拼音标注',
    '拼音转换',
    '多音字',
    '播音稿',
    '生僻字注音',
    '汉语拼音'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'string:pinyin.title',
    description: 'string:pinyin.description',
    shortDescription: 'string:pinyin.shortDescription',
    userTypes: ['generalUsers']
  }
});
