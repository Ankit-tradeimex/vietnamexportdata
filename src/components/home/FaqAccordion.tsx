'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import { FAQ } from '@/lib/faqItems';

// Layered background: a slowly turning aurora in brand and accent, a light beam from the top right,
// a faint grid that fades out, orbs, and film grain. Motion turns off for reduced-motion users.
function FaqBackdrop() {
  const grain =
    "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .09 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* light mode: soft brand and accent glows on white */}
      <div className="absolute inset-0 dark:hidden">
        <div className="absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-brand/5 blur-[120px]" />
        <div className="absolute -bottom-40 -right-32 h-[420px] w-[420px] rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(35,75,99,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(35,75,99,0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000,transparent_75%)]" />
      </div>

      {/* dark mode: the aurora, beam, orbs and grain */}
      <div className="absolute inset-0 hidden dark:block">
        {/* turning aurora */}
        {/* <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 46, repeat: Infinity, ease: 'linear' }}
          className="absolute left-1/2 top-1/2 h-[140vmax] w-[140vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 blur-3xl bg-[conic-gradient(from_0deg,#d94f55,#159eb5,#050c15,#234b63,#d94f55)]"
        /> */}
        {/* light beam from the top right */}
        {/* <div className="absolute -right-32 -top-40 h-[130%] w-[55%] rotate-[-22deg] bg-linear-to-b from-white/25 via-accent/10 to-transparent blur-2xl" /> */}
        {/* orbs */}
        <div className="absolute -bottom-40 -left-32 h-[480px] w-[480px] rounded-full bg-brand/3 blur-[120px]" />
        <div className="absolute -top-32 left-1/3 h-[360px] w-[360px] rounded-full bg-accent/3 blur-[120px]" />
        {/* faint grid, fading out towards the edges */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000,transparent_75%)]" />
        {/* film grain */}
        <div
          className="absolute inset-0 opacity-70 mix-blend-soft-light"
          style={{ backgroundImage: grain }}
        />
      </div>
    </div>
  );
}

// Home section: a large rounded frame with a spotlight, numbered questions, one open at a time.
export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate overflow-hidden bg-white px-4 py-20 sm:py-28 dark:bg-[#050c15]">
        <FaqBackdrop />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto w-full max-w-7xl rounded-[2.5rem] bg-linear-to-b from-white to-slate-100 p-6 shadow-2xl ring-1 ring-slate-200 sm:p-12 dark:from-[#1a3146] dark:to-[#10243a] dark:ring-1 dark:ring-white/10"
        >
          {/* header */}
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink shadow-sm dark:bg-white/10 dark:text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              {FAQ.eyebrow}
            </span>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-ink sm:text-5xl dark:text-white">
              {FAQ.title}{' '}
              <span className="bg-linear-to-r from-brand to-accent bg-clip-text text-transparent">
                {FAQ.highlight}
              </span>
            </h2>
          </div>

          {/* questions */}
          <ul className="mt-10 space-y-3">
            {FAQ.items.map((item, i) => {
              const on = open === i;
              return (
                <li
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    on
                      ? 'border-brand/50 bg-white shadow-[0_0_0_4px_rgba(217,79,85,0.08),0_20px_40px_-20px_rgba(35,75,99,0.35)] dark:bg-white/[0.08] dark:shadow-none'
                      : 'border-transparent bg-slate-200/50 hover:bg-slate-200/80 dark:bg-white/[0.04] dark:hover:bg-white/[0.07]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className="flex w-full cursor-pointer items-center gap-4 px-4 py-4 text-left sm:px-5"
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${
                        on
                          ? 'bg-brand text-white'
                          : 'bg-white text-ink dark:bg-white/10 dark:text-white'
                      }`}
                    >
                      {i + 1}
                    </span>
                    <span className="flex-1 text-[15px] font-medium text-ink sm:text-base dark:text-white">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        on
                          ? 'border border-brand text-brand'
                          : 'bg-ink text-white dark:bg-white dark:text-ink'
                      }`}
                    >
                      {on ? (
                        <X className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[90%] px-14 pb-5 text-sm leading-relaxed text-slate-600 sm:px-16 dark:text-white/70">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          {/* footer */}
          <p className="mt-10 text-center text-sm text-slate-500 dark:text-white/60">
            Have any other questions?
          </p>
          <div className="mt-1 text-center">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4 transition hover:text-brand dark:text-white"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
