import { useEffect } from 'react';
import { Hero } from '../components/home/Hero';
import { About } from '../components/home/About';
import { Expertise } from '../components/home/Expertise';
import { Work } from '../components/home/Work';
import { Journey } from '../components/home/Journey';
import { Contact } from '../components/home/Contact';

export default function Home() {
  useEffect(() => {
    document.title = 'Lakhanpal — Data Engineer & Analyst';
  }, []);

  return (
    <main id="main">
      <Hero />
      <About />
      <Expertise />
      <Work />
      <Journey />
      <Contact />
    </main>
  );
}
