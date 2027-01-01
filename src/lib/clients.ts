export type ClientItem = {
  name: string;
  logo?: string;
};

export type ClientsContent = {
  eyebrow: string;
  title: string;
  description: string;
  clients: ClientItem[];
};

// Sample clients. The CMS will send real names and logos.
export const defaultClients: ClientsContent = {
  eyebrow: 'Happy clients',
  title: 'Trusted by teams that trade',
  description: 'Importers, exporters and research teams use our data every day.',
  clients: [
    { name: 'Client 1' },
    { name: 'Client 2' },
    { name: 'Client 3' },
    { name: 'Client 4' },
    { name: 'Client 5' },
    { name: 'Client 6' },
    { name: 'Client 7' },
    { name: 'Client 8' },
    { name: 'Client 9' },
    { name: 'Client 10' },
    { name: 'Client 11' },
    { name: 'Client 12' },
  ],
};
