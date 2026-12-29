// Content of the "Our Core Offerings" section on the home page. Text is word for word from the old site.
// visual: which built-in illustration is shown on the right. image: a real picture path (replaces the illustration).
export type CoreVisual = 'customs' | 'analytics' | 'reports';

export type CoreCard = {
  title: string;
  text: string;
  visual: CoreVisual;
  image: string | null; // e.g. '/assets/home/core-customs.jpg'
  points: string[];
};

export const CORE_OFFERINGS = {
  title: 'Our Core',
  highlight: 'Offerings',
  cards: [
    {
      title: 'Vietnam Customs Import-Export Shipment Data',
      text: 'Access millions of real-time shipment records with full transparency with Vietnam customs data',
      visual: 'customs',
      image: null,
      points: [
        'Company names and shipment data by brand',
        'FOB, CIF values, unit prices, & total shipment cost.',
        'Origin & destination ports, shipping dates, & mode of transport.',
        'Invoice numbers, consignee/shipper names, & customs declarations.',
      ],
    },
    {
      title: 'Interactive Trade Analytics Search Live Data',
      text: 'Visualize trends and extract insights with powerful tools of Vietnam customs data.',
      visual: 'analytics',
      image: null,
      points: [
        'Country-wise & product-wise trade volumes',
        'Export/import trends over time',
        'Top trading partners by industry or HS code.',
        'Filter by date range, company, port, or product type.',
      ],
    },
    {
      title: 'Customized Intelligence Reports',
      text: 'Receive tailored reports specific to your business goals',
      visual: 'reports',
      image: null,
      points: [
        'Competitor import/export activity reports',
        'Supplier/buyer identification by niche products.',
        'Historical trade data analysis.',
        'Market entry feasibility assessments.',
      ],
    },
  ] satisfies CoreCard[],
};
