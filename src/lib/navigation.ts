export type NavChild = {
  label: string;
  url: string;
  newTab: boolean;
};

export type NavItem = NavChild & {
  children: NavChild[];
};

export const navItems: NavItem[] = [
  { label: 'About', url: '/about', newTab: false, children: [] },
  {
    label: 'Data',
    url: '#',
    newTab: false,
    children: [
      { label: 'Vietnam Import Data', url: '/vietnam-import-data', newTab: false },
      { label: 'Vietnam Export Data', url: '/vietnam-export-data', newTab: false },
    ],
  },
  { label: 'Search Live Data', url: '/search-live-data', newTab: false, children: [] },
  { label: 'Faqs', url: '/faqs', newTab: false, children: [] },
  { label: 'Blogs', url: '/blogs', newTab: false, children: [] },
  { label: 'Contact Us', url: '/contact-us', newTab: false, children: [] },
];
