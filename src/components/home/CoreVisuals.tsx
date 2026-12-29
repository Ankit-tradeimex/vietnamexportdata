'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { CoreVisual } from '@/lib/coreOfferings';

// Built-in illustrations for the core offering cards. They use the theme colours
// (brand, accent, ink), so they follow light and dark mode. Replace them with an image by setting `image` in coreOfferings.ts.
export default function CoreVisuals({ kind }: { kind: CoreVisual }) {
  const reduce = useReducedMotion();
  const float = (delay = 0) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -7, 0] },
          transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' as const, delay },
        };

  if (kind === 'customs') {
    return (
      <svg viewBox="0 0 320 260" className="h-full w-full" aria-hidden="true" focusable="false">
        <circle cx="160" cy="130" r="118" className="fill-accent/10" />
        <rect x="26" y="204" width="268" height="10" rx="5" className="fill-accent/40" />
        {/* stacked containers */}
        <rect x="64" y="154" width="46" height="44" rx="4" className="fill-brand" />
        <rect x="114" y="154" width="46" height="44" rx="4" className="fill-ink" />
        <rect x="164" y="154" width="46" height="44" rx="4" className="fill-accent" />
        <rect x="64" y="108" width="46" height="44" rx="4" className="fill-ink" />
        <rect x="114" y="108" width="46" height="44" rx="4" className="fill-accent" />
        <rect x="164" y="108" width="46" height="44" rx="4" className="fill-brand" />
        {/* ship hull */}
        <path d="M34 200 L286 200 L268 222 L52 222 Z" className="fill-ink" />
        {/* floating customs document */}
        <motion.g {...float(0)}>
          <rect
            x="206"
            y="26"
            width="90"
            height="116"
            rx="10"
            className="fill-white stroke-ink/15"
            strokeWidth="1.5"
          />
          <rect x="220" y="48" width="62" height="6" rx="3" className="fill-accent/60" />
          <rect x="220" y="64" width="50" height="6" rx="3" className="fill-ink/20" />
          <rect x="220" y="80" width="56" height="6" rx="3" className="fill-ink/20" />
          <circle cx="251" cy="118" r="14" className="fill-brand/15" />
          <path
            d="M244 118 L249 123 L258 113"
            fill="none"
            className="stroke-brand"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.g>
      </svg>
    );
  }

  if (kind === 'analytics') {
    return (
      <svg viewBox="0 0 320 260" className="h-full w-full" aria-hidden="true" focusable="false">
        <circle cx="160" cy="130" r="118" className="fill-brand/10" />
        <motion.g {...float(0)}>
          <rect
            x="34"
            y="40"
            width="252"
            height="184"
            rx="16"
            className="fill-white stroke-ink/10"
            strokeWidth="1.5"
          />
          {/* KPI pills */}
          <rect x="56" y="62" width="64" height="20" rx="10" className="fill-brand/15" />
          <rect x="130" y="62" width="64" height="20" rx="10" className="fill-accent/20" />
          <rect x="204" y="62" width="64" height="20" rx="10" className="fill-ink/10" />
          {/* bars */}
          <rect x="58" y="150" width="24" height="54" rx="4" className="fill-accent/70" />
          <rect x="96" y="132" width="24" height="72" rx="4" className="fill-accent/70" />
          <rect x="134" y="140" width="24" height="64" rx="4" className="fill-accent/70" />
          <rect x="172" y="116" width="24" height="88" rx="4" className="fill-accent/70" />
          <rect x="210" y="124" width="24" height="80" rx="4" className="fill-accent/70" />
          <rect x="248" y="98" width="24" height="106" rx="4" className="fill-brand" />
          {/* trend line */}
          <polyline
            points="70,138 108,118 146,126 184,104 222,110 260,84"
            fill="none"
            className="stroke-ink"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="260" cy="84" r="5" className="fill-brand" />
        </motion.g>
      </svg>
    );
  }

  // reports
  return (
    <svg viewBox="0 0 320 260" className="h-full w-full" aria-hidden="true" focusable="false">
      <circle cx="160" cy="130" r="118" className="fill-ink/5" />
      <motion.g {...float(0)}>
        <rect
          x="54"
          y="34"
          width="176"
          height="196"
          rx="14"
          className="fill-white stroke-ink/15"
          strokeWidth="1.5"
        />
        <rect x="74" y="62" width="120" height="8" rx="4" className="fill-ink/25" />
        <rect x="74" y="86" width="98" height="8" rx="4" className="fill-ink/15" />
        <rect x="74" y="110" width="120" height="8" rx="4" className="fill-ink/15" />
        <rect x="74" y="134" width="84" height="8" rx="4" className="fill-ink/15" />
        <rect x="74" y="168" width="60" height="22" rx="6" className="fill-brand" />
      </motion.g>
      <motion.g {...float(0.8)}>
        <circle cx="236" cy="168" r="50" className="fill-accent/15" />
        <circle cx="236" cy="168" r="34" fill="none" className="stroke-accent" strokeWidth="3" />
        <circle cx="236" cy="168" r="14" className="fill-brand" />
        <line
          x1="236"
          y1="112"
          x2="236"
          y2="94"
          className="stroke-brand"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line
          x1="236"
          y1="222"
          x2="236"
          y2="240"
          className="stroke-brand"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </motion.g>
    </svg>
  );
}
