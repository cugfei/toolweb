import i18n, { Namespace, ParseKeys } from 'i18next';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';

export const validNamespaces = [
  'string',
  'pdf',
  'image',
  'audio',
  'translation'
] as const satisfies readonly Namespace[];

export type I18nNamespaces = (typeof validNamespaces)[number];
export type FullI18nKey = {
  [K in I18nNamespaces]: `${K}:${ParseKeys<K>}`;
}[I18nNamespaces];

const LANGUAGE_KEY = 'lang';
const SUPPORTED_LANGUAGES = ['zh', 'en'] as const;
type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

// Chinese is the default; only an explicit, stored choice switches to English.
export const getInitialLanguage = (): SupportedLanguage => {
  const stored = localStorage.getItem(LANGUAGE_KEY);
  return stored === 'en' ? 'en' : 'zh';
};

export const setLanguage = (language: SupportedLanguage) => {
  localStorage.setItem(LANGUAGE_KEY, language);
  return i18n.changeLanguage(language);
};

i18n
  .use(Backend)
  .use(initReactI18next)
  .init({
    lng: getInitialLanguage(),
    supportedLngs: [...SUPPORTED_LANGUAGES],
    fallbackLng: 'zh',
    // Suppress the "i18next is made possible by Locize" notice in the console.
    showSupportNotice: false,
    interpolation: {
      escapeValue: false // react already safes from xss => https://www.i18next.com/translation-function/interpolation#unescape
    },
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json'
    }
  });

export default i18n;
