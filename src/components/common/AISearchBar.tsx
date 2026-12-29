'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUp, Sparkles } from 'lucide-react';
import { aiExamples, aiSearchPath } from '@/lib/searchToggle';
import { splitLocale, withLocale } from '@/lib/i18n';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand';

export default function AiSearchBar() {
  const pathname = usePathname() ?? '/';
  const { locale } = splitLocale(pathname);

  const [question, setQuestion] = useState('');
  const [hint, setHint] = useState(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const canAsk = question.trim() !== '';

  // The placeholder shows a new example question every few seconds.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const timer = setInterval(() => {
      setHint((current) => (current + 1) % aiExamples.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  // Enter sends the question. Shift + Enter makes a new line.
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (canAsk) event.currentTarget.form?.requestSubmit();
    }
  };

  const pickExample = (example: string) => {
    setQuestion(example);
    inputRef.current?.focus();
  };

  return (
    <div>
      <div className="relative">
        {/* soft glow behind the card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-[2.2rem] bg-linear-to-r from-[#d94f55]/25 via-[#d78349]/20 to-[#238da9]/25 blur-2xl dark:from-[#d94f55]/20 dark:via-[#d78349]/15 dark:to-[#238da9]/25"
        />

        <form
          method="get"
          action={withLocale(aiSearchPath, locale)}
          className="relative rounded-[28px] bg-[linear-gradient(90deg,#d94f55,#d78349,#238da9,#d94f55)] bg-[length:200%_100%] p-[1.5px] shadow-[0_24px_60px_rgba(35,75,99,0.14)] animate-[ai-border_6s_linear_infinite] motion-reduce:animate-none dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
        >
          <div className="rounded-[26.5px] bg-white p-3 px-4 dark:bg-[#0a1b28]">
            <div className="flex items-start gap-3 h-fit">
              <Sparkles
                size={22}
                className="mt-1.5 shrink-0 text-[#d94f55] dark:text-[#ff7a80]"
                aria-hidden="true"
              />

              <label className="block flex-1">
                <span className="sr-only">Ask a question about Vietnam trade data</span>
                <textarea
                  ref={inputRef}
                  name="q"
                  rows={1}
                  maxLength={300}
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={aiExamples[hint]}
                  className="w-full resize-none bg-transparent text-lg leading-8 text-ink placeholder:text-[#9db0bd] focus:outline-none dark:text-[#e6eef3] dark:placeholder:text-[#5f7a8c]"
                />
              </label>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={!canAsk}
                    aria-label="Ask AI"
                    className={`grid size-8.5 place-items-center rounded-full bg-[linear-gradient(135deg,#d94f55,#d78349)] text-white shadow-[0_8px_20px_rgba(217,79,85,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(217,79,85,0.38)] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 ${focusRing}`}
                  >
                    <ArrowUp size={20} strokeWidth={2.4} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>

      <ul className="mt-7 flex flex-wrap justify-center gap-2">
        {aiExamples.map((example) => (
          <li key={example}>
            <button
              type="button"
              onClick={() => pickExample(example)}
              className={`inline-flex items-center gap-2 rounded-full border border-[#d4e3ec] bg-white/70 px-4 py-2 text-sm font-medium text-[#42677f] transition-colors hover:border-brand hover:text-brand dark:border-[#244458] dark:bg-[#0f2231]/70 dark:text-[#9fb6c5] dark:hover:border-[#ff7a80] dark:hover:text-[#ff7a80] ${focusRing}`}
            >
              <Sparkles size={14} className="shrink-0" aria-hidden="true" />
              {example}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
