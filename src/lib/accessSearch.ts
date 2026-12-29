// Content of the "Access and Quick Search" section on the home page.
// Text is taken word for word from the old site. Add an image path to a card to replace its icon.
export type AccessCard = {
  title: string;
  text: string;
  icon: 'globe' | 'target' | 'eye';
  image: string | null; // e.g. '/assets/home/access-1.png' (put files in public/assets/home/)
};

export const ACCESS_SEARCH = {
  eyebrow: 'Quick search',
  title: 'Access and Quick Search',
  highlight: 'Vietnam Import-Export Data',
  cards: [
    {
      title: 'Simultaneous Vietnam Trade Insights',
      text: 'A key benefit of utilizing the Search live Vietnam trade data feature for both Vietnam Import and Export statistics is the provision of simultaneous and real-time insights.',
      icon: 'globe',
      image: null,
    },
    {
      title: 'Improved Decision-Making',
      text: 'By leveraging our live search Vietnam import export data features, businesses can make more informed decisions.',
      icon: 'target',
      image: null,
    },
    {
      title: 'Increased Transparency',
      text: 'In the current global market, transparency is crucial. Live data search offers enhanced visibility into Vietnam shipment data.',
      icon: 'eye',
      image: null,
    },
  ] satisfies AccessCard[],
};
