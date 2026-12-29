'use client';
import Countries from '@/components/common/Countries';
import Stats from '@/components/common/Stats';
import AboutData from '@/components/home/AboutData';
import AccessSearch from '@/components/home/AccessSearch';
import CoreOfferings from '@/components/home/CoreOfferings';
import Hero from '@/components/home/Hero';
import SearchToggle from '@/components/home/SearchToggle';
import TopTradeMarkets from '@/components/home/TopTradeMarkets';
import WhatWeOffer from '@/components/home/WhatWeOffer';
import WhyChoose from '@/components/home/WhyChoose';

const Home = () => {
  return (
    <div>
      <Hero />
      <Stats />
      <AboutData />
      <SearchToggle />
      <AccessSearch />
      <WhatWeOffer />
      <CoreOfferings />
      <TopTradeMarkets />
      <WhyChoose />
      <Countries />
    </div>
  );
};

export default Home;
