export type BlogTone = 'teal' | 'red' | 'amber' | 'navy';

export type BlogPost = {
  title: string;
  excerpt: string;
  category: string;
  tone: BlogTone;
  date: string; // 'YYYY-MM-DD'
  readTime: string;
  url: string;
  image?: string;
};

export type BlogsContent = {
  eyebrow: string;
  title: string;
  description: string;
  seeAll: { label: string; url: string };
  posts: BlogPost[];
};

// Sample posts only. The CMS will replace them.
export const defaultBlogs: BlogsContent = {
  eyebrow: 'From the blog',
  title: 'Insights on Vietnam trade',
  description: 'Guides, tips and ideas to help you get more from trade data.',
  seeAll: { label: 'See all blogs', url: '/blogs' },
  posts: [
    {
      title: 'How to read Vietnam export data: a beginner’s guide',
      excerpt:
        'What each field in a shipment record means, and how to use it to find the answers you need.',
      category: 'Guides',
      tone: 'teal',
      date: '2026-12-20',
      readTime: '6 min read',
      url: '/blogs/how-to-read-vietnam-export-data',
    },
    {
      title: 'HS codes explained in plain English',
      excerpt: 'What an HS code is and how to find the right one.',
      category: 'Basics',
      tone: 'navy',
      date: '2026-12-12',
      readTime: '4 min read',
      url: '/blogs/hs-codes-explained',
    },
    {
      title: 'Finding new buyers with shipment records',
      excerpt: 'A simple way to build a list of buyers.',
      category: 'Buyers',
      tone: 'red',
      date: '2026-12-05',
      readTime: '5 min read',
      url: '/blogs/finding-new-buyers',
    },
    {
      title: 'Trade trends worth watching in Vietnam',
      excerpt: 'Where to look for signs of new markets and products.',
      category: 'Markets',
      tone: 'amber',
      date: '2026-11-28',
      readTime: '5 min read',
      url: '/blogs/trade-trends-to-watch',
    },
  ],
};
