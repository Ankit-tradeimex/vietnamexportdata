export type SearchTab = 'live' | 'ai';

export type TabContent = {
  label: string;
  eyebrow: string;
  title: string;
  description: string;
};

/** The order the tabs appear in. */
export const searchTabOrder: SearchTab[] = ['live', 'ai'];

export const searchTabs: Record<SearchTab, TabContent> = {
  live: {
    label: 'Live Data Search',
    eyebrow: 'Try before you subscribe',
    title: 'Live import-export data search',
    description:
      'Want to see what real Vietnam import-export data looks like? Enter a product, an HS code, or both.',
  },
  ai: {
    label: 'AI Search',
    eyebrow: 'AI-powered search',
    title: 'Ask Vietnam trade data anything',
    description:
      'Type a question in plain language and let AI search the records for buyers, suppliers and trends.',
  },
};

/** The page that answers AI questions. */
export const aiSearchPath = '/ai-search';

export const aiExamples: string[] = [
  'Which companies export coffee from Vietnam to Germany?',
  'Who are the top importers of electronics in Vietnam?',
  'Show Vietnam footwear exports to the USA',
  'Which countries supply steel to Vietnam?',
];
