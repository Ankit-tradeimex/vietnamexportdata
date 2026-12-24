'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#d4e3ec] bg-white text-ink transition-colors hover:bg-[#f3f8fb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:border-[#2a4a5f] dark:bg-[#0f2231] dark:text-[#cfe3ee] dark:hover:bg-[#13293a]"
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
