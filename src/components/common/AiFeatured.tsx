import Image from 'next/image';
import AiIllustration from '@/components/common/AiIllustration';
import {
  ArrowRight,
  Building2,
  FileText,
  Hash,
  MessageSquareText,
  Ship,
  TrendingUp,
  Truck,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';

import {
  defaultAiFeatured,
  type AiChart,
  type AiFeaturedContent,
  type AiIconName,
  type AiStat,
  type AiTone,
} from '@/lib/aiFeatured';

const ICONS: Record<AiIconName, LucideIcon> = {
  chat: MessageSquareText,
  buyers: UsersRound,
  shipments: Ship,
  suppliers: Truck,
  company: Building2,
  hs: Hash,
  market: TrendingUp,
  report: FileText,
};

const TONES: Record<AiTone, string> = {
  teal: 'from-[#159eb5] to-[#4cc2d8]',
  red: 'from-[#d94f55] to-[#ff7a80]',
  amber: 'from-[#d58b2d] to-[#f0b15a]',
  navy: 'from-[#234b63] to-[#3d7fa5]',
};

// Where each stat card floats on desktop (first, second, third stat).
const STAT_SLOTS: string[] = [
  'lg:-left-6 lg:top-10',
  'lg:left-10 lg:bottom-8',
  'lg:-right-4 lg:bottom-12',
];

const CARD =
  'rounded-2xl border border-[#dbe6ec] bg-white/90 p-4 shadow-xl shadow-[#234b63]/15 backdrop-blur dark:border-[#244458] dark:bg-[#0f2231]/85 dark:shadow-black/40';

function Scene({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <div className={className}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 896px, 100vw"
        className="object-cover"
      />
    </div>
  );
}

function StatCard({ stat }: { stat: AiStat }) {
  return (
    <div className={CARD}>
      <p className="text-xs font-medium text-[#4a6678] dark:text-[#9fb6c5]">{stat.label}</p>
      <p className="mt-1 bg-linear-to-r from-[#234b63] to-[#159eb5] bg-clip-text text-2xl font-bold text-transparent dark:from-[#e6eef3] dark:to-[#4cc2d8]">
        {stat.value}
      </p>
      {stat.note && (
        <p className="mt-0.5 text-xs font-medium text-[#0f7f93] dark:text-[#4fd1b0]">{stat.note}</p>
      )}
    </div>
  );
}

function ChartCard({ chart }: { chart: AiChart }) {
  const max = Math.max(...chart.bars.map((bar) => bar.value));
  return (
    <div className={`${CARD} w-full lg:w-64`}>
      <p className="text-xs font-semibold text-[#234b63] dark:text-[#f1f6f9]">{chart.title}</p>
      <ul className="mt-3 space-y-1.5">
        {chart.bars.map((bar, index) => (
          <li key={bar.label} className="flex items-center gap-2 text-xs">
            <span className="w-11 shrink-0 text-[#4a6678] dark:text-[#9fb6c5]">{bar.label}</span>
            <span className="h-2 flex-1 rounded-full bg-[#e3edf2] dark:bg-[#16303f]">
              <span
                className={`block h-full rounded-full bg-linear-to-r ${
                  index === 0 ? TONES.red : TONES.teal
                }`}
                style={{ width: `${(bar.value / max) * 100}%` }}
              />
            </span>
            <span className="w-9 shrink-0 text-right font-medium text-[#234b63] dark:text-[#e6eef3]">
              {bar.value}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[10px] text-[#7d97a8]">{chart.source}</p>
    </div>
  );
}

function Floating({
  className,
  delay,
  children,
}: {
  className: string;
  delay: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`hidden lg:absolute lg:block ${className}`}>
      <div
        className="animate-[ai-float_6s_ease-in-out_infinite] motion-reduce:animate-none"
        style={{ animationDelay: delay }}
      >
        {children}
      </div>
    </div>
  );
}

type AiFeaturedProps = { data?: AiFeaturedContent };

export default function AiFeatured({ data = defaultAiFeatured }: AiFeaturedProps) {
  return (
    <section
      aria-labelledby="ai-featured-title"
      className="relative overflow-hidden bg-[#f3f8fb] px-4 py-16 dark:bg-[#071520] sm:px-6 lg:py-24"
    >
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-[#d94f55]/15 blur-3xl dark:bg-[#d94f55]/20" />
      <div className="pointer-events-none absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-[#159eb5]/20 blur-3xl dark:bg-[#159eb5]/25" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#159eb5]/30 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#0f7f93] dark:border-[#4cc2d8]/30 dark:bg-white/5 dark:text-[#4cc2d8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d94f55]" />
            {data.badge}
          </p>
          <h2
            id="ai-featured-title"
            className="mt-5 text-3xl font-bold text-[#234b63] dark:text-[#f1f6f9] sm:text-5xl"
          >
            {data.title}{' '}
            <span className="bg-linear-to-r from-[#d94f55] to-[#159eb5] bg-clip-text text-transparent">
              {data.highlight}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[#4a6678] dark:text-[#9fb6c5]">
            {data.description}
          </p>
        </div>

        {/* Picture with floating cards (desktop) */}
        <div className="relative mx-auto mt-12 max-w-5xl">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#dbe6ec] shadow-2xl shadow-[#234b63]/10 dark:border-[#244458] dark:shadow-black/40">
            {data.image.light && data.image.dark ? (
              <>
                <Scene
                  src={data.image.light}
                  alt={data.image.alt}
                  className="absolute inset-0 dark:hidden"
                />
                <Scene
                  src={data.image.dark}
                  alt={data.image.alt}
                  className="absolute inset-0 hidden dark:block"
                />
              </>
            ) : (
              <AiIllustration label={data.image.alt} />
            )}
          </div>

          {data.stats.slice(0, STAT_SLOTS.length).map((stat, index) => (
            <Floating key={stat.label} className={STAT_SLOTS[index]} delay={`${index * 1.2}s`}>
              <StatCard stat={stat} />
            </Floating>
          ))}
          <Floating className="lg:-right-6 lg:top-6" delay="0.6s">
            <ChartCard chart={data.chart} />
          </Floating>
        </div>

        {/* Phones and tablets: cards under the picture */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
          {data.stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
          <div className="col-span-2 sm:col-span-3">
            <ChartCard chart={data.chart} />
          </div>
        </div>

        {/* Feature chips */}
        <ul className="mt-12 flex flex-wrap justify-center gap-3">
          {data.chips.map((chip) => {
            const Icon = ICONS[chip.icon];
            return (
              <li
                key={chip.title}
                className="flex items-center gap-2 rounded-full border border-[#dbe6ec] bg-white/80 py-1.5 pl-1.5 pr-4 text-sm font-medium text-[#234b63] dark:border-[#244458] dark:bg-white/5 dark:text-[#e6eef3]"
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full bg-linear-to-br ${TONES[chip.tone]}`}
                >
                  <Icon className="h-4 w-4 text-white" aria-hidden="true" />
                </span>
                {chip.title}
              </li>
            );
          })}
        </ul>

        <div className="mt-10 text-center">
          <a
            href={data.cta.url}
            className="inline-flex items-center gap-2 rounded-full bg-[#d94f55] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c3434a]"
          >
            {data.cta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
