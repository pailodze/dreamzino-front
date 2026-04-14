import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'es' , 'ae' , 'de' ,'fr' , 'it' , 'ja' , 'pl' , 'pt' , 'ru' , 'zh', 'da', 'tr'],

  // Used when no locale matches
  defaultLocale: 'en'
});
