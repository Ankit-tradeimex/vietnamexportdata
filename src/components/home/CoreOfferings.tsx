'use client';

import { useEffect, useRef, useState } from 'react';
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { Check } from 'lucide-react';
import { CORE_OFFERINGS, type CoreCard } from '@/lib/coreOfferings';
import CoreVisuals from '@/components/home/CoreVisuals';

const STACK_TOP = 120; // px below the header where the first card sticks
const STACK_STEP = 28; // px each following card sits lower, so the edges of the cards show

type StackCardProps = {
  card: CoreCard;
  index: number;
  total: number;
  progress: MotionValue<number>;
  stacking: boolean;
};

function StackCard({ card, index, total, progress, stacking }: StackCardProps) {
  const isLast = index === total - 1;
  // this card shrinks and dims while the next card slides over it
  const start = index / total;
  const end = (index + 1) / total;
  const scale = useTransform(progress, [start, end], [1, 0.94]);
  const dim = useTransform(progress, [start, end], [1, 0.72]);

  return (
    <motion.article
      style={
        stacking
          ? {
              top: STACK_TOP + index * STACK_STEP,
              zIndex: index + 1,
              scale: isLast ? 1 : scale,
              opacity: isLast ? 1 : dim,
            }
          : undefined
      }
      className={`relative w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-white/10 dark:bg-[#10243a] dark:shadow-none ${
        stacking ? 'md:sticky' : ''
      }`}
    >
      <div className="grid gap-8 p-7 sm:p-10 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-10">
        {/* text */}
        <div>
          <p className="font-mono text-sm font-semibold text-brand">0{index + 1}</p>

          <h3 className="mt-3 text-2xl font-semibold leading-snug text-ink sm:text-[28px] dark:text-white">
            {card.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-white/70">
            {card.text}
          </p>

          <ul className="mt-6 space-y-3">
            {card.points.map((point) => (
              <li
                key={point}
                className="flex gap-3 text-[15px] leading-relaxed text-ink dark:text-white/85"
              >
                <Check className="mt-1 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* visual: a real image if set, otherwise the built-in illustration */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-linear-to-br from-slate-50 to-slate-100 p-4 md:aspect-auto md:h-full md:min-h-[280px] dark:from-white/[0.04] dark:to-white/[0.02]">
          {card.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={card.image} alt="" className="h-full w-full rounded-xl object-cover" />
          ) : (
            <CoreVisuals kind={card.visual} />
          )}
        </div>
      </div>
    </motion.article>
  );
}

// Home section: cards stack on top of each other while you scroll (desktop only).
// On phones, or with reduced motion, they show as a normal list.
export default function CoreOfferings() {
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const stacking = wide && !reduce;

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start start', 'end end'],
  });

  const cards = CORE_OFFERINGS.cards;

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
            {CORE_OFFERINGS.title}{' '}
            <span className="bg-linear-to-r from-brand to-accent bg-clip-text text-transparent">
              {CORE_OFFERINGS.highlight}
            </span>
          </motion.h2>

          {/* extra space at the end, so the last cards have room to stack */}
          <div ref={listRef} className={`mt-14 flex flex-col gap-8 ${stacking ? 'pb-6' : ''}`}>
            {cards.map((card, i) => (
              <StackCard
                key={card.title}
                card={card}
                index={i}
                total={cards.length}
                progress={scrollYProgress}
                stacking={stacking}
              />
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
