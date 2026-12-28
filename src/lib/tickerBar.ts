export type Trend = 'up' | 'down';

export type TickerIcon = 'scale' | 'globe' | 'ship' | 'trend';

export type TickerItem = {
  label: string;
  value: string;
  icon: TickerIcon;
  change?: string;
  trend?: Trend;
};

export type YearValue = {
  year: string;
  /** used only for the bar height */
  value: number;
  /** the text shown above the bar */
  display: string;
};

export type FeaturedItem = {
  label: string;
  value: string;
  change: string;
  note: string;
  bars: YearValue[];
  chip: string;
};

export type TickerData = {
  featured: FeaturedItem;
  items: TickerItem[];
};

/** Built-in 2025 figures. The CMS can replace them later. */
export const defaultTicker: TickerData = {
  featured: {
    label: 'Total trade · 2025',
    value: '$930.05 billion',
    change: '+18.2%',
    note: 'A record high, up from $786.3 billion in 2024.',
    bars: [
      { year: '2023', value: 681, display: '$681B' },
      { year: '2024', value: 786.3, display: '$786B' },
      { year: '2025', value: 930.05, display: '$930B' },
    ],
    chip: '36 export items over $1 billion each',
  },

  items: [
    // change is calculated: the surplus was $24.77 billion in 2024
    {
      label: 'Trade surplus, 2025',
      value: '$20.03 billion',
      icon: 'scale',
      change: '-19.1%',
      trend: 'down',
    },
    {
      label: 'Exports to the United States',
      value: '$153.2 billion',
      icon: 'globe',
      change: '-19.1%',
      trend: 'up',
    },
    {
      label: 'Imports from China',
      value: '$186 billion',
      icon: 'ship',
      change: '-19.1%',
      trend: 'down',
    },
    {
      label: 'Surplus with the United States',
      value: '$133.9 billion',
      icon: 'trend',
      change: '+28.2%',
      trend: 'up',
    },
  ],
};
