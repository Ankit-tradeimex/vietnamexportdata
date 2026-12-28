'use client';

import { useEffect, useRef, useState } from 'react';
import GlobeScene from './GlobeScene';
import { Typewriter } from 'react-simple-typewriter';

type Ship = readonly [route: string, what: string, hs: string];

const SHIPS: readonly Ship[] = [
  ['VN → US', 'Coffee, roasted', '0901.11'],
  ['VN → DE', 'Leather footwear', '6403.99'],
  ['VN → JP', 'Smartphones', '8517.13'],
  ['VN → KR', 'Cashew, shelled', '0801.32'],
  ['VN → NL', 'Frozen seafood', '0303.89'],
  ['VN → AU', 'Wooden furniture', '9403.60'],
  ['VN → CN', 'Natural rubber', '4001.22'],
  ['VN → AE', 'Knitted garments', '6109.10'],
];

const PORTS = [
  'Cát Lái',
  'Hải Phòng',
  'Cái Mép',
  'Đà Nẵng',
  'Los Angeles',
  'Rotterdam',
  'Shanghai',
  'Busan',
  'Singapore',
  'Hamburg',
  'Jebel Ali',
  'Santos',
];
const HEADLINE_WORDS: string[] = ['with precision.', 'with clarity.', 'with confidence.'];

const LONGEST_WORD = HEADLINE_WORDS.reduce((longest, word) =>
  word.length > longest.length ? word : longest,
);
type FeedItem = { id: number; ship: Ship };

/* ------------------------------------------------------------------ */
/* Shared class strings (light first, dark: overrides after)           */
/* ------------------------------------------------------------------ */

const BTN =
  'relative inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-[10px] px-[22px] text-[15px] font-semibold leading-[normal] no-underline transition-[transform,box-shadow,background,border-color] duration-[220ms] ease-[ease] motion-reduce:transition-none max-[520px]:w-full';

const BTN_GLOW =
  'border border-transparent bg-[linear-gradient(105deg,#d94f55,#ca6254_52%,#b85b66)] text-white shadow-[0_9px_24px_rgba(217,79,85,0.23),inset_0_1px_0_rgba(255,255,255,0.24)] hover:bg-[linear-gradient(105deg,#c9434b,#b94e58)] hover:shadow-[0_13px_28px_rgba(217,79,85,0.3)] hover:[transform:translateY(-2px)]';

const BTN_GLASS =
  'border border-[#d4e3ec] bg-white/[0.68] text-[#244b65] backdrop-blur-[12px] hover:border-[#b9d1df] hover:bg-white hover:[transform:translateY(-2px)] dark:border-[#2a4a5f] dark:bg-[#0f2231]/70 dark:text-[#cfe3ee] dark:hover:border-[#3b6682] dark:hover:bg-[#13293a]';

const CARD =
  'absolute z-[5] rounded-xl border border-[rgba(202,220,232,0.88)] bg-white/[0.82] shadow-[0_14px_38px_rgba(35,75,99,0.11),0_2px_7px_rgba(35,75,99,0.05)] backdrop-blur-[16px] motion-reduce:animate-none dark:border-[rgba(36,68,88,0.9)] dark:bg-[#0f2231]/80 dark:shadow-[0_14px_38px_rgba(0,0,0,0.45),0_2px_7px_rgba(0,0,0,0.3)]';

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  const [noWebgl, setNoWebgl] = useState(false);

  // Three starting rows, then a new one slides in at the top every few seconds.
  const [feed, setFeed] = useState<FeedItem[]>(() =>
    SHIPS.slice(0, 3).map((ship, id) => ({ id, ship })),
  );
  const nextRef = useRef(3);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const timer = setInterval(() => {
      const id = nextRef.current++;
      setFeed((prev) => [{ id, ship: SHIPS[id % SHIPS.length] }, ...prev].slice(0, 3));
    }, 3200);

    return () => clearInterval(timer);
  }, []);

  // Magnetic buttons (fine pointers only, skipped for reduced motion).
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reduce || !finePointer || !rootRef.current) return;

    const cleanups: Array<() => void> = [];

    rootRef.current.querySelectorAll<HTMLElement>('[data-magnet]').forEach((el) => {
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
      };
      const onLeave = () => {
        el.style.transform = '';
      };

      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerleave', onLeave);
      cleanups.push(() => {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerleave', onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section
      ref={rootRef}
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate min-h-[max(900px,100svh)] overflow-hidden px-6 pt-[142px] leading-normal text-[#172b3b] antialiased dark:text-[#e6eef3] [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-[3px] [&_:focus-visible]:outline-[#d94f55] max-[960px]:min-h-[880px] max-[960px]:pt-[126px] max-[640px]:min-h-[790px] max-[640px]:px-4 max-[640px]:pt-[112px]"
    >
      {/* background */}
      <div
        className="absolute inset-0 z-[-1] bg-[radial-gradient(ellipse_at_50%_82%,rgba(80,167,198,0.16),transparent_48%),linear-gradient(180deg,#fbfdff_0%,#f2f8fc_66%,#eaf4fa_100%)] dark:bg-[radial-gradient(ellipse_at_50%_82%,rgba(40,130,170,0.24),transparent_50%),linear-gradient(180deg,#06121b_0%,#0a1b28_66%,#0d2333_100%)]"
        aria-hidden="true"
      >
        <i className="pointer-events-none absolute -left-[190px] top-[18%] size-[420px] rounded-full bg-[#72c6d7] opacity-20 blur-[75px] dark:opacity-[0.14]" />
        <i className="pointer-events-none absolute -right-[180px] top-[24%] size-[420px] rounded-full bg-[#f1a7a0] opacity-20 blur-[75px] dark:bg-[#d94f55] dark:opacity-[0.12]" />
        <i className="pointer-events-none absolute -bottom-[280px] left-[42%] size-[420px] rounded-full bg-[#8ab9df] opacity-20 blur-[75px] dark:bg-[#2d86b8] dark:opacity-[0.18]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(35,75,99,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(35,75,99,0.16)_1px,transparent_1px)] bg-[size:58px_58px] opacity-30 [mask-image:linear-gradient(to_bottom,transparent_4%,#000_55%,transparent_100%)] dark:bg-[linear-gradient(rgba(120,190,230,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(120,190,230,0.09)_1px,transparent_1px)] dark:opacity-20" />{' '}
      </div>

      {/* copy */}
      <div className="relative z-[4] mx-auto flex max-w-[940px] flex-col items-center text-center max-[640px]:max-w-[540px]">
        <p className="inline-flex items-center gap-2 rounded-full border border-[#d9e8f0] bg-white/[0.76] px-3 py-1.5 text-[13px] font-medium leading-[normal] text-[#42677f] shadow-[0_5px_18px_rgba(46,95,125,0.06)] backdrop-blur-[12px] dark:border-[#244458] dark:bg-[#0f2231]/75 dark:text-[#8fb4c8] dark:shadow-[0_5px_18px_rgba(0,0,0,0.3)]">
          <span
            className="size-2 rounded-full bg-[#23a58f] shadow-[0_0_0_4px_rgba(35,165,143,0.12),0_0_12px_rgba(35,165,143,0.38)] animate-[hero-pulse_2.2s_ease-in-out_infinite] motion-reduce:animate-none"
            aria-hidden="true"
          />
          Vietnam trade intelligence platform
        </p>

        <h1
          id="hero-title"
          aria-label="Unlock Vietnam trade intelligence"
          className="mt-[22px] text-[length:clamp(42px,6vw,78px)] font-bold leading-[1.08] tracking-[-0.045em] text-[#18364b] [text-shadow:0_2px_24px_rgba(255,255,255,0.72)] dark:text-[#f1f6f9] dark:[text-shadow:0_2px_24px_rgba(0,0,0,0.5)] max-[640px]:text-[length:clamp(40px,10vw,58px)]"
        >
          <span className="block">Unlock Vietnam trade intelligence</span>
          <span className="block">
            in{' '}
            <span className="inline-grid align-baseline text-left">
              <span
                className="invisible col-start-1 row-start-1 whitespace-nowrap"
                aria-hidden="true"
              >
                {LONGEST_WORD}
              </span>
              <span className="col-start-1 row-start-1 whitespace-nowrap bg-[linear-gradient(100deg,#d94f55_4%,#d78349_48%,#238da9_100%)] bg-clip-text text-transparent dark:bg-[linear-gradient(100deg,#ff6a70_4%,#f0a064_48%,#4cc2d8_100%)]">
                <Typewriter
                  words={HEADLINE_WORDS}
                  loop={0}
                  cursor
                  cursorStyle="|"
                  typeSpeed={70}
                  deleteSpeed={40}
                  delaySpeed={1800}
                />
              </span>
            </span>
          </span>
        </h1>

        <p className="mt-5 max-w-[580px] text-[length:clamp(16px,1.5vw,19px)] leading-[1.65] text-[#536f82] dark:text-[#9fb6c5] max-[640px]:max-w-[420px] max-[640px]:text-[15px]">
          Explore comprehensive Vietnam import and export data with shipment-level insights into
          products, HS codes, exporters, importers, and global trading partners. Discover market
          opportunities and make informed decisions with actionable Vietnam trade intelligence.
        </p>

        <div className="mt-[26px] flex flex-wrap justify-center gap-3 max-[520px]:w-full">
          <a className={`${BTN} ${BTN_GLOW}`} href="#platform" data-magnet>
            Explore the platform
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <path
                d="M4 10h11M11 5l5 5-5 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a className={`${BTN} ${BTN_GLASS}`} href="#tour" data-magnet>
            <span
              className="grid size-[26px] place-items-center rounded-full bg-[#eaf3f8] text-[#214d6c] dark:bg-[#1a3548] dark:text-[#cfe3ee]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 12 12" width="10" height="10">
                <path d="M3 1.8v8.4L10 6z" fill="currentColor" />
              </svg>
            </span>
            Watch the tour
          </a>
        </div>
      </div>

      {/* the globe (Three.js): oversized and cropped by the bottom of the hero */}
      <div
        className={`pointer-events-none absolute bottom-[-620px] left-1/2 z-[1] m-0 h-[1440px] w-[1500px] [transform:translateX(-50%)] animate-[hero-rise_1.1s_cubic-bezier(0.2,0.75,0.25,1)_both] motion-reduce:animate-none max-[1180px]:bottom-[-450px] max-[1180px]:w-[1120px] max-[960px]:bottom-[-410px] max-[960px]:h-[820px] max-[960px]:w-[980px] max-[640px]:bottom-[-350px] max-[640px]:h-[680px] max-[640px]:w-[760px] ${
          noWebgl
            ? "before:absolute before:inset-[12%] before:rounded-full before:border before:border-[#cbd4da] before:bg-[#e1e7eb] before:content-[''] dark:before:border-[#2a4a5f] dark:before:bg-[#16384f]"
            : ''
        }`}
      >
        <p className="sr-only">
          Animated globe showing shipping lanes from Vietnam to ports around the world.
        </p>
        {/* theme="auto" follows <html class="dark"> or the OS setting */}
        <GlobeScene onUnsupported={() => setNoWebgl(true)} />
      </div>

      {/* floating interface cards */}
      <aside
        aria-label="Example of a live shipment feed"
        className={`${CARD} left-[max(24px,5.5vw)] top-[59%] w-[280px] p-4 animate-[hero-float_6s_ease-in-out_infinite] max-[1180px]:top-[64%] max-[1180px]:w-[245px] max-[960px]:bottom-[118px] max-[960px]:left-[22px] max-[960px]:top-auto max-[960px]:w-[220px] max-[640px]:hidden`}
      >
        <header className="mb-2 flex items-center gap-2 text-[12px] font-semibold leading-[normal] text-[#536b7c] dark:text-[#9fb6c5]">
          <span className="relative size-2 rounded-full bg-[#1fa58b] shadow-[0_0_0_4px_rgba(31,165,139,0.12)] after:absolute after:-inset-[5px] after:rounded-full after:border after:border-[rgba(31,165,139,0.45)] after:animate-[hero-pulse_2s_ease-out_infinite] after:content-[''] motion-reduce:after:animate-none" />
          Live shipment feed
        </header>
        <ul>
          {feed.map(({ id, ship }) => (
            <li
              key={id}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 border-t border-[#dce7ee] py-[9px] text-[13px] dark:border-[#1f3b4f]"
            >
              <span
                className={`rounded-[5px] bg-[#e8f3f7] px-[7px] py-[3px] text-[11px] font-medium leading-[normal] text-[#28728b] dark:bg-[#15344a] dark:text-[#6fc8dc]`}
              >
                {ship[0]}
              </span>
              <span className="truncate font-medium text-[#172b3b] dark:text-[#e6eef3]">
                {ship[1]}
              </span>
              <span
                className={`text-[11px] font-normal leading-[normal] text-[#8193a0] dark:text-[#7d97a8]`}
              >
                {ship[2]}
              </span>
            </li>
          ))}
        </ul>
      </aside>

      <aside
        aria-label="Example of a lane spotlight"
        className={`${CARD} right-[max(24px,5.5vw)] top-[57%] w-[260px] p-4 animate-[hero-float_6s_ease-in-out_-2.4s_infinite] max-[1180px]:top-[62%] max-[1180px]:w-[235px] max-[960px]:bottom-[118px] max-[960px]:right-[22px] max-[960px]:top-auto max-[960px]:w-[220px] max-[640px]:hidden`}
      >
        <span
          className={`inline-block rounded-[5px] bg-[#fff0ed] px-2 py-[3px] text-[11px] font-medium uppercase leading-[normal] tracking-[0.06em] text-[#b84b4f] dark:bg-[#3a1d22] dark:text-[#ff8f94]`}
        >
          Lane spotlight
        </span>
        <h2 className="mt-2.5 text-[17px] font-semibold tracking-[-0.02em]">
          Cát Lái <i className="mx-1 not-italic text-[#1c9db8] dark:text-[#4cc2d8]">→</i> Los
          Angeles
        </h2>
        <svg
          className="mt-2.5 block h-auto w-full overflow-visible"
          viewBox="0 0 240 72"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hero-sg" x1="0" x2="1">
              <stop offset="0" stopColor="#5B3DF5" />
              <stop offset="0.6" stopColor="#FF3D9A" />
              <stop offset="1" stopColor="#13C8FF" />
            </linearGradient>
            <linearGradient id="hero-sa" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FF3D9A" stopOpacity="0.28" />
              <stop offset="1" stopColor="#FF3D9A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            className="opacity-90"
            d="M0 56 C22 54 30 42 50 46 S88 24 110 32 S152 44 174 24 S216 12 240 8 L240 72 L0 72 Z"
            fill="url(#hero-sa)"
          />
          <path
            className="[stroke-dasharray:360] [stroke-dashoffset:360] animate-[hero-draw_2.2s_0.5s_ease_forwards] motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]"
            d="M0 56 C22 54 30 42 50 46 S88 24 110 32 S152 44 174 24 S216 12 240 8"
            fill="none"
            stroke="url(#hero-sg)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle
            className="fill-white animate-[hero-end_2s_ease-in-out_infinite] motion-reduce:animate-none dark:fill-[#0f2231]"
            cx="240"
            cy="8"
            r="4.5"
            stroke="#FF3D9A"
            strokeWidth="2.5"
          />
        </svg>
        <p className="mt-1.5 flex gap-2 text-[12px] text-[#8193a0] dark:text-[#7d97a8]">
          <b className="font-semibold text-[#25866e] dark:text-[#4fd1b0]">▲ Rising</b>{' '}
          <span>12-week volume</span>
        </p>
      </aside>

      <aside
        aria-label="Example of a new record alert"
        className={`${CARD} bottom-[72px] right-[17%] flex items-center gap-3 p-3 animate-[hero-float_6s_ease-in-out_-4s_infinite] max-[1180px]:right-[12%] max-[960px]:hidden`}
      >
        <span
          className="grid size-[30px] shrink-0 place-items-center rounded-lg bg-[#e7f0ea] text-[#25866e] dark:bg-[#12372f] dark:text-[#4fd1b0]"
          aria-hidden="true"
        >
          <svg viewBox="0 0 16 16" width="12" height="12">
            <path
              d="M3 8.5l3.2 3L13 4.5"
              fill="none"
              stroke="#fff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <div>
          <strong className="block text-[13px]">New record detected</strong>
          <span className={`text-[11px] text-[#536b7c] dark:text-[#9fb6c5]`}>
            HS 0901.11 → LAX · just now
          </span>
        </div>
      </aside>

      {/* ports marquee */}
      <div
        className="absolute inset-x-0 bottom-0 z-[6] overflow-hidden border-t border-[rgba(194,213,226,0.8)] bg-[rgba(247,251,253,0.78)] py-[18px] backdrop-blur-[12px] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] dark:border-[rgba(60,100,125,0.5)] dark:bg-[rgba(8,20,30,0.72)] max-[640px]:py-[13px]"
        aria-hidden="true"
      >
        <div className="flex w-max animate-[hero-marquee_60s_linear_infinite] motion-reduce:animate-none">
          {[...PORTS, ...PORTS].map((port, i) => (
            <span
              key={i}
              className={`inline-flex items-center whitespace-nowrap text-[12px] font-medium uppercase leading-[normal] tracking-[0.1em] text-[#648093] after:mx-6 after:text-[14px] after:text-[#d36a69] after:content-['·'] dark:text-[#7d97a8] dark:after:text-[#ff6a70] max-[640px]:text-[10px]`}
            >
              {port}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
