import Link from 'next/link';
import type { ReactNode } from 'react';
import { defaultFooter, type FooterData, type FooterLink, type SocialPlatform } from '@/lib/footer';
import { withLocale, type Locale } from '@/lib/i18n';

/* ------------------------------------------------------------------ */
/* Social icons                                                        */
/* ------------------------------------------------------------------ */

type SocialIcon = {
  label: string;
  /** a filled shape */
  path?: string;
  /** or an outline icon */
  stroke?: ReactNode;
};

const xIcon: SocialIcon = {
  label: 'X (Twitter)',
  path: 'M18.2 2.2h3.4l-7.4 8.5 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9.100L.9 2.200h7l4.800 6.400 5.500-6.400zm-1.200 18h1.900L6.900 4H4.900l12.100 16.200z',
};

const SOCIAL_ICONS: Record<SocialPlatform, SocialIcon> = {
  facebook: {
    label: 'Facebook',
    path: 'M22 12a10 10 0 1 0-11.5 9.9v-7H7.9V12h2.6V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z',
  },
  x: xIcon,
  twitter: xIcon,
  linkedin: {
    label: 'LinkedIn',
    path: 'M20.4 20.5h-3.6v-5.6c0-1.300 0-3-1.800-3s-2.100 1.400-2.100 2.900v5.700H9.300V9h3.400v1.600h.1c.5-.9 1.600-1.800 3.400-1.800 3.600 0 4.300 2.400 4.300 5.500v6.200zM5.300 7.400a2.100 2.100 0 1 1 0-4.100 2.100 2.100 0 0 1 0 4.100zM7.100 20.500H3.600V9h3.500v11.500z',
  },
  youtube: {
    label: 'YouTube',
    path: 'M23 12s0-3.400-.4-5a2.600 2.600 0 0 0-1.800-1.800C19.200 4.800 12 4.800 12 4.800s-7.200 0-8.800.4A2.600 2.600 0 0 0 1.400 7C1 8.600 1 12 1 12s0 3.400.4 5a2.600 2.600 0 0 0 1.800 1.800c1.600.4 8.800.4 8.800.4s7.200 0 8.800-.4a2.600 2.600 0 0 0 1.800-1.800c.4-1.600.4-5 .4-5zM9.800 15.200V8.800L15.500 12l-5.700 3.200z',
  },
  instagram: {
    label: 'Instagram',
    stroke: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
      </>
    ),
  },
  whatsapp: {
    label: 'WhatsApp',
    stroke: (
      <>
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </>
    ),
  },
};

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4cc2d8]';

function linkExtras(link: FooterLink) {
  return link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

type FooterLinksProps = {
  title: string;
  links: FooterLink[];
  locale: Locale;
};

function FooterLinks({ title, links, locale }: FooterLinksProps) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-white">{title}</h3>

      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={`${link.label}-${link.url}`}>
            <Link
              href={withLocale(link.url, locale)}
              {...linkExtras(link)}
              className={`group inline-flex items-center gap-1.5 rounded text-sm text-[#9fb6c5] transition-colors hover:text-[#ff7a80] ${focusRing}`}
            >
              <span className="h-px w-0 bg-[#d94f55] transition-all duration-300 group-hover:w-3" />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

type FooterProps = {
  locale: Locale;
  data?: FooterData;
};

export default function Footer({ locale, data = defaultFooter }: FooterProps) {
  // only the links that have an address
  const socials = data.social.filter((item) => item.url);

  return (
    <footer className="relative overflow-hidden bg-[#0a1b28] text-[#9fb6c5]">
      {/* decorative glow + top hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-[#4cc2d8]/60 to-transparent" />
      <div className="pointer-events-none absolute -left-40 top-20 size-96 rounded-full bg-[#159eb5]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:pt-20">
        <div className="grid gap-x-10 gap-y-14 lg:grid-cols-12">
          {/* About */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-white">
              About Us
            </h3>
            <p className="mt-5 whitespace-pre-line text-sm leading-7">{data.about}</p>
          </div>

          <div className="lg:col-span-2">
            <FooterLinks title="Company" links={data.company} locale={locale} />
          </div>

          <div className="lg:col-span-2">
            <FooterLinks title="Our Data" links={data.data} locale={locale} />
          </div>

          {/* Contact card: the real form comes in its own lesson */}
          <div className="lg:col-span-5 lg:row-span-2">
            <div className="rounded-2xl border border-white/10 bg-white/4 p-6 backdrop-blur">
              <h3 className="text-lg font-bold text-white">Get in touch</h3>
              <p className="mt-2 max-w-md text-sm leading-7">
                Tell us which Vietnam trade data you need and we will send you a quote with sample
                records.
              </p>
              <Link
                href={withLocale('/contact-us', locale)}
                className={`mt-5 inline-flex min-h-11 items-center justify-center rounded-[10px] bg-[linear-gradient(105deg,#d94f55,#ca6254_52%,#b85b66)] px-5 font-heading text-sm font-bold text-white shadow-[0_9px_24px_rgba(217,79,85,0.23)] transition-transform hover:-translate-y-0.5 ${focusRing}`}
              >
                Contact us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <FooterLinks title="Vietnam Top Imports Data" links={data.topImports} locale={locale} />
          </div>

          <div className="lg:col-span-4">
            <FooterLinks title="Vietnam Top Exports Data" links={data.topExports} locale={locale} />
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-16 flex flex-col items-center gap-5 border-t border-white/10 pt-8 text-sm text-[#7d97a8] md:flex-row md:justify-between">
          <div className="flex items-center gap-2">
            {socials.map((item) => {
              const icon = SOCIAL_ICONS[item.platform];

              return (
                <a
                  key={item.platform}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={icon.label}
                  className={`grid size-9 place-items-center rounded-full border border-white/10 text-[#9fb6c5] transition-colors hover:border-[#d94f55] hover:bg-[#d94f55]/10 hover:text-[#ff7a80] ${focusRing}`}
                >
                  {icon.path ? (
                    <svg
                      viewBox="0 0 24 24"
                      className="size-4"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d={icon.path} />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      className="size-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {icon.stroke}
                    </svg>
                  )}
                </a>
              );
            })}
          </div>

          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-2">
            {data.legal.map((link, i) => (
              <span key={`${link.label}-${link.url}`} className="flex items-center gap-2">
                <Link
                  href={withLocale(link.url, locale)}
                  {...linkExtras(link)}
                  className={`rounded transition-colors hover:text-white ${focusRing}`}
                >
                  {link.label}
                </Link>
                {i < data.legal.length - 1 && <span aria-hidden="true">|</span>}
              </span>
            ))}
          </nav>

          <p className="text-center md:text-right">{data.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
