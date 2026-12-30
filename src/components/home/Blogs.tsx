import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Newspaper } from 'lucide-react';

import { defaultBlogs, type BlogPost, type BlogsContent, type BlogTone } from '@/lib/blogs';

const COVER: Record<BlogTone, string> = {
  teal: 'from-[#159eb5] to-[#234b63]',
  red: 'from-[#d94f55] to-[#234b63]',
  amber: 'from-[#d58b2d] to-[#234b63]',
  navy: 'from-[#3d7fa5] to-[#0a1b28]',
};

const PILL: Record<BlogTone, string> = {
  teal: 'bg-[#159eb5]/15 text-[#0f7f93] dark:text-[#4cc2d8]',
  red: 'bg-[#d94f55]/15 text-[#c3434a] dark:text-[#ff7a80]',
  amber: 'bg-[#d58b2d]/15 text-[#a96a14] dark:text-[#f0b15a]',
  navy: 'bg-[#234b63]/10 text-[#234b63] dark:bg-white/10 dark:text-[#e6eef3]',
};

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso));
}

function Cover({
  post,
  sizes,
  className = '',
}: {
  post: BlogPost;
  sizes: string;
  className?: string;
}) {
  if (post.image) {
    return (
      <Image
        src={post.image}
        alt={post.title}
        fill
        sizes={sizes}
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center bg-linear-to-br ${COVER[post.tone]} ${className}`}
    >
      <Newspaper className="h-12 w-12 text-white/30" aria-hidden="true" />
    </div>
  );
}

type BlogsProps = { data?: BlogsContent };

export default function Blogs({ data = defaultBlogs }: BlogsProps) {
  if (data.posts.length === 0) return null;

  const [featured, ...rest] = data.posts;
  const stack = rest.slice(0, 3);

  return (
    <section
      aria-labelledby="blogs-title"
      className="bg-white px-4 py-16 dark:bg-[#0a1b28] sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#159eb5] dark:text-[#4cc2d8]">
              {data.eyebrow}
            </p>
            <h2
              id="blogs-title"
              className="mt-3 text-3xl font-bold text-[#234b63] dark:text-[#f1f6f9] sm:text-4xl"
            >
              {data.title}
            </h2>
            <p className="mt-3 text-[#4a6678] dark:text-[#9fb6c5]">{data.description}</p>
          </div>
          <a
            href={data.seeAll.url}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#d94f55] transition hover:gap-3 dark:text-[#ff7a80]"
          >
            {data.seeAll.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-5">
          {/* Big latest post */}
          <a
            href={featured.url}
            className="group relative min-h-[400px] overflow-hidden rounded-3xl border border-[#dbe6ec] shadow-lg shadow-[#234b63]/10 dark:border-[#244458] dark:shadow-black/30 lg:col-span-3"
          >
            <Cover
              post={featured}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#071520]/90 via-[#071520]/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${PILL[featured.tone]} bg-white/90 dark:bg-white/90`}
              >
                {featured.category}
              </span>
              <h3 className="mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">
                {featured.title}
              </h3>
              <p className="mt-2 max-w-xl text-sm text-white/80">{featured.excerpt}</p>
              <p className="mt-4 text-xs text-white/70">
                {formatDate(featured.date)} · {featured.readTime}
              </p>
            </div>
          </a>

          {/* Stack of smaller posts */}
          <ul className="grid gap-4 lg:col-span-2 lg:grid-rows-3">
            {stack.map((post) => (
              <li key={post.url}>
                <a
                  href={post.url}
                  className="group flex h-full items-center gap-4 rounded-2xl border border-[#dbe6ec] bg-white p-3 transition duration-200 hover:-translate-y-0.5 hover:border-[#159eb5] hover:shadow-lg dark:border-[#244458] dark:bg-[#0f2231] dark:hover:border-[#4cc2d8] dark:hover:bg-[#16303f]"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                    <Cover post={post} sizes="96px" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${PILL[post.tone]}`}
                    >
                      {post.category}
                    </span>
                    <h3 className="mt-1.5 line-clamp-2 text-sm font-semibold text-[#234b63] dark:text-[#f1f6f9]">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#7d97a8]">
                      {formatDate(post.date)} · {post.readTime}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#7d97a8] transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#159eb5] dark:group-hover:text-[#4cc2d8]"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
