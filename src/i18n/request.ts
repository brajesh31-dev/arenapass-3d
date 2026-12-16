import { cookies } from 'next/headers';
import { getRequestConfig } from 'next-intl/server';
import { brand } from '@/config/brand';
import { defaultLocale, isLocale, LOCALE_COOKIE } from './config';

// Pages builds one static tree per language. The local server reads the cookie.
export default getRequestConfig(async () => {
  const value = process.env.PAGES_LOCALE || (await cookies()).get(LOCALE_COOKIE)?.value;
  const locale = isLocale(value) ? value : defaultLocale;
  const messages = (await import(`../../messages/${locale}.json`)).default;
  return {
    locale,
    messages,
    timeZone: brand.timeZone,
  };
});
