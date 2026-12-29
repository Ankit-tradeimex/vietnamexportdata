// Content of the "Access Vietnam's Top Trade Markets" section on the home page.
// Text is word for word from the old site. Optional: set mapImage to a real Vietnam map SVG/PNG path.
export const TOP_MARKETS = {
  title: "Access Vietnam's Top Trade Markets &",
  highlight: 'Vietnam Import-Export Data by Country',
  text: "Looking to explore top trade markets or dive into Vietnam's import-export data by country? Look no further! With our platform, VietnamExportdata, you can easily gain access to detailed information on Vietnam's import-export activities with different countries and exclusive trade shipment data for Vietnam's trade with the biggest Vietnam trade partners. Whether you're a business enthusiast or simply curious about international trade, our platform offers a user-friendly experience to help you navigate the vast world of imports and exports, along with Vietnam's import-export data with its top trade partners and international markets. Our Vietnam trade database provides reliable insights into Vietnam trade by country, helping businesses analyze import export Vietnam trends and gain a deeper understanding of Vietnam imports and exports for smarter trade decisions.",
  mapImage: null as string | null, // e.g. '/assets/home/vietnam-map.svg'
  chips: [
    { title: 'Shipments', tags: ['Import/Export', 'Bilateral Trade'], icon: 'ship', pos: 'tl' },
    {
      title: 'Trading Partners',
      tags: ['Top Partners', 'Top Shipments'],
      icon: 'handshake',
      pos: 'tr',
    },
    { title: 'Import/Export', tags: ['Importers', 'Exporters'], icon: 'swap', pos: 'ml' },
    { title: 'Trade Volume', tags: ['Global Trend', 'Market Analyse'], icon: 'chart', pos: 'mr' },
    { title: 'Pricing', tags: ['Sorting', 'Market Trends'], icon: 'tag', pos: 'bl' },
    { title: 'Port', tags: ['Port of Loading', 'Port of Discharge'], icon: 'anchor', pos: 'br' },
  ] as const,
};
