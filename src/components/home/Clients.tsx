import Image from 'next/image';
import { Building2 } from 'lucide-react';

import { defaultClients, type ClientItem, type ClientsContent } from '@/lib/clients';

function Tile({ client }: { client: ClientItem }) {
  return (
    <li className="flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl border border-[#dbe6ec] bg-white px-4 shadow-sm dark:border-[#244458]">
      {client.logo ? (
        <Image
          src={client.logo}
          alt={client.name}
          width={112}
          height={40}
          className="h-10 w-28 object-contain"
        />
      ) : (
        <span className="flex items-center gap-2 text-sm font-semibold text-[#234b63]">
          <Building2 className="h-4 w-4 text-[#159eb5]" aria-hidden="true" />
          {client.name}
        </span>
      )}
    </li>
  );
}

function MarqueeRow({ clients, reverse = false }: { clients: ClientItem[]; reverse?: boolean }) {
  const loop = [...clients, ...clients];
  const animation = reverse
    ? 'animate-[marquee-rev_45s_linear_infinite]'
    : 'animate-[marquee_45s_linear_infinite]';

  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className={`flex w-max group-hover:[animation-play-state:paused] ${animation}`}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex gap-4 pr-4">
            {loop.map((client, index) => (
              <Tile key={`${client.name}-${index}`} client={client} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

type ClientsProps = { data?: ClientsContent };

export default function Clients({ data = defaultClients }: ClientsProps) {
  if (data.clients.length === 0) return null;

  const half = Math.ceil(data.clients.length / 2);
  const rowA = data.clients.slice(0, half);
  const rowB = data.clients.slice(half);

  return (
    <section
      aria-labelledby="clients-title"
      className="bg-white px-4 py-16 dark:bg-[#0a1b28] sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#159eb5] dark:text-[#4cc2d8]">
          {data.eyebrow}
        </p>
        <h2
          id="clients-title"
          className="mt-3 text-3xl font-bold text-[#234b63] dark:text-[#f1f6f9] sm:text-4xl"
        >
          {data.title}
        </h2>
        <p className="mt-4 text-[#4a6678] dark:text-[#9fb6c5]">{data.description}</p>
      </div>

      {/* Moving rows */}
      <div className="group mt-12 space-y-4 motion-reduce:hidden">
        <MarqueeRow clients={rowA} />
        {rowB.length > 0 && <MarqueeRow clients={rowB} reverse />}
      </div>

      {/* Still grid for visitors who prefer less motion */}
      <ul className="mx-auto mt-12 hidden max-w-5xl flex-wrap justify-center gap-4 motion-reduce:flex">
        {data.clients.map((client) => (
          <Tile key={client.name} client={client} />
        ))}
      </ul>
    </section>
  );
}
