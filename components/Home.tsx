import React from 'react';
import Hero from './Hero';
import Services from './Services';
import Process from './Process';
import Gallery from './Gallery';
import Pediatric from './Pediatric';
import Testimonials from './Testimonials';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Services />
      <Process />
      <Gallery />
      <Pediatric />
      <Testimonials />
    </>
  );
};

export default Home;