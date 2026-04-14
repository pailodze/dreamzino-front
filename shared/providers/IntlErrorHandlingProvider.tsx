'use client';

import {NextIntlClientProvider} from 'next-intl';
import {ReactNode} from 'react';

interface IntlErrorHandlingProviderProps {
  children: ReactNode;
  messages?: Record<string, unknown>;
  locale: string;
  timeZone?: string;
}

export default function IntlErrorHandlingProvider({children, messages, locale, timeZone = 'UTC', ...props}: IntlErrorHandlingProviderProps) {
  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messages}
      timeZone={timeZone}
      onError={(error) => {
        // Suppress MISSING_MESSAGE and ENVIRONMENT_FALLBACK errors
        if (error.code === 'MISSING_MESSAGE' || error.code === 'ENVIRONMENT_FALLBACK') {
          return;
        }
        console.error(error);
      }}
      getMessageFallback={({key}) => key}
      {...props}
    >
      {children}
    </NextIntlClientProvider>
  );
}