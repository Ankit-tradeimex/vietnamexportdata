import Image from 'next/image';
import { ImageIcon } from 'lucide-react';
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
        className="grid size-full place-items-center bg-linear-to-br from-accent/15 via-white to-ink/10 text-ink/35 dark:from-accent/20 dark:via-ink/30 dark:to-ink/60 dark:text-white/40"
      >
        <ImageIcon size={44} strokeWidth={1.3} aria-hidden="true" />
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
    <section
      aria-labelledby="about-data-title"
      className="relative overflow-hidden px-4 py-20 sm:px-6 lg:py-28"
    >
      {/* ambient light behind the section */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-32 top-10 size-[420px] rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute -right-24 bottom-0 size-[380px] rounded-full bg-brand/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* header: title on the left, the story on the right */}
        <div className="grid gap-8 border-b border-ink/10 pb-12 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16 dark:border-white/10">
          <div>
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              {data.eyebrow}
            </p>
            <h2
              id="about-data-title"
              className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl dark:text-white"
            >
              {data.title}
            </h2>
          </div>

          <div className="space-y-4 text-[15px] leading-7 text-ink/70 dark:text-white/70">
            {data.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* bento: big image, secondary image, and the points */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          {/* main image: large tile with a caption */}
          <div className="group relative min-h-[320px] overflow-hidden rounded-[2rem] shadow-2xl lg:col-span-7 lg:row-span-2 lg:min-h-[560px]">
            <div className="absolute inset-0 transition duration-700 group-hover:scale-105">
              <SlotImage image={data.images.main} sizes="(min-width: 1024px) 640px, 100vw" />
            </div>
            <div
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/80 via-ink/10 to-transparent"
              aria-hidden="true"
            />
            <p className="absolute bottom-5 left-5 right-5 inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md">
              <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {data.caption}
            </p>
          </div>

          {/* secondary image */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] ring-1 ring-ink/10 dark:ring-white/10 lg:col-span-5 lg:aspect-auto lg:min-h-[260px]">
            <SlotImage image={data.images.secondary} sizes="(min-width: 1024px) 420px, 100vw" />
          </div>

          {/* points: numbered cards */}
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
            {data.points.map((point, i) => (
              <li
                key={point}
                className="group flex gap-4 rounded-2xl border border-ink/10 bg-white/70 p-5 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.04]"
              >
                <span className="font-mono text-sm font-semibold text-accent">0{i + 1}</span>
                <span className="text-sm font-medium leading-relaxed text-ink dark:text-white">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
