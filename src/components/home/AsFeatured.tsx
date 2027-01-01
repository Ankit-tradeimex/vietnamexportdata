import Image from 'next/image';
import { Newspaper } from 'lucide-react';

import { defaultAsFeatured, type AsFeaturedContent, type FeaturedItem } from '@/lib/asFeatured';

const PILL =
  'flex h-12 shrink-0 items-center gap-3 rounded-full border border-[#dbe6ec] bg-white px-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#159eb5] hover:shadow-md dark:border-[#244458]';

function Pill({ item, decorative = false }: { item: FeaturedItem; decorative?: boolean }) {
  const content = item.logo ? (
    <Image
      src={item.logo}
      alt={decorative ? '' : item.name}
      width={120}
      height={28}
      className="h-7 w-auto object-contain grayscale transition duration-200 group-hover/pill:grayscale-0"
    />
  ) : (
    <>
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-linear-to-br from-[#159eb5] to-[#4cc2d8]">
        <Newspaper className="h-3.5 w-3.5 text-white" aria-hidden="true" />
      </span>
      <span className="whitespace-nowrap text-sm font-semibold text-[#234b63]">{item.name}</span>
    </>
  );

  if (item.url) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={item.name}
        tabIndex={decorative ? -1 : undefined}
        className={`group/pill ${PILL}`}
      >
        {content}
      </a>
    );
  }
  return <div className={`group/pill ${PILL}`}>{content}</div>;
}

type AsFeaturedProps = { data?: AsFeaturedContent };

export default function AsFeatured({ data = defaultAsFeatured }: AsFeaturedProps) {
  if (data.items.length === 0) return null;

  const loop = [...data.items, ...data.items];

  return (
    <section aria-label={data.label} className="bg-white px-4 py-10 dark:bg-[#0a1b28] sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 overflow-hidden rounded-2xl border border-[#dbe6ec] bg-[#f6fafc] p-4 shadow-sm dark:border-[#244458] dark:bg-[#0f2231] md:flex-row md:items-center md:gap-6 md:p-5">
        {/* Fixed label */}
        <div className="flex shrink-0 items-center gap-3 md:border-r md:border-[#dbe6ec] md:pr-6 dark:md:border-[#244458]">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-[#d94f55] to-[#ff7a80] shadow-md">
            <Newspaper className="h-5 w-5 text-white" aria-hidden="true" />
          </span>
          <p className="text-sm font-bold uppercase tracking-widest text-[#234b63] dark:text-[#f1f6f9]">
            {data.label}
          </p>
        </div>

        {/* Moving row */}
        <div className="group min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:hidden">
          <div className="flex w-max animate-[marquee_35s_linear_infinite] group-hover:[animation-play-state:paused]">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex gap-4 pr-4">
                {loop.map((item, index) => (
                  <li key={`${item.name}-${index}`}>
                    <Pill item={item} decorative={copy === 1} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Still version for visitors who prefer less motion */}
        <ul className="hidden min-w-0 flex-1 flex-wrap gap-3 motion-reduce:flex">
          {data.items.map((item) => (
            <li key={item.name}>
              <Pill item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
