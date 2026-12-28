'use client';

import { usePathname } from 'next/navigation';
import { isLocalizedPath, localeLabels, locales, splitLocale, withLocale } from '@/lib/i18n';

const LanguageSwitcher = () => {
  const pathname = usePathname() ?? '/';
  const { locale, path } = splitLocale(pathname);
  if (!isLocalizedPath(path)) {
    return null;
  }
  return (
    <div
      role="group"
      aria-label="Language"
      className="flex h-10 items-center rounded-full border border-[#d4e3ec] bg-white/70 p-0.5 dark:border-[#244458] dark:bg-[#0f2231]/70"
    >
      {locales.map((code) => {
        const active = code === locale;

        return (
          <a
            href={withLocale(path, code)}
            key={code}
            hrefLang={code}
            lang={code}
            title={localeLabels[code]}
            aria-current={active ? 'true' : undefined}
            className={`grid h-full min-w-9 place-items-center rounded-full px-2.5 font-heading text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
              active
                ? 'bg-[#214d6c] text-white dark:bg-[#1d4f6e]'
                : 'text-[#536b7c] hover:text-ink dark:text-[#9fb6c5] dark:hover:text-white'
            }`}
          >
            {code.toUpperCase()}
          </a>
        );
      })}
    </div>
  );
};

export default LanguageSwitcher;
