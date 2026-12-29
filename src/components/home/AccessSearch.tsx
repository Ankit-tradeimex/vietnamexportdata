'use client';

import { MotionConfig, motion } from 'framer-motion';
import { Eye, Globe2, Target, type LucideIcon } from 'lucide-react';
import { ACCESS_SEARCH, type AccessCard } from '@/lib/accessSearch';

const ICONS: Record<AccessCard['icon'], LucideIcon> = {
  globe: Globe2,
  target: Target,
  eye: Eye,
};

// Home section: three glass cards. Uses the theme tokens from globals.css (brand, accent, ink).
export default function AccessSearch() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl">
          {/* heading */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink dark:border-white/10 dark:bg-white/5 dark:text-accent">
              {ACCESS_SEARCH.eyebrow}
            </span>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl dark:text-white">
              {ACCESS_SEARCH.title}{' '}
              <span className="bg-linear-to-r from-brand to-accent bg-clip-text text-transparent">
                {ACCESS_SEARCH.highlight}
              </span>
            </h2>
          </motion.div>

          {/* cards */}
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {ACCESS_SEARCH.cards.map((card, i) => {
              const Icon = ICONS[card.icon];
              return (
                <motion.li
                  key={card.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-white/10 dark:bg-transparent dark:bg-linear-to-br dark:from-white/[0.12] dark:to-white/[0.03] dark:shadow-none dark:backdrop-blur-xl"
                >
                  {/* soft glow that appears on hover */}
                  <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-brand/10 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100 dark:bg-brand/25" />

                  <div className="relative flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-slate-400 dark:text-white/40">
                      0{i + 1}
                    </span>
                    {!card.image && (
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-brand to-ink text-white shadow-md transition duration-300 group-hover:scale-110 group-hover:-rotate-3">
                        <Icon className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                    )}
                  </div>

                  {card.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={card.image}
                      alt=""
                      className="relative mt-6 h-40 w-full object-contain"
                    />
                  )}

                  <h3 className="relative mt-6 text-xl font-semibold leading-snug text-ink dark:text-white">
                    {card.title}
                  </h3>
                  <p className="relative mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-white/70">
                    {card.text}
                  </p>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}
