export type FeaturedItem = {
  name: string;
  logo?: string;
  url?: string;
};

export type AsFeaturedContent = {
  label: string;
  items: FeaturedItem[];
};

// Sample items. The CMS will send real names, logos and article links.
export const defaultAsFeatured: AsFeaturedContent = {
  label: 'As featured in',
  items: [
    { name: 'Publication 1' },
    { name: 'Publication 2' },
    { name: 'Publication 3' },
    { name: 'Publication 4' },
    { name: 'Publication 5' },
    { name: 'Publication 6' },
  ],
};
