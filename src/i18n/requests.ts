import {getRequestConfig} from 'next-intl/server';
import {hasLocale, IntlErrorCode} from 'next-intl';
import {routing} from './routing';

export default getRequestConfig(async ({requestLocale}) => {
  // Typically corresponds to the `[locale]` segment
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const messages = (await import(`../../messages/${locale}.json`)).default;

  return {
    locale,
    messages,
    timeZone: 'UTC',
    onError(error) {
      // Suppress MISSING_MESSAGE and ENVIRONMENT_FALLBACK errors
      if (error.code !== IntlErrorCode.MISSING_MESSAGE && error.code !== 'ENVIRONMENT_FALLBACK') {
        console.error(error);
      }
    },
    getMessageFallback({key}) {
      // Return the key as fallback for missing messages
      return key;
    }
  };
});
