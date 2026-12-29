export type CountryCode =
  | 'US'
  | 'CN'
  | 'KR'
  | 'JP'
  | 'TW'
  | 'TH'
  | 'DE'
  | 'NL'
  | 'IN'
  | 'SG'
  | 'MY'
  | 'HK';

export type Country = {
  code: CountryCode;
  name: string;
  url: string;
};

export type CountriesContent = {
  eyebrow: string;
  title: string;
  description: string;
  cardLabel: string;
  seeAll: { label: string; url: string };
  countries: Country[];
};

export const defaultCountries: CountriesContent = {
  eyebrow: 'Trading partners',
  title: 'Vietnam import and export data by country',
  description: 'Pick a country to see Vietnam’s trade with it.',
  cardLabel: 'Import & Export Data',
  seeAll: { label: 'See all countries', url: '/countries' },
  countries: [
    { code: 'US', name: 'United States', url: '/countries/united-states' },
    { code: 'CN', name: 'China', url: '/countries/china' },
    { code: 'KR', name: 'South Korea', url: '/countries/south-korea' },
    { code: 'JP', name: 'Japan', url: '/countries/japan' },
    { code: 'TW', name: 'Taiwan', url: '/countries/taiwan' },
    { code: 'TH', name: 'Thailand', url: '/countries/thailand' },
    { code: 'DE', name: 'Germany', url: '/countries/germany' },
    { code: 'NL', name: 'Netherlands', url: '/countries/netherlands' },
    { code: 'IN', name: 'India', url: '/countries/india' },
    { code: 'SG', name: 'Singapore', url: '/countries/singapore' },
    { code: 'MY', name: 'Malaysia', url: '/countries/malaysia' },
    { code: 'HK', name: 'Hong Kong', url: '/countries/hong-kong' },
  ],
};
