export const locales = ['en', 'vi'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}
const localizedPaths: string[] = [
  'vietnam-export-data',
  'vietnam-import-data',
  'about',
  'contact-us',
  'faqs',
  'privacy-policy',
  'terms-of-use',
  'disclaimer',
  'thankyou',
  'ai-search',
  'search-live-data',
  'clients',
  'as-featured',
];

export function isLocalizedPath(pathname: string): boolean {
  if (pathname === '/') {
    return true;
  }

  const firstPart = pathname.split('/')[1];

  return localizedPaths.includes(firstPart);
}

export function withLocale(path: string, locale: Locale): string {
  if (locale === defaultLocale || !isLocalizedPath(path)) {
    return path;
  }

  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

export const localeLabels: Record<Locale, string> = {
  en: 'English',
  vi: 'Tiếng Việt',
};

export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const firstPart = pathname.split('/')[1];
  if (isLocale(firstPart) && firstPart !== defaultLocale) {
    return { locale: firstPart, path: pathname.slice(firstPart.length + 1) || '/' };
  }
  return { locale: defaultLocale, path: pathname };
}
