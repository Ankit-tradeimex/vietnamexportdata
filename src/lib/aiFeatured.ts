export type AiIconName =
  | 'chat'
  | 'buyers'
  | 'shipments'
  | 'suppliers'
  | 'company'
  | 'hs'
  | 'market'
  | 'report';

export type AiTone = 'teal' | 'red' | 'amber' | 'navy';

export type AiImage = { light?: string; dark?: string; alt: string };

export type AiStat = { label: string; value: string; note?: string };

export type AiChart = {
  title: string;
  source: string;
  bars: { label: string; value: number }[];
};

export type AiChip = { icon: AiIconName; tone: AiTone; title: string };

export type AiFeaturedContent = {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  image: AiImage;
  stats: AiStat[];
  chart: AiChart;
  chips: AiChip[];
  cta: { label: string; url: string };
};

export const defaultAiFeatured: AiFeaturedContent = {
  badge: 'AI-powered trade intelligence',
  title: 'One AI platform for complete',
  highlight: 'Vietnam trade intelligence',
  description:
    'Search, analyze and understand Vietnam’s trade in one place, from shipment data to buyers, suppliers and market trends.',
  image: {
    // Add the file paths here when the images are ready:
    // light: '/images/ai/ai-light.png',
    // dark: '/images/ai/ai-dark.png',
    alt: 'An AI brain connected to charts, data, a robot assistant and a cargo ship',
  },
  stats: [
    { label: 'Total trade, 2025', value: '$930.05B', note: '+18.2% year on year' },
    { label: 'Trade surplus, 2025', value: '$20.03B' },
    { label: 'Export items above $1B', value: '36', note: 'in 2025' },
  ],
  chart: {
    title: 'Top export markets, 2025 ($B)',
    source: 'Vietnam Customs estimates',
    bars: [
      { label: 'US', value: 151.9 },
      { label: 'China', value: 69 },
      { label: 'EU', value: 56 },
      { label: 'ASEAN', value: 38 },
      { label: 'Korea', value: 29 },
      { label: 'Japan', value: 27 },
    ],
  },
  chips: [
    { icon: 'chat', tone: 'teal', title: 'Ask in plain English' },
    { icon: 'buyers', tone: 'red', title: 'Buyer discovery' },
    { icon: 'suppliers', tone: 'amber', title: 'Supplier discovery' },
    { icon: 'shipments', tone: 'navy', title: 'Shipment analysis' },
    { icon: 'company', tone: 'teal', title: 'Company intelligence' },
    { icon: 'hs', tone: 'navy', title: 'HS code lookup' },
    { icon: 'market', tone: 'red', title: 'Market insights' },
    { icon: 'report', tone: 'amber', title: 'AI reports' },
  ],
  cta: { label: 'Try AI Search', url: '/ai-search' },
};
