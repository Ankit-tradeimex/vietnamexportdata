'use client';

import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowRight, Hash, Package, Search } from 'lucide-react';
import {
  liveSearchPath,
  searchExamples,
  searchModes,
  tradeFlows,
  type Choice,
  type SearchExample,
  type SearchMode,
  type TradeFlow,
} from '@/lib/liveSearch';
import { splitLocale, withLocale } from '@/lib/i18n';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

const fieldLabel =
  'text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6b8394] dark:text-[#7d97a8]';

const inputStyle =
  'h-12 w-full rounded-xl border border-[#d4e3ec] bg-white pl-11 pr-4 text-[15px] text-ink placeholder:text-[#8aa0ae] focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15 dark:border-[#244458] dark:bg-[#0a1b28] dark:text-[#e6eef3] dark:placeholder:text-[#5f7a8c]';

/* ------------------------------------------------------------------ */
/* A switch with two or more choices (works for any kind of value)     */
/* ------------------------------------------------------------------ */

type SegmentedProps<T extends string> = {
  label: string;
  options: Choice<T>[];
  value: T;
  onChange: (value: T) => void;
};

function Segmented<T extends string>({ label, options, value, onChange }: SegmentedProps<T>) {
  return (
    <div>
      <p className={fieldLabel}>{label}</p>

      <div
        role="group"
        aria-label={label}
        className="mt-1.5 grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-[#eef4f8] p-1 dark:bg-[#16303f]"
      >
        {options.map((option) => {
          const active = option.value === value;

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className={`h-10 rounded-lg px-3 font-heading text-sm font-semibold transition-all duration-200 ${focusRing} ${
                active
                  ? 'bg-white text-ink shadow-[0_2px_8px_rgba(35,75,99,0.12)] dark:bg-[#1d4f6e] dark:text-white dark:shadow-none'
                  : 'text-[#536b7c] hover:text-ink dark:text-[#9fb6c5] dark:hover:text-white'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The search section                                                  */
/* ------------------------------------------------------------------ */

export default function LiveSearchBar() {
  const pathname = usePathname() ?? '/';
  const { locale } = splitLocale(pathname);

  const [flow, setFlow] = useState<TradeFlow>('import');
  const [mode, setMode] = useState<SearchMode>('data');
  const [product, setProduct] = useState('');
  const [hs, setHs] = useState('');
  const productRef = useRef<HTMLInputElement>(null);

  const canSearch = product.trim() !== '' || hs.trim() !== '';

  const pickExample = (example: SearchExample) => {
    setProduct(example.product);
    setHs(example.hs);
    productRef.current?.focus();
  };

  return (
    <section aria-labelledby="live-search-title" className="px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#d9e8f0] bg-white/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#42677f] dark:border-[#244458] dark:bg-[#0f2231]/75 dark:text-[#8fb4c8]">
            <span className="size-2 rounded-full bg-[#23a58f] shadow-[0_0_0_4px_rgba(35,165,143,0.15)]" />
            Try before you subscribe
          </p>

          <h2
            id="live-search-title"
            className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl dark:text-[#f1f6f9]"
          >
            Live import-export data search
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#536f82] sm:text-base dark:text-[#9fb6c5]">
            Want to see what real Vietnam import-export data looks like? Enter a product, an HS
            code, or both.
          </p>
        </div>

        <form
          method="get"
          action={withLocale(liveSearchPath, locale)}
          className="relative mt-8 overflow-hidden rounded-3xl border border-[#d4e3ec] bg-white/85 p-5 shadow-[0_24px_60px_rgba(35,75,99,0.13)] backdrop-blur sm:p-6 dark:border-[#244458] dark:bg-[#0f2231]/85 dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
        >
          <input type="hidden" name="flow" value={flow} />
          <input type="hidden" name="type" value={mode} />

          <div className="grid gap-4 sm:grid-cols-2">
            <Segmented label="Trade flow" options={tradeFlows} value={flow} onChange={setFlow} />
            <Segmented label="Search type" options={searchModes} value={mode} onChange={setMode} />
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
            <label className="block">
              <span className={fieldLabel}>Product description</span>
              <span className="relative mt-1.5 block">
                <Package
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#7d97a8]"
                  aria-hidden="true"
                />
                <input
                  ref={productRef}
                  type="text"
                  name="product"
                  value={product}
                  onChange={(event) => setProduct(event.target.value)}
                  placeholder="e.g. Laptops, Coffee"
                  autoComplete="off"
                  className={inputStyle}
                />
              </span>
            </label>

            <label className="block">
              <span className={fieldLabel}>HS code</span>
              <span className="relative mt-1.5 block">
                <Hash
                  size={18}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#7d97a8]"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  name="hs"
                  inputMode="decimal"
                  value={hs}
                  onChange={(event) => setHs(event.target.value.replace(/[^\d.]/g, ''))}
                  placeholder="e.g. 8471.30"
                  autoComplete="off"
                  className={inputStyle}
                />
              </span>
            </label>

            <button
              type="submit"
              disabled={!canSearch}
              className={`group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[linear-gradient(105deg,#d94f55,#ca6254_52%,#b85b66)] px-8 font-heading text-[15px] font-bold text-white shadow-[0_9px_24px_rgba(217,79,85,0.23),inset_0_1px_0_rgba(255,255,255,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_13px_28px_rgba(217,79,85,0.3)] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 ${focusRing}`}
            >
              <Search size={18} aria-hidden="true" />
              Search
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </form>

        <ul className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <li className="text-sm text-[#7d97a8]">Try:</li>
          {searchExamples.map((example) => (
            <li key={example.hs}>
              <button
                type="button"
                onClick={() => pickExample(example)}
                className={`rounded-full border border-[#d4e3ec] bg-white/70 px-3.5 py-1.5 text-sm font-medium text-[#42677f] transition-colors hover:border-brand hover:text-brand dark:border-[#244458] dark:bg-[#0f2231]/70 dark:text-[#9fb6c5] dark:hover:border-[#ff7a80] dark:hover:text-[#ff7a80] ${focusRing}`}
              >
                {example.product}
                <span className="ml-1.5 text-[#8aa0ae] dark:text-[#5f7a8c]">{example.hs}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
