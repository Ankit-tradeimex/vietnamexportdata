'use client';

import { useState } from 'react';
import { Search, Sparkles, type LucideIcon } from 'lucide-react';
import { searchTabOrder, searchTabs, type SearchTab } from '@/lib/searchToggle';
import LiveSearchBar from '../common/LiveSearchBar';
import AiSearchBar from '../common/AISearchBar';

const iconFor: Record<SearchTab, LucideIcon> = {
  live: Search,
  ai: Sparkles,
};

export default function SearchToggle() {
  const [tab, setTab] = useState<SearchTab>('live');

  const content = searchTabs[tab];
  const activeIndex = searchTabOrder.indexOf(tab);

  return (
    <section aria-labelledby="search-title" className="px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#d9e8f0] bg-white/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#42677f] dark:border-[#244458] dark:bg-[#0f2231]/75 dark:text-[#8fb4c8]">
            <span className="size-2 rounded-full bg-[#23a58f] shadow-[0_0_0_4px_rgba(35,165,143,0.15)]" />
            {content.eyebrow}
          </p>

          <h2
            id="search-title"
            className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl dark:text-[#f1f6f9]"
          >
            {content.title}
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#536f82] sm:text-base dark:text-[#9fb6c5]">
            {content.description}
          </p>
        </div>

        {/* the switch */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="Search mode"
            className="relative grid grid-cols-2 rounded-full border border-[#d4e3ec] bg-white/80 p-1 backdrop-blur dark:border-[#244458] dark:bg-[#0f2231]/80"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-[#214d6c] shadow-[0_4px_12px_rgba(33,77,108,0.25)] transition-transform duration-300 ease-out motion-reduce:transition-none dark:bg-[#1d4f6e]"
              style={{ transform: `translateX(${activeIndex * 100}%)` }}
            />

            {searchTabOrder.map((code) => {
              const Icon = iconFor[code];
              const active = code === tab;

              return (
                <button
                  key={code}
                  type="button"
                  role="tab"
                  id={`search-tab-${code}`}
                  aria-selected={active}
                  aria-controls={`search-panel-${code}`}
                  onClick={() => setTab(code)}
                  className={`relative z-10 inline-flex min-w-[10.5rem] items-center justify-center gap-2 rounded-full px-5 py-2.5 font-heading text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    active
                      ? 'text-white'
                      : 'text-[#536b7c] hover:text-ink dark:text-[#9fb6c5] dark:hover:text-white'
                  }`}
                >
                  <Icon size={16} aria-hidden="true" />
                  {searchTabs[code].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* both panels stay on the page, so typed text is kept when you switch */}
        {searchTabOrder.map((code) => (
          <div
            key={code}
            role="tabpanel"
            id={`search-panel-${code}`}
            aria-labelledby={`search-tab-${code}`}
            hidden={tab !== code}
            className="mt-8"
          >
            {code === 'live' ? <LiveSearchBar /> : <AiSearchBar />}
          </div>
        ))}
      </div>
    </section>
  );
}
