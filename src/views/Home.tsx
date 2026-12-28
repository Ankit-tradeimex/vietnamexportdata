'use client';
import LiveSearchBar from '@/components/common/LiveSearchBar';
import Stats from '@/components/common/Stats';
import AboutData from '@/components/home/AboutData';
import Hero from '@/components/home/Hero';
import TickerBar from '@/components/home/TickerBar';
import React from 'react';

const Home = () => {
  return (
    <div>
      <Hero />
      <Stats />
      <AboutData />
      <LiveSearchBar />
    </div>
  );
};

export default Home;
