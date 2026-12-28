export type FooterLink = {
  label: string;
  url: string;
  newTab?: boolean;
};

export type SocialPlatform =
  | 'facebook'
  | 'x'
  | 'twitter'
  | 'linkedin'
  | 'youtube'
  | 'instagram'
  | 'whatsapp';

export type SocialLink = {
  platform: SocialPlatform;
  url: string;
};

export type FooterData = {
  about: string;
  company: FooterLink[];
  data: FooterLink[];
  topImports: FooterLink[];
  topExports: FooterLink[];
  legal: FooterLink[];
  social: SocialLink[];
  copyright: string;
};

export const defaultFooter: FooterData = {
  about:
    'TradeImeX is the platform for Vietnam import-export data. We turn customs records into clean, searchable trade data and customizable reports, so you can track buyers, suppliers and products with confidence. Contact us now for a quote.',

  company: [
    { label: 'About Us', url: '/about' },
    { label: 'Blogs', url: '/blogs' },
    { label: 'Clients', url: '/clients' },
    { label: 'Faqs', url: '/faqs' },
    { label: 'Contact Us', url: '/contact-us' },
  ],
  data: [
    { label: 'Vietnam Import Data', url: '/vietnam-import-data' },
    { label: 'Vietnam Export Data', url: '/vietnam-export-data' },
    {
      label: 'Global Trade Data',
      url: 'https://www.tradeimex.in/global-trade-data',
      newTab: true,
    },
    { label: 'Search Live Data', url: '/search-live-data' },
    { label: 'Product Directory', url: '/data-directory' },
    { label: 'HS Code Directory', url: '/hs-code-directory' },
    { label: 'Company Directory', url: '/company-directory' },
  ],
  topImports: [
    { label: 'Electronics Import Data', url: '#' },
    { label: 'Machinery Import Data', url: '#' },
    { label: 'Fabric Import Data', url: '#' },
    { label: 'Plastics Import Data', url: '#' },
    { label: 'Steel Import Data', url: '#' },
  ],
  topExports: [
    { label: 'Electronics Export Data', url: '#' },
    { label: 'Garments Export Data', url: '#' },
    { label: 'Footwear Export Data', url: '#' },
    { label: 'Coffee Export Data', url: '#' },
    { label: 'Seafood Export Data', url: '#' },
  ],
  legal: [
    { label: 'Terms Of Use', url: '/terms-of-use' },
    { label: 'Privacy Policy', url: '/privacy-policy' },
    { label: 'Disclaimer', url: '/disclaimer' },
  ],
  social: [{ platform: 'facebook', url: 'https://facebook.com' }],
  copyright: '© 2026 TradeImeX™. All Rights Reserved.',
};
