'use client';

import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { TESTIMONIALS, type Testimonial } from '@/lib/testimonials';

const AUTOPLAY_MS = 5000; // time each card stays before the next one

function Stars({ value }: { value: number }) {
  const n = Math.max(0, Math.min(5, Math.round(value)));
  return (
    <div className="flex gap-1" role="img" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          aria-hidden="true"
          className={`h-4 w-4 ${s <= n ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-white/20'}`}
        />
      ))}
    </div>
  );
}

function Avatar({ t }: { t: Testimonial }) {
  if (t.avatar) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={t.avatar}
        alt=""
        className="h-12 w-12 rounded-full object-cover ring-2 ring-white dark:ring-white/10"
      />
    );
  }
  const initials = t.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
  return (
    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-brand to-ink text-sm font-semibold text-white ring-2 ring-white dark:ring-white/10">
      {initials}
    </span>
  );
}

// Arrow button: a glass circle that turns brand-coloured on hover.
const ARROW =
  'flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white/90 text-ink shadow-lg backdrop-blur transition duration-300 hover:scale-105 hover:border-brand hover:bg-brand hover:text-white dark:border-white/15 dark:bg-[#10243a]/90 dark:text-white dark:hover:bg-brand';

// Home section: auto-swiping testimonials with Swiper.
// Arrows sit on the sides of the slider, dots are centred below it.
export default function Testimonials() {
  const reduce = useReducedMotion();
  const items = TESTIMONIALS.items;

  return (
    <MotionConfig reducedMotion="user">
      <section className="px-4 py-20 sm:py-24" aria-label="Client testimonials">
        <div className="mx-auto w-full max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
            className="text-center"
          >
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink dark:border-white/10 dark:bg-white/5 dark:text-accent">
              {TESTIMONIALS.eyebrow}
            </span>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-ink sm:text-4xl dark:text-white">
              {TESTIMONIALS.title}{' '}
              <span className="bg-linear-to-r from-brand to-accent bg-clip-text text-transparent">
                {TESTIMONIALS.highlight}
              </span>
            </h2>
          </motion.div>

          <div className="testimonials-swiper relative mt-14">
            <Swiper
              modules={[Autoplay, Navigation, Pagination]}
              loop={items.length > 3}
              spaceBetween={20}
              slidesPerView={1}
              breakpoints={{ 768: { slidesPerView: 3 } }}
              autoplay={
                reduce
                  ? false
                  : { delay: AUTOPLAY_MS, disableOnInteraction: false, pauseOnMouseEnter: true }
              }
              navigation={{ prevEl: '.t-prev', nextEl: '.t-next' }}
              pagination={{ clickable: true, el: '.t-pager' }}
              className="!overflow-hidden !py-3"
            >
              {items.map((t, i) => (
                <SwiperSlide key={`${t.name}-${i}`} className="!h-auto">
                  <article className="relative flex h-full select-none flex-col rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-transparent dark:bg-linear-to-br dark:from-white/[0.12] dark:to-white/[0.03] dark:backdrop-blur-xl">
                    <Quote
                      aria-hidden="true"
                      className="absolute right-6 top-6 h-10 w-10 text-brand/15 dark:text-brand/30"
                    />
                    <Stars value={t.rating} />
                    <p className="mt-5 flex-1 text-[15px] leading-relaxed text-ink dark:text-white/85">
                      “{t.comment}”
                    </p>
                    <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5 dark:border-white/10">
                      <Avatar t={t} />
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-ink dark:text-white">{t.name}</p>
                        <p className="truncate text-sm text-slate-500 dark:text-white/60">
                          {t.role}, {t.company}
                        </p>
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* arrows: on the sides of the slider, vertically centred */}
            <button
              type="button"
              aria-label="Previous testimonials"
              className={`t-prev ${ARROW} absolute left-0 top-1/2 z-10 -translate-y-1/2 md:-left-5`}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              className={`t-next ${ARROW} absolute right-0 top-1/2 z-10 -translate-y-1/2 md:-right-5`}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* dots: centred below the slider. Swiper needs this element to stay static, so the styles below force it. */}
          <div
            className="t-pager mt-8"
            style={{
              position: 'static',
              left: 'auto',
              right: 'auto',
              bottom: 'auto',
              width: 'auto',
              transform: 'none',
            }}
          />

          <style>{`
            .t-pager { display: flex; justify-content: center; align-items: center; gap: 8px; }
            .t-pager .swiper-pagination-bullet {
              width: 8px; height: 8px; border-radius: 999px; opacity: 1; margin: 0;
              background: #cbd5e1; cursor: pointer; transition: width .3s ease, background .3s ease;
            }
            .t-pager .swiper-pagination-bullet:hover { background: #94a3b8; }
            .t-pager .swiper-pagination-bullet-active { width: 32px; background: #d94f55; }
            .dark .t-pager .swiper-pagination-bullet { background: rgba(255,255,255,.25); }
            .dark .t-pager .swiper-pagination-bullet:hover { background: rgba(255,255,255,.45); }
            .dark .t-pager .swiper-pagination-bullet-active { background: #d94f55; }
          `}</style>
        </div>
      </section>
    </MotionConfig>
  );
}
