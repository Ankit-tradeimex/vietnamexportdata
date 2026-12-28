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
  title: 'What is Vietnam export import data?',
  paragraphs: [
    'Vietnam export import data is the record of goods that enter and leave the country, built from customs declarations. Each record describes a shipment: what moved, how much it was worth, and where it went or came from.',
    'Taken together, these records show who is trading, which products are moving and which countries Vietnam trades with. Instead of guessing, exporters, importers, logistics teams and analysts can see real trade activity.',
    'Vietnam Export Data brings these records into one searchable place. Search by product, HS code or company, ask questions in plain language with AI search, or request a custom report.',
  ],
  points: [
    'Export and import records',
    'Search by product, HS code or company',
    'AI-assisted search in plain language',
    'Custom reports on request',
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
