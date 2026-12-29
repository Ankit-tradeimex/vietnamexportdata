import US from 'country-flag-icons/react/3x2/US';
import CN from 'country-flag-icons/react/3x2/CN';
import KR from 'country-flag-icons/react/3x2/KR';
import JP from 'country-flag-icons/react/3x2/JP';
import TW from 'country-flag-icons/react/3x2/TW';
import TH from 'country-flag-icons/react/3x2/TH';
import DE from 'country-flag-icons/react/3x2/DE';
import NL from 'country-flag-icons/react/3x2/NL';
import IN from 'country-flag-icons/react/3x2/IN';
import SG from 'country-flag-icons/react/3x2/SG';
import MY from 'country-flag-icons/react/3x2/MY';
import HK from 'country-flag-icons/react/3x2/HK';

import { defaultCountries, type CountriesContent, type CountryCode } from '@/lib/countries';

const FLAGS: Record<CountryCode, typeof US> = {
  US,
  CN,
  KR,
  JP,
  TW,
  TH,
  DE,
  NL,
  IN,
  SG,
  MY,
  HK,
};

type CountriesProps = { data?: CountriesContent };

export default function Countries({ data = defaultCountries }: CountriesProps) {
  return (
    <section
      aria-labelledby="countries-title"
      className="bg-white px-4 py-4 dark:bg-[#0a1b28] sm:px-6 lg:py-4"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#159eb5] dark:text-[#4cc2d8]">
            {data.eyebrow}
          </p>
          <h2
            id="countries-title"
            className="mt-3 text-3xl font-bold text-[#234b63] dark:text-[#f1f6f9] sm:text-4xl"
          >
            {data.title}
          </h2>
          <p className="mt-4 text-[#4a6678] dark:text-[#9fb6c5]">{data.description}</p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {data.countries.map((country) => {
            const Flag = FLAGS[country.code];
            return (
              <li key={country.code}>
                <a
                  href={country.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col items-center gap-3 rounded-2xl border border-[#dbe6ec] bg-white p-6 text-center transition duration-200 hover:-translate-y-1 hover:border-[#159eb5] hover:shadow-lg dark:border-[#244458] dark:bg-[#0f2231] dark:hover:border-[#4cc2d8] dark:hover:bg-[#16303f]"
                >
                  <Flag title={country.name} className="h-8 w-12 rounded-sm shadow-sm" />
                  <span className="font-semibold text-[#234b63] dark:text-[#f1f6f9]">
                    {country.name}
                  </span>
                  <span className="text-sm text-[#159eb5] dark:text-[#4cc2d8]">
                    {data.cardLabel}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 text-center">
          <a
            href={data.seeAll.url}
            className="inline-flex items-center rounded-full bg-[#d94f55] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#c3434a]"
          >
            {data.seeAll.label}
          </a>
        </div>
      </div>
    </section>
  );
}
