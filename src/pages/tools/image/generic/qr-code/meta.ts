import { defineTool } from '@tools/defineTool';
import { lazy } from 'react';

export const tool = defineTool('image-generic', {
  i18n: {
    name: 'image:qrCode.title',
    description: 'image:qrCode.description',
    shortDescription: 'image:qrCode.shortDescription'
  },

  path: 'qr-code',
  icon: 'mdi:qrcode', // Iconify icon as a string
  keywords: [
    'qrcode',
    'quick',
    'read',
    'generator',
    'url',
    'text',
    'email',
    'phone',
    'sms',
    'wifi',
    'vcard',
    'contact',
    'barcode',
    '二维码',
    '二维码生成',
    '生成二维码',
    'qr码',
    'qr code',
    '扫码',
    '二维码制作'
  ],
  component: lazy(() => import('./index'))
});
