'use client';

import { useEffect, useRef, useState } from 'react';
import type { GlobeHandle, GlobeTheme, ThemeClass } from '@/lib/createGlobe';

type GlobeSceneProps = {
  /**
   * 'light' | 'dark' to force a theme.
   * 'auto' (default) follows <html class="dark"> / data-theme="dark" (next-themes,
   * Tailwind class mode), and falls back to the OS setting.
   */
  theme?: GlobeTheme | 'auto';
  /** Called once if WebGL is unavailable, so the parent can show a fallback. */
  onUnsupported?: () => void;
  /** Extra classes for the canvas holder. */
  className?: string;
};

/* ------------------------------------------------------------------ */
/* Globe label styles. These are full class strings so Tailwind can    */
/* see them; the scene swaps between them when the theme changes.      */
/* ------------------------------------------------------------------ */

const LABEL_BASE =
  'absolute left-0 top-0 whitespace-nowrap rounded-md border px-[9px] py-[5px] leading-[normal] opacity-0';

const LABEL_LIGHT =
  'border-[#dce7ee] bg-white text-[#d94f55] shadow-[0_2px_6px_rgba(32,43,54,0.08)]';

const LABEL_DARK =
  'border-[#244458] bg-[#0f2231] text-[#ff7a80] shadow-[0_2px_8px_rgba(0,0,0,0.4)]';

const PORT_LABEL: ThemeClass = {
  light: `${LABEL_BASE} ${LABEL_LIGHT} -mt-5 ml-2.5 text-[12px] font-semibold`,
  dark: `${LABEL_BASE} ${LABEL_DARK} -mt-5 ml-2.5 text-[12px] font-semibold`,
};

const VIETNAM_LABEL: ThemeClass = {
  light: `${LABEL_BASE} ${LABEL_LIGHT} pointer-events-none text-[10px] font-extrabold tracking-[0.16em] transition-opacity duration-200`,
  dark: `${LABEL_BASE} ${LABEL_DARK} pointer-events-none text-[10px] font-extrabold tracking-[0.16em] transition-opacity duration-200`,
};

/* ------------------------------------------------------------------ */
/* Theme detection                                                     */
/* ------------------------------------------------------------------ */

function readSiteTheme(): GlobeTheme {
  const root = document.documentElement;
  const attr = root.getAttribute('data-theme');

  if (root.classList.contains('dark') || attr === 'dark') return 'dark';
  if (root.classList.contains('light') || attr === 'light') return 'light';

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function useResolvedTheme(theme: GlobeSceneProps['theme'] = 'auto'): GlobeTheme {
  const [detected, setDetected] = useState<GlobeTheme>('light');

  useEffect(() => {
    if (theme !== 'auto') return;

    const update = () => setDetected(readSiteTheme());
    update();

    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    });

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    media.addEventListener('change', update);

    return () => {
      observer.disconnect();
      media.removeEventListener('change', update);
    };
  }, [theme]);

  return theme === 'auto' ? detected : theme;
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

/**
 * Renders the Three.js globe and its labels. Place it inside a positioned
 * (relative / absolute) wrapper: it fills the wrapper.
 */
export default function GlobeScene({
  theme = 'auto',
  onUnsupported,
  className = '',
}: GlobeSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<GlobeHandle | null>(null);

  const resolved = useResolvedTheme(theme);
  const themeRef = useRef<GlobeTheme>(resolved);
  const unsupportedRef = useRef(onUnsupported);

  // Keep the latest values available to the (one-time) init effect,
  // and recolour the live globe when the theme changes.
  useEffect(() => {
    themeRef.current = resolved;
    handleRef.current?.setTheme(resolved);
  }, [resolved]);

  useEffect(() => {
    unsupportedRef.current = onUnsupported;
  }, [onUnsupported]);

  // Build the globe once. three.js is loaded lazily, outside the main bundle.
  useEffect(() => {
    const mount = mountRef.current;
    const labelsEl = labelsRef.current;
    if (!mount) return;

    let cancelled = false;

    import('@/lib/createGlobe').then(({ createGlobe }) => {
      if (cancelled) return;

      const handle = createGlobe({
        mount,
        labelsEl,
        theme: themeRef.current,
        portClass: PORT_LABEL,
        vietnamLabelClass: VIETNAM_LABEL,
      });

      if (!handle) {
        unsupportedRef.current?.();
        return;
      }

      handleRef.current = handle;
    });

    return () => {
      cancelled = true;
      handleRef.current?.dispose();
      handleRef.current = null;
    };
  }, []);

  return (
    <>
      <div
        ref={mountRef}
        className={`absolute inset-0 size-full overflow-visible [&_canvas]:block [&_canvas]:h-full! [&_canvas]:w-full! ${className}`}
        aria-hidden="true"
      />
      <div ref={labelsRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />
    </>
  );
}
