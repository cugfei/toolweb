import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('audio', {
  path: 'transcribe',

  icon: 'mdi:microphone-message',

  keywords: [
    'speech to text',
    'transcribe',
    'whisper',
    '录音转文字',
    '采访录音',
    '语音转文字',
    '转写',
    '听打',
    '速记',
    '整理采访'
  ],
  component: lazy(() => import('./index')),
  i18n: {
    name: 'audio:transcribe.title',
    description: 'audio:transcribe.description',
    shortDescription: 'audio:transcribe.shortDescription',
    userTypes: ['generalUsers']
  }
});
