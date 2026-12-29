// Content of the "Why Choose Our Platform?" section on the home page. Text is word for word from the old site.
export type WhyReason = {
  title: string;
  text: string;
  icon: 'zap' | 'shield' | 'search' | 'download' | 'sliders';
};

export const WHY_CHOOSE = {
  title: 'Why Choose',
  highlight: 'Our Platform?',
  reasons: [
    { title: 'Real-Time Data', text: 'Access up-to-date trade information instantly', icon: 'zap' },
    {
      title: 'Verified Sources',
      text: 'All data is sourced directly from official records',
      icon: 'shield',
    },
    {
      title: 'Intuitive Search',
      text: 'Find by product, HS code, company, or port',
      icon: 'search',
    },
    {
      title: 'Exportable Insights',
      text: 'Download charts and reports in multiple formats',
      icon: 'download',
    },
    {
      title: 'Tailored Solutions',
      text: 'Customized analytics to fit your business needs',
      icon: 'sliders',
    },
  ] satisfies WhyReason[],
};
