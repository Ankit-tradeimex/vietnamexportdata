export type TradeFlow = 'import' | 'export';

export type SearchMode = 'data' | 'company';

/** One choice in a switch: the value we send, and the label people see. */
export type Choice<T extends string> = {
  value: T;
  label: string;
};

export const tradeFlows: Choice<TradeFlow>[] = [
  { value: 'import', label: 'Import' },
  { value: 'export', label: 'Export' },
];

export const searchModes: Choice<SearchMode>[] = [
  { value: 'data', label: 'Data' },
  { value: 'company', label: 'Company' },
];

export type SearchExample = {
  product: string;
  hs: string;
};

export const searchExamples: SearchExample[] = [
  { product: 'Coffee', hs: '0901' },
  { product: 'Cashew nuts', hs: '0801' },
  { product: 'Leather footwear', hs: '6403' },
  { product: 'Mobile phones', hs: '8517' },
];

/** The page that shows the results. */
export const liveSearchPath = '/search-live-data';
