export type SectionImage = {
  /** path inside /public, like '/images/about/main.webp'. Leave out for a placeholder. */
  src?: string;
  alt: string;
};

export type AboutContent = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  points: string[];
  caption: string;
  images: {
    main: SectionImage;
    secondary: SectionImage;
  };
};

/** Built-in English text. The CMS can replace it later. Edit freely. */
export const defaultAbout: AboutContent = {
  eyebrow: 'About the data',
  title: 'Vietnam Trade Data – Unlock Insights with Verified Vietnam Import-Export Customs Data',
  paragraphs: [
    "In today’s world of fast-paced trade and global uncertainty, what you don’t know about trade data can cost you. That’s why we exist—not just to show you numbers but to decode Vietnam's import-export landscape into strategic clarity with Vietnam trade data.",
    'Access the most comprehensive and accurate Vietnam import-export data reports sourced directly from Vietnam Customs. Transform raw trade data into a global strategy with Vietnam’s most comprehensive import-export intelligence platform and a top Vietnam trade data provider – VietnamExportdata. Make confident business decisions with deep trade intelligence designed for global traders, manufacturers, import-export businesses, and market analysts.',
    'Our platform provides comprehensive, verified, and searchable Vietnam customs data & Vietnam shipment data to help you make smarter trade decisions and grow your business across borders.',
  ],
  points: [
    'Simultaneous Vietnam Trade Insights',
    'Improved Decision-Making',
    'Increased Transparency',
    'Enhanced Marketing',
  ],
  caption: 'Customs-based trade records',
  images: {
    main: {
      src: '/assets/images/about/ab1.webp',
      alt: 'Container port handling Vietnam export and import cargo',
    },
    secondary: {
      src: '/assets/images/about/ab2.webp',
      alt: 'Searching Vietnam trade records on the platform',
    },
  },
};
