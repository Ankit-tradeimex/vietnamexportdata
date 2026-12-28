'use client';

import { useEffect, useRef, useState } from 'react';
import { CalendarDays, FileText, Globe, Users, type LucideIcon } from 'lucide-react';
import { defaultStats, type StatIcon, type StatItem } from '@/lib/stats';

const iconFor: Record<StatIcon, LucideIcon> = {
  calendar: CalendarDays,
  users: Users,
  globe: Globe,
  file: FileText,
};

/* ------------------------------------------------------------------ */
/* A hook of our own: "has this element scrolled into view yet?"       */
/* ------------------------------------------------------------------ */

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, seen };
}

/* ------------------------------------------------------------------ */
/* Counts from 0 up to a number once `active` turns true               */
/* ------------------------------------------------------------------ */

function CountUp({ to, active }: { to: number; active: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduce ? 0 : 1400;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = duration === 0 ? 1 : Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);

      setValue(Math.round(to * eased));

      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, to]);

  return <>{value}</>;
}

/* ------------------------------------------------------------------ */
/* One cell                                                            */
/* ------------------------------------------------------------------ */

function StatCell({ item, active }: { item: StatItem; active: boolean }) {
  const Icon = iconFor[item.icon];

  return (
    <li className="flex flex-col items-center gap-4 bg-white px-4 py-9 text-center dark:bg-[#0f2231]">
      <span className="grid size-14 place-items-center rounded-full bg-[#159eb5]/10 text-[#0f7f93] ring-1 ring-[#159eb5]/25 dark:bg-[#159eb5]/15 dark:text-[#4cc2d8] dark:ring-[#4cc2d8]/25">
        <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
      </span>

      <p className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
        <span className="sr-only">
          {item.value}
          {item.suffix}
        </span>
        <span
          aria-hidden="true"
          className="bg-[linear-gradient(100deg,#d94f55,#d78349_50%,#238da9)] bg-clip-text text-transparent dark:bg-[linear-gradient(100deg,#ff6a70,#f0a064_50%,#4cc2d8)]"
        >
          <CountUp to={item.value} active={active} />
          {item.suffix}
        </span>
      </p>

      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#536b7c] dark:text-[#9fb6c5]">
        {item.label}
      </p>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

type StatsProps = {
  items?: StatItem[];
};

export default function Stats({ items = defaultStats }: StatsProps) {
  const { ref, seen } = useInView<HTMLUListElement>();

  return (
    <section aria-label="Our numbers" className="px-4 pt-14 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ul
          ref={ref}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[#d4e3ec] bg-[#d4e3ec] shadow-[0_18px_48px_rgba(35,75,99,0.1)] lg:grid-cols-4 dark:border-[#244458] dark:bg-[#244458] dark:shadow-[0_18px_48px_rgba(0,0,0,0.4)]"
        >
          {items.map((item) => (
            <StatCell key={item.label} item={item} active={seen} />
          ))}
        </ul>
      </div>
    </section>
  );
}
