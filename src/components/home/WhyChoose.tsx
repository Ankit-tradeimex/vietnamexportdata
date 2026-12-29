'use client';

import { MotionConfig, motion } from 'framer-motion';
import {
  Download,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { WHY_CHOOSE, type WhyReason } from '@/lib/whyChoose';

const ICONS: Record<WhyReason['icon'], LucideIcon> = {
  zap: Zap,
  shield: ShieldCheck,
  search: Search,
  download: Download,
  sliders: SlidersHorizontal,
};

// Home section: a bento grid. The first reason is the highlight and spans two columns.
export default function WhyChoose() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl">
          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
            className="text-center text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl dark:text-white"
          >
            {WHY_CHOOSE.title}{' '}
            <span className="bg-linear-to-r from-brand to-accent bg-clip-text text-transparent">
              {WHY_CHOOSE.highlight}
            </span>
          </motion.h2>

          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {WHY_CHOOSE.reasons.map((reason, i) => {
              const Icon = ICONS[reason.icon];
              const highlight = i === 0;
              return (
                <motion.li
                  key={reason.title}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`group relative flex min-h-[200px] flex-col overflow-hidden rounded-3xl p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    highlight
                      ? 'bg-linear-to-br from-brand to-ink text-white shadow-lg md:col-span-2'
                      : 'border border-slate-200 bg-white text-ink shadow-sm dark:border-white/10 dark:bg-transparent dark:bg-linear-to-br dark:from-white/[0.12] dark:to-white/[0.03] dark:text-white dark:backdrop-blur-xl'
                  }`}
                >
                  {/* soft light that follows the hover */}
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-2xl transition duration-500 group-hover:scale-125 ${
                      highlight ? 'bg-white/20' : 'bg-brand/10 dark:bg-brand/20'
                    }`}
                  />

                  <div className="relative flex items-start justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                        highlight
                          ? 'bg-white/15 text-white'
                          : 'bg-linear-to-br from-brand to-ink text-white shadow-md'
                      }`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span
                      className={`font-mono text-sm font-semibold ${highlight ? 'text-white/60' : 'text-slate-400 dark:text-white/40'}`}
                    >
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="relative mt-auto pt-8 text-2xl font-semibold leading-snug">
                    {reason.title}
                  </h3>
                  <p
                    className={`relative mt-2 text-[15px] leading-relaxed ${highlight ? 'text-white/85' : 'text-slate-600 dark:text-white/70'}`}
                  >
                    {reason.text}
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
