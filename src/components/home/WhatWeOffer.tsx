'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { BarChart3, ChevronRight, Sparkles, Ship, type LucideIcon } from 'lucide-react';
import { WHAT_WE_OFFER, type Offer } from '@/lib/whatWeOffer';

const ICONS: Record<Offer['icon'], LucideIcon> = {
  ship: Ship,
  chart: BarChart3,
  sparkles: Sparkles,
};

const SHOW_MS = 6000; // how long each offer stays open before the next one
const TICK_MS = 50; // progress bar update rate

// Split section: the offers on the left, the open offer's picture and sample record on the right.
// The open offer changes by itself, pauses while the pointer is over the section, and can be picked by hand.
export default function WhatWeOffer() {
  const reduce = useReducedMotion();
  const offers = WHAT_WE_OFFER.offers;
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const elapsed = useRef(0);

  useEffect(() => {
    if (reduce || paused) return undefined;
    const id = setInterval(() => {
      elapsed.current += TICK_MS;
      if (elapsed.current >= SHOW_MS) {
        elapsed.current = 0;
        setProgress(0);
        setActive((i) => (i + 1) % offers.length);
      } else {
        setProgress(elapsed.current / SHOW_MS);
      }
    }, TICK_MS);
    return () => clearInterval(id);
  }, [reduce, paused, offers.length]);

  const select = (i: number) => {
    elapsed.current = 0;
    setProgress(0);
    setActive(i);
  };

  const current = offers[active];

  return (
    <MotionConfig reducedMotion="user">
      <section
        className="px-4 py-20 sm:py-24"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="mx-auto w-full max-w-7xl">
          {/* heading */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl dark:text-white">
              {WHAT_WE_OFFER.title}{' '}
              <span className="bg-linear-to-r from-brand to-accent bg-clip-text text-transparent">
                {WHAT_WE_OFFER.highlight}
              </span>
            </h2>
          </motion.div>

          <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            {/* left: the offers */}
            <ol className="space-y-3">
              {offers.map((offer, i) => {
                const Icon = ICONS[offer.icon];
                const on = i === active;
                return (
                  <li key={offer.title}>
                    <button
                      type="button"
                      onClick={() => select(i)}
                      aria-pressed={on}
                      className={`group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition duration-300 ${
                        on
                          ? 'border-brand/40 bg-white shadow-lg dark:border-brand/40 dark:bg-white/[0.07]'
                          : 'border-slate-200 bg-transparent hover:translate-x-1 hover:border-slate-300 dark:border-white/10 dark:hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-sm font-semibold text-slate-400 dark:text-white/40">
                          0{i + 1}
                        </span>
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition duration-300 ${
                            on
                              ? 'bg-linear-to-br from-brand to-ink text-white shadow-md'
                              : 'bg-slate-100 text-ink dark:bg-white/10 dark:text-white'
                          }`}
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                        </span>
                        <span className="text-lg font-semibold text-ink dark:text-white">
                          {offer.title}
                        </span>
                        <ChevronRight
                          aria-hidden="true"
                          className={`ml-auto h-5 w-5 shrink-0 transition duration-300 ${
                            on ? 'rotate-90 text-brand' : 'text-slate-400 dark:text-white/40'
                          }`}
                        />
                      </div>

                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.div
                            key="body"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: 'easeOut' }}
                            className="overflow-hidden"
                          >
                            <p className="mt-4 pl-14 text-[15px] leading-relaxed text-slate-600 dark:text-white/70">
                              {offer.text}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* progress along the bottom of the open item */}
                      {on && (
                        <span className="absolute inset-x-0 bottom-0 h-1 bg-slate-100 dark:bg-white/10">
                          <span
                            className="block h-full origin-left bg-linear-to-r from-brand to-accent"
                            style={{ transform: `scaleX(${progress})` }}
                          />
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* right: the picture and sample record of the open offer */}
            <div className="relative min-h-[360px] overflow-hidden rounded-3xl border border-slate-200 bg-ink shadow-xl sm:min-h-[420px] dark:border-white/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="absolute inset-0"
                >
                  {current.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={current.image} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="relative h-full w-full bg-linear-to-br from-brand via-[#7a2b52] to-ink">
                      <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-accent/40 blur-3xl" />
                      <div className="absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
                      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:40px_40px]" />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {current.preview.length > 0 && (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`card-${active}`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.4, delay: 0.25 }}
                    className="absolute inset-x-6 bottom-6 max-w-sm rounded-2xl border border-white/30 bg-white/15 p-5 text-white shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:left-8"
                  >
                    <p className="text-xs uppercase tracking-[0.14em] text-white/70">
                      Sample record
                    </p>
                    <dl className="mt-3 grid gap-2">
                      {current.preview.map((p) => (
                        <div key={p.label} className="flex items-center justify-between text-sm">
                          <dt className="text-white/70">{p.label}</dt>
                          <dd className="font-mono font-semibold">{p.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
