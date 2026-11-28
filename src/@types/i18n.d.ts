import 'i18next';

import translation from '../../public/locales/en/translation.json';
import string from '../../public/locales/en/string.json';
import pdf from '../../public/locales/en/pdf.json';
import image from '../../public/locales/en/image.json';
import audio from '../../public/locales/en/audio.json';

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: {
      translation: typeof translation;
      string: typeof string;
      pdf: typeof pdf;
      image: typeof image;
      audio: typeof audio;
    };
  }
}
