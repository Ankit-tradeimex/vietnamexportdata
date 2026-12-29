// Content of the "What We Offer for Businesses" section on the home page.
// "Vietnam Customs Data" is the text visible on the old site.
// Items marked placeholder: true still need their real text. Replace the text and remove the flag.
export type OfferPreview = { label: string; value: string };

export type Offer = {
  title: string;
  text: string;
  icon: 'ship' | 'chart' | 'sparkles';
  image: string | null; // e.g. '/assets/home/offer-customs.jpg' (files go in public/assets/home/)
  preview: OfferPreview[]; // a sample record shown on the picture. Empty = no card.
  placeholder?: boolean;
};

export const WHAT_WE_OFFER = {
  title: 'What We Offer for',
  highlight: 'Businesses',
  offers: [
    {
      title: 'Vietnam Customs Data',
      text: 'Access verified customs shipment records sourced directly from the Vietnam Customs Department.',
      icon: 'ship',
      image: '/assets/images/about/of1.webp',
      // sample values only, not real records
      preview: [
        { label: 'HS code', value: '0901.11' },
        { label: 'Partner', value: 'US · LAX' },
        { label: 'Weight', value: '18,240 kg' },
      ],
    },
    {
      title: 'Market Insights',
      text: 'Explore real-time trends and trade analytics.',
      icon: 'chart',
      image: '/assets/images/about/of2.webp',
      preview: [
        { label: 'Top HS growth ', value: '8517 · +12.4%' },
        { label: 'US share', value: '38%' },
        { label: 'Peak month', value: 'Nov' },
      ],
    },
    {
      title: 'Business Intelligence',
      text: 'Make informed decisions with data-driven insights.',
      icon: 'sparkles',
      image: '/assets/images/about/of3.webp',
      preview: [
        { label: 'Buyers matched', value: '146' },
        { label: 'Lanes tracked', value: '23' },
        { label: 'Alerts this week', value: '7' },
      ],
    },
  ] satisfies Offer[],
};
