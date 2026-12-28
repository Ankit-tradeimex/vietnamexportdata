import type { Metadata } from 'next';
import { bodyFont, headingFont } from '@/lib/fonts';
import { defaultLocale, isLocale, locales } from '@/lib/i18n';
import Header from '@/components/common/Header';
import ThemeProvider from '@/components/providers/ThemeProvider';
import '../../globals.css';
import Footer from '@/components/common/Footer';

export const metadata: Metadata = {
  title: 'Vietnam Export Data',
  description: 'Vietnam export and import trade data.',
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  const lang = isLocale(locale) ? locale : defaultLocale;

  return (
    <html
      lang={lang}
      className={`${headingFont.variable} ${bodyFont.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider>
          <Header locale={lang} />
          {children}
          <Footer locale={lang} />
        </ThemeProvider>
      </body>
    </html>
  );
}
