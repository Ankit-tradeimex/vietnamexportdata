'use client';

import { MotionConfig, motion } from 'framer-motion';
import {
  Anchor,
  ArrowLeftRight,
  BarChart3,
  FileText,
  Handshake,
  Ship,
  Tag,
  type LucideIcon,
} from 'lucide-react';
import { TOP_MARKETS } from '@/lib/topMarkets';

const ICONS: Record<string, LucideIcon> = {
  ship: Ship,
  handshake: Handshake,
  swap: ArrowLeftRight,
  chart: BarChart3,
  tag: Tag,
  anchor: Anchor,
};

// position of each chip around the map (percent of the diagram box, desktop only)
const POS: Record<string, { left?: string; right?: string; top: string }> = {
  tl: { left: '0%', top: '2%' },
  tr: { right: '0%', top: '2%' },
  ml: { left: '0%', top: '40%' },
  mr: { right: '0%', top: '40%' },
  bl: { left: '0%', top: '80%' },
  br: { right: '0%', top: '80%' },
};

// simplified outline of Vietnam (placeholder until a real map is supplied)
function VietnamMap() {
  return (
    <svg viewBox="0 0 100 200" className="h-full w-full" aria-hidden="true" focusable="false">
      <path
        d="M42 4 L56 10 L60 24 L56 36 L62 48 L58 60 L64 74 L70 90 L74 108 L72 124 L78 140 L84 158 L80 172 L70 184 L62 196 L58 186 L52 170 L46 150 L40 130 L36 112 L30 96 L26 78 L30 62 L34 48 L30 34 L34 20 Z"
        className="fill-brand drop-shadow-lg"
      />
      <circle cx="46" cy="22" r="4" className="fill-accent" />
    </svg>
  );
}

function Chip({
  title,
  tags,
  icon,
  delay,
  className = '',
  style,
}: {
  title: string;
  tags: readonly string[];
  icon: string;
  delay: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const Icon = ICONS[icon];
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay }}
      style={style}
      className={`group flex items-center gap-3 rounded-2xl border border-white/25 bg-white/15 px-4 py-3 text-white shadow-xl backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/25 ${className}`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-md transition group-hover:scale-110">
        <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold leading-tight">{title}</span>
        <span className="mt-1 block truncate text-[11px] text-white/75">{tags.join('  ·  ')}</span>
      </span>
    </motion.div>
  );
}

// Home section: the intro text on the left, a map of Vietnam with six linked topics on the right.
export default function TopTradeMarkets() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="px-4 py-12 sm:py-16">
        <div className="relative mx-auto w-full overflow-hidden rounded-[2rem] bg-linear-to-br from-ink via-[#1c3d55] to-brand p-6 text-white shadow-2xl sm:p-10">
          {/* soft glows */}
          <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-brand/40 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
            {/* left: text */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                <FileText className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {TOP_MARKETS.title} <span className="text-accent">{TOP_MARKETS.highlight}</span>
              </h2>
              <p className="mt-6 text-[15px] leading-relaxed text-white/85">{TOP_MARKETS.text}</p>
            </motion.div>

            {/* right: the map with linked topics (desktop: around the map, phone: a grid below) */}
            <div>
              <div className="relative mx-auto hidden h-[360px] w-full md:block">
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                  focusable="false"
                >
                  {[
                    [22, 14],
                    [78, 14],
                    [18, 48],
                    [82, 48],
                    [22, 84],
                    [78, 84],
                  ].map(([x, y]) => (
                    <line
                      key={`${x}-${y}`}
                      x1="50"
                      y1="50"
                      x2={x}
                      y2={y}
                      className="stroke-white/35"
                      strokeWidth="0.25"
                      strokeDasharray="1 1.2"
                    />
                  ))}
                </svg>

                {/* the central map */}
                <div className="absolute left-1/2 top-1/2 flex h-52 w-52 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-2xl">
                  <div className="h-[62%] w-[62%]">
                    {TOP_MARKETS.mapImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={TOP_MARKETS.mapImage}
                        alt=""
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <VietnamMap />
                    )}
                  </div>
                </div>

                {TOP_MARKETS.chips.map((chip, i) => (
                  <Chip
                    key={chip.title}
                    title={chip.title}
                    tags={chip.tags}
                    icon={chip.icon}
                    delay={i * 0.08}
                    className="absolute w-[36%]"
                    style={POS[chip.pos]}
                  />
                ))}
              </div>

              {/* phones and tablets: a simple grid under the map */}
              <div className="flex flex-col gap-6 md:hidden">
                <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-full bg-white/90 shadow-2xl">
                  <div className="h-[62%] w-[62%]">
                    {TOP_MARKETS.mapImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={TOP_MARKETS.mapImage}
                        alt=""
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <VietnamMap />
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {TOP_MARKETS.chips.map((chip, i) => (
                    <Chip
                      key={chip.title}
                      title={chip.title}
                      tags={chip.tags}
                      icon={chip.icon}
                      delay={i * 0.05}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
