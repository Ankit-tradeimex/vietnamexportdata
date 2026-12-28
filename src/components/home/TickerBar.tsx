import { Globe, Scale, Ship, TrendingDown, TrendingUp, type LucideIcon } from 'lucide-react';
import {
  defaultTicker,
  type FeaturedItem,
  type TickerData,
  type TickerIcon,
  type TickerItem,
  type Trend,
} from '@/lib/tickerBar';

const iconFor: Record<TickerIcon, LucideIcon> = {
  scale: Scale,
  globe: Globe,
  ship: Ship,
  trend: TrendingUp,
};

const chipStyle: Record<Trend, string> = {
  up: 'bg-[#25866e]/10 text-[#25866e] dark:bg-[#4fd1b0]/10 dark:text-[#4fd1b0]',
  down: 'bg-[#d94f55]/10 text-[#d94f55] dark:bg-[#ff7a80]/10 dark:text-[#ff7a80]',
};

/* ------------------------------------------------------------------ */
/* Big card                                                            */
/* ------------------------------------------------------------------ */
function FeaturedCard({ item }: { item: FeaturedItem }) {
  const max = Math.max(...item.bars.map((bar) => bar.value));

  return (
    <div className="relative flex flex-col overflow-hidden rounded-3xl border border-[#d4e3ec] bg-[linear-gradient(135deg,#ffffff,#eef6fa_60%,#e1f0f5)] p-6 text-ink shadow-[0_24px_60px_rgba(35,75,99,0.12)] sm:p-8 dark:border-transparent dark:bg-[linear-gradient(135deg,#1b4560,#214d6c_55%,#1a7a93)] dark:text-white dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
      <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-[#4cc2d8]/20 blur-3xl dark:bg-[#4cc2d8]/25" />

      <div className="relative flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6b8394] dark:text-white/70">
          {item.label}
        </p>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#25866e]/10 px-2.5 py-1 text-xs font-bold text-[#25866e] dark:bg-white/15 dark:text-[#8ff0d4]">
          <TrendingUp size={14} aria-hidden="true" />
          {item.change}
        </span>
      </div>

      <p className="relative mt-4 font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl dark:text-white">
        {item.value}
      </p>
      <p className="relative mt-2 text-sm text-[#536b7c] dark:text-white/75">{item.note}</p>

      <div className="relative mt-8 flex items-end gap-4">
        {item.bars.map((bar, index) => {
          const latest = index === item.bars.length - 1;

          return (
            <div key={bar.year} className="flex flex-1 flex-col items-center gap-1.5">
              <span className="text-xs font-semibold text-[#42677f] dark:text-white/80">
                {bar.display}
              </span>
              <div
                className={`w-full rounded-t-lg ${
                  latest
                    ? 'bg-linear-to-t from-[#d94f55] to-[#f0a064]'
                    : 'bg-[#214d6c]/15 dark:bg-white/25'
                }`}
                style={{ height: `${Math.round((bar.value / max) * 80)}px` }}
              />
              <span className="text-xs text-[#8193a0] dark:text-white/60">{bar.year}</span>
            </div>
          );
        })}
      </div>

      <p className="relative mt-6 inline-flex w-fit items-center rounded-full border border-[#d4e3ec] bg-white/70 px-3 py-1.5 text-xs font-medium text-[#42677f] dark:border-white/20 dark:bg-white/10 dark:text-white/90">
        {item.chip}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Small cards                                                         */
/* ------------------------------------------------------------------ */

function StatCard({ item }: { item: TickerItem }) {
  const Icon = iconFor[item.icon];
  const { change, trend } = item;

  return (
    <li className="flex flex-col justify-between gap-5 rounded-2xl border border-[#d4e3ec] bg-white/80 p-5 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(35,75,99,0.12)] dark:border-[#244458] dark:bg-[#0f2231]/80 dark:hover:shadow-[0_16px_36px_rgba(0,0,0,0.45)]">
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-[#159eb5]/15 text-[#0f7f93] dark:text-[#4cc2d8]">
          <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
        </span>

        {change && trend && (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${chipStyle[trend]}`}
          >
            {trend === 'up' ? (
              <TrendingUp size={13} aria-hidden="true" />
            ) : (
              <TrendingDown size={13} aria-hidden="true" />
            )}
            {change}
          </span>
        )}
      </div>

      <div>
        <p className="font-heading text-2xl font-bold text-ink dark:text-[#f1f6f9]">{item.value}</p>
        <p className="mt-1 text-[13px] leading-snug text-[#536b7c] dark:text-[#9fb6c5]">
          {item.label}
        </p>
      </div>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

type TickerBarProps = {
  data?: TickerData;
};

export default function TickerBar({ data = defaultTicker }: TickerBarProps) {
  return (
    <section aria-label="Vietnam trade at a glance" className="relative z-10 px-4 pt-10 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-4 lg:grid-cols-2">
          <FeaturedCard item={data.featured} />

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-rows-2">
            {data.items.map((item) => (
              <StatCard key={item.label} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
