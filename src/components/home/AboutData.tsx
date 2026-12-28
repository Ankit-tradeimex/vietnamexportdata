import Image from 'next/image';
import { Check, ImageIcon } from 'lucide-react';
import { defaultAbout, type AboutContent, type SectionImage } from '@/lib/aboutData';

type SlotImageProps = {
  image: SectionImage;
  sizes: string;
};

/** The picture, or a soft placeholder until a real one is set. */
function SlotImage({ image, sizes }: SlotImageProps) {
  if (!image.src) {
    return (
      <div
        role="img"
        aria-label={image.alt}
        className="grid size-full place-items-center bg-linear-to-br from-[#e8f3f7] to-[#cfe3ee] text-[#7aa3b8] dark:from-[#15344a] dark:to-[#0f2231] dark:text-[#4a6c82]"
      >
        <ImageIcon size={40} strokeWidth={1.4} aria-hidden="true" />
      </div>
    );
  }

  return <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover" />;
}

type AboutDataProps = {
  data?: AboutContent;
};

export default function AboutData({ data = defaultAbout }: AboutDataProps) {
  return (
    <section aria-labelledby="about-data-title" className="px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* text */}
        <div>
          <p className="inline-flex rounded-full border border-[#d9e8f0] bg-white/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#42677f] dark:border-[#244458] dark:bg-[#0f2231]/75 dark:text-[#8fb4c8]">
            {data.eyebrow}
          </p>

          <h2
            id="about-data-title"
            className="mt-4 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[44px] dark:text-[#f1f6f9]"
          >
            {data.title}
          </h2>

          <div className="mt-5 space-y-4 text-[15px] leading-7 text-[#536f82] sm:text-base dark:text-[#9fb6c5]">
            {data.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {data.points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm font-medium text-ink dark:text-[#e6eef3]"
              >
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#159eb5]/15 text-[#0f7f93] dark:text-[#4cc2d8]">
                  <Check size={13} strokeWidth={3} aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* images */}
        <div className="relative mx-auto w-full max-w-xl pb-12 pl-8 sm:pl-12 lg:max-w-none">
          <div className="pointer-events-none absolute -right-10 top-10 size-72 rounded-full bg-[#159eb5]/15 blur-3xl dark:bg-[#159eb5]/20" />

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#d4e3ec] shadow-[0_24px_60px_rgba(35,75,99,0.16)] dark:border-[#244458] dark:shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
            <SlotImage image={data.images.main} sizes="(min-width: 1024px) 560px, 90vw" />

            <p className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#214d6c] shadow-sm backdrop-blur dark:bg-[#0f2231]/90 dark:text-[#cfe3ee]">
              {data.caption}
            </p>
          </div>

          <div className="absolute bottom-0 left-0 aspect-square w-[40%] overflow-hidden rounded-2xl border-4 border-white shadow-[0_16px_40px_rgba(35,75,99,0.22)] dark:border-[#0a1b28] dark:shadow-[0_16px_40px_rgba(0,0,0,0.5)]">
            <SlotImage image={data.images.secondary} sizes="(min-width: 1024px) 220px, 40vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
