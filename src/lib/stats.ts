export type StatIcon = 'calendar' | 'users' | 'globe' | 'file';

export type StatItem = {
  /** the number that counts up */
  value: number;
  /** what comes after it, like '+' or 'k+' */
  suffix: string;
  label: string;
  icon: StatIcon;
};

/** Built-in numbers. The CMS can replace them later. */
export const defaultStats: StatItem[] = [
  { value: 7, suffix: '+', label: 'Years of experience', icon: 'calendar' },
  { value: 10, suffix: 'k+', label: 'Clients', icon: 'users' },
  { value: 100, suffix: '+', label: 'Countries covered', icon: 'globe' },
  { value: 1, suffix: 'B+', label: 'Reports delivered', icon: 'file' },
];
