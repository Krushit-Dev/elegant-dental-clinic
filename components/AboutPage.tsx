import React, { useEffect } from 'react';
import About from './About';

const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <main className="pt-24">
      <About />
    </main>
  );
};

export default AboutPage;



