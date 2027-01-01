'use client';
import AiFeatured from '@/components/common/AiFeatured';
import Countries from '@/components/common/Countries';
import Stats from '@/components/common/Stats';
import Testimonials from '@/components/common/Testimonials';
import AboutData from '@/components/home/AboutData';
import AccessSearch from '@/components/home/AccessSearch';
import AsFeatured from '@/components/home/AsFeatured';
import Blogs from '@/components/home/Blogs';
import Clients from '@/components/home/Clients';
import CoreOfferings from '@/components/home/CoreOfferings';
import FaqAccordion from '@/components/home/FaqAccordion';
import Hero from '@/components/home/Hero';
import SearchToggle from '@/components/home/SearchToggle';
import TopTradeMarkets from '@/components/home/TopTradeMarkets';
import WhatWeOffer from '@/components/home/WhatWeOffer';
import WhyChoose from '@/components/home/WhyChoose';

const Home = () => {
  return (
    <div className="overflow-x-hidden sm:overflow-x-visible">
      <Hero />
      <Stats />
      <AboutData />
      <AsFeatured />
      <SearchToggle />
      <AccessSearch />
      <AiFeatured />
      <WhatWeOffer />
      <CoreOfferings />
      <TopTradeMarkets />
      <WhyChoose />
      <Clients />
      <Countries />
      <Testimonials />
      <Blogs />
      <FaqAccordion />
    </div>
  );
};

export default Home;
