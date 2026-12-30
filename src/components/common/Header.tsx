'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Globe,
  Menu,
  Ship,
  Sparkles,
  X,
  type LucideIcon,
} from 'lucide-react';
import { withLocale, type Locale } from '@/lib/i18n';
import { navItems, type NavChild, type NavItem } from '@/lib/navigation';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import Image from 'next/image';

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type DropdownMeta = {
  description: string;
  icon: LucideIcon;
  /** icon tile colours: imports use the globe's amber, exports its teal */
  tile: string;
};

const dropdownMeta: Record<string, DropdownMeta> = {
  '/vietnam-import-data': {
    description: 'Explore incoming shipments and Vietnam import records.',
    icon: Ship,
    tile: 'bg-[#d58b2d]/15 text-[#a9690f] group-hover:bg-[#d58b2d]/25 dark:text-[#f0b45f]',
  },
  '/vietnam-export-data': {
    description: 'Discover outgoing shipments and Vietnam export records.',
    icon: Globe,
    tile: 'bg-[#159eb5]/15 text-[#0f7f93] group-hover:bg-[#159eb5]/25 dark:text-[#4cc2d8]',
  },
};

const fallbackMeta: DropdownMeta = {
  description: '',
  icon: ArrowUpRight,
  tile: 'bg-brand/10 text-brand group-hover:bg-brand/20',
};

const aiSearchUrl = '/ai-search';
const loginUrl = '/login';
const signupUrl = '/register';

/* ------------------------------------------------------------------ */
/* Shared styles                                                       */
/* ------------------------------------------------------------------ */

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

const pillBase = `rounded-lg px-3.5 py-2 font-heading text-sm font-semibold transition-all duration-200 ${focusRing}`;
const pillIdle =
  'text-[#536b7c] dark:text-[#9fb6c5] hover:bg-[#eef4f8] hover:text-ink dark:hover:bg-[#16303f] dark:hover:text-white';
const pillActive =
  'bg-[#214d6c] text-white shadow-[0_4px_12px_rgba(33,77,108,0.2)] dark:bg-[#1d4f6e] dark:shadow-none';

const ctaStyle = `group inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-[linear-gradient(105deg,#d94f55,#ca6254_52%,#b85b66)] px-5 font-heading text-sm font-bold text-white shadow-[0_9px_24px_rgba(217,79,85,0.23),inset_0_1px_0_rgba(255,255,255,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_13px_28px_rgba(217,79,85,0.3)] ${focusRing}`;

function linkExtras(item: NavChild) {
  return item.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

function LogoMark() {
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-[#d94f55] via-[#d78349] to-[#238da9] shadow-[0_6px_16px_rgba(217,79,85,0.28)]">
      <svg viewBox="0 0 36 36" className="h-6 w-6" aria-hidden="true">
        <path
          d="M8 24 C 12 10, 24 10, 28 24"
          fill="none"
          stroke="#fff"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="8" cy="24" r="2.6" fill="#fff" />
        <circle cx="28" cy="24" r="2.6" fill="#fff" />
      </svg>
    </span>
  );
}

function AiSearchLink({ locale, className = '' }: { locale: Locale; className?: string }) {
  return (
    <Link
      href={withLocale(aiSearchUrl, locale)}
      className={`group inline-flex rounded-[11px] bg-linear-to-r from-[#d94f55]/60 via-[#d78349]/50 to-[#238da9]/60 p-px transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(217,79,85,0.2)] ${focusRing} ${className}`}
    >
      <span className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-white px-3.5 py-2.5 font-heading text-[13px] font-bold text-ink dark:bg-[#0f2231] dark:text-[#e6eef3]">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-linear-to-br from-[#d94f55] to-[#d78349] text-white">
          <Sparkles size={12} />
        </span>
        <span className="whitespace-nowrap">AI Live Search</span>
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop dropdown                                                    */
/* ------------------------------------------------------------------ */

type DropdownProps = {
  item: NavItem;
  locale: Locale;
  active: boolean;
  isActive: (url: string) => boolean;
};

function DesktopDropdown({ item, locale, active }: DropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`${pillBase} flex items-center gap-1.5 ${
          active
            ? pillActive
            : open
              ? 'bg-[#eef4f8] text-ink dark:bg-[#16303f] dark:text-white'
              : pillIdle
        }`}
      >
        {item.label}
        <ChevronDown
          size={15}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <div
        className={`absolute left-1/2 top-full z-50 w-[400px] -translate-x-1/2 pt-4 transition-all duration-200 ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'
        }`}
      >
        <div className="relative rounded-2xl border border-[#d4e3ec] dark:border-[#244458] bg-white/95 dark:bg-[#0f2231]/95 p-3 shadow-[0_24px_60px_rgba(35,75,99,0.16)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl">
          <span
            className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-[#d4e3ec] dark:border-[#244458] bg-white dark:bg-[#0f2231]"
            aria-hidden="true"
          />

          <p className="relative px-3 pb-2 pt-1.5 font-heading text-xs font-semibold text-[#8193a0] dark:text-[#7d97a8]">
            Explore trade data
          </p>

          {item.children.map((child) => {
            const { description, icon: Icon, tile } = dropdownMeta[child.url] ?? fallbackMeta;

            return (
              <Link
                key={`${child.label}-${child.url}`}
                href={withLocale(child.url, locale)}
                {...linkExtras(child)}
                onClick={() => setOpen(false)}
                className={`group relative flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-[#f3f8fb] dark:hover:bg-[#16303f] ${focusRing}`}
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors ${tile}`}
                >
                  <Icon size={22} strokeWidth={1.8} />
                </span>

                <span className="flex-1">
                  <span className="block font-heading text-sm font-bold text-ink dark:text-[#e6eef3]">
                    {child.label}
                  </span>
                  {description && (
                    <span className="mt-0.5 block text-xs leading-relaxed text-[#536b7c] dark:text-[#9fb6c5]">
                      {description}
                    </span>
                  )}
                </span>

                <ArrowUpRight
                  size={17}
                  className="text-[#b8c8d3] dark:text-[#4a6678] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                />
              </Link>
            );
          })}

          <p className="relative mt-2 border-t border-[#e6eef3] dark:border-[#1f3b4f] px-3 pb-1 pt-3 text-xs text-[#536b7c] dark:text-[#9fb6c5]">
            Access Vietnam trade intelligence in one place.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile menu                                                         */
/* ------------------------------------------------------------------ */

function MobileMenu({
  locale,
  open,
  isActive,
}: {
  locale: Locale;
  open: boolean;
  isActive: (url: string) => boolean;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const rowBase = `flex w-full items-center justify-between rounded-xl px-4 py-3 font-heading text-[15px] font-semibold transition-colors ${focusRing}`;

  return (
    <div
      id="mobile-menu"
      aria-hidden={!open}
      className={`mx-auto grid w-full max-w-7xl transition-all duration-300 xl:hidden ${
        open
          ? 'visible mt-2 grid-rows-[1fr] opacity-100'
          : 'invisible mt-0 grid-rows-[0fr] opacity-0'
      }`}
    >
      <div className="overflow-hidden">
        <div className="max-h-[calc(100dvh-6.5rem)] overflow-y-auto rounded-2xl border border-[#d4e3ec] dark:border-[#244458] bg-white/95 dark:bg-[#0f2231]/95 p-3 shadow-[0_24px_60px_rgba(35,75,99,0.16)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-xl">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const key = `${item.label}-${item.url}`;
              const hasChildren = item.children.length > 0;
              const active = hasChildren
                ? item.children.some((child) => isActive(child.url))
                : isActive(item.url);

              if (!hasChildren) {
                return (
                  <Link
                    key={key}
                    href={withLocale(item.url, locale)}
                    {...linkExtras(item)}
                    className={`${rowBase} ${
                      active
                        ? 'bg-[#214d6c] text-white dark:bg-[#1d4f6e]'
                        : 'text-ink hover:bg-[#eef4f8] dark:text-[#e6eef3] dark:hover:bg-[#16303f]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = expanded === key;

              return (
                <div key={key}>
                  <button
                    type="button"
                    onClick={() => setExpanded(isOpen ? null : key)}
                    aria-expanded={isOpen}
                    className={`${rowBase} ${
                      active
                        ? 'bg-[#214d6c] text-white dark:bg-[#1d4f6e]'
                        : 'text-ink hover:bg-[#eef4f8] dark:text-[#e6eef3] dark:hover:bg-[#16303f]'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-col gap-1 py-1 pl-2">
                        {item.children.map((child) => {
                          const {
                            description,
                            icon: Icon,
                            tile,
                          } = dropdownMeta[child.url] ?? fallbackMeta;

                          return (
                            <Link
                              key={`${child.label}-${child.url}`}
                              href={withLocale(child.url, locale)}
                              {...linkExtras(child)}
                              className={`group flex items-center gap-3 rounded-xl p-3 hover:bg-[#f3f8fb] dark:hover:bg-[#16303f] ${focusRing}`}
                            >
                              <span
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${tile}`}
                              >
                                <Icon size={19} strokeWidth={1.8} />
                              </span>
                              <span className="flex-1">
                                <span className="block font-heading text-sm font-bold text-ink dark:text-[#e6eef3]">
                                  {child.label}
                                </span>
                                {description && (
                                  <span className="block text-xs leading-relaxed text-[#536b7c] dark:text-[#9fb6c5]">
                                    {description}
                                  </span>
                                )}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-3 flex flex-col gap-2 border-t border-[#e6eef3] dark:border-[#1f3b4f] pt-3">
            <AiSearchLink locale={locale} className="w-full" />

            <div className="grid grid-cols-2 gap-2">
              <Link
                href={loginUrl}
                className={`inline-flex min-h-11 items-center justify-center rounded-[10px] border border-[#d4e3ec] dark:border-[#244458] bg-white font-heading text-sm font-semibold text-[#244b65] dark:bg-[#0f2231] dark:text-[#cfe3ee] transition-colors hover:bg-[#f3f8fb] dark:hover:bg-[#16303f] ${focusRing}`}
              >
                Login
              </Link>
              <Link href={signupUrl} className={ctaStyle}>
                Get Started
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

type HeaderProps = {
  locale: Locale;
};

export default function Header({ locale }: HeaderProps) {
  const pathname = usePathname() ?? '';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const home = withLocale('/', locale);

  const isActive = (url: string) => {
    if (!url || url === '#') return false;
    const href = withLocale(url, locale);
    if (href === home) return pathname === home;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Compact, more opaque bar once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on navigation, Escape, or when the desktop layout takes over.
  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const media = window.matchMedia('(min-width: 1280px)');
    const onChange = () => media.matches && setMobileOpen(false);

    window.addEventListener('keydown', onKey);
    media.addEventListener('change', onChange);
    return () => {
      window.removeEventListener('keydown', onKey);
      media.removeEventListener('change', onChange);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Main"
        className={`mx-auto flex w-full  items-center justify-between gap-4 rounded-2xl border px-3 py-2.5 backdrop-blur-xl transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'border-[#cddde8] bg-white/90 shadow-[0_12px_40px_rgba(35,75,99,0.12)] dark:border-[#244458] dark:bg-[#0a1b28]/90 dark:shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'border-white/70 bg-white/60 shadow-[0_4px_24px_rgba(35,75,99,0.05)] dark:border-[#244458]/60 dark:bg-[#0a1b28]/60 dark:shadow-none'
        }`}
      >
        <Link
          href={home}
          aria-label="Vietnam Export Data, home"
          className={`flex shrink-0 items-center gap-3 rounded-xl ${focusRing}`}
        >
          {/* <LogoMark />
          <span className="font-heading text-lg font-bold tracking-tight text-ink sm:text-xl dark:text-[#f1f6f9]">
            Vietnam <span className="text-brand">Export</span> Data
          </span> */}
          <Image alt="TradeImex Logo" src="/assets/images/logos/logo.png" width={100} height={80} />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-0.5 rounded-xl border border-[#e0eaf0] bg-white/70 dark:border-[#244458] dark:bg-[#0f2231]/70 p-1 xl:flex">
          {navItems.map((item) =>
            item.children.length > 0 ? (
              <DesktopDropdown
                key={`${item.label}-${item.url}`}
                item={item}
                locale={locale}
                isActive={isActive}
                active={item.children.some((child) => isActive(child.url))}
              />
            ) : (
              <Link
                key={`${item.label}-${item.url}`}
                href={withLocale(item.url, locale)}
                {...linkExtras(item)}
                aria-current={isActive(item.url) ? 'page' : undefined}
                className={`${pillBase} ${isActive(item.url) ? pillActive : pillIdle}`}
              >
                {item.label}
              </Link>
            ),
          )}
        </div>

        <div className="hidden items-center gap-3 xl:flex">
          <LanguageSwitcher />
          <ThemeToggle />
          <AiSearchLink locale={locale} />

          <Link
            href={loginUrl}
            className={`rounded-lg px-2 py-2 font-heading text-sm font-semibold text-[#536b7c] dark:text-[#9fb6c5] transition-colors hover:text-ink dark:hover:text-white ${focusRing}`}
          >
            Login
          </Link>

          <Link href={signupUrl} className={ctaStyle}>
            Get Started
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-2 xl:hidden">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className={`grid h-11 w-11 place-items-center rounded-[10px] border border-[#d4e3ec] dark:border-[#244458] bg-white text-ink dark:bg-[#0f2231] dark:text-[#cfe3ee] transition-colors hover:bg-[#f3f8fb] dark:hover:bg-[#16303f] ${focusRing}`}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <MobileMenu locale={locale} open={mobileOpen} isActive={isActive} />
    </header>
  );
}
