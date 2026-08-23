import React from 'react';
import { ParticleCanvas } from './components/visual/ParticleCanvas';
import { GlowSpotlight } from './components/visual/GlowSpotlight';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { BackToTop } from './components/layout/BackToTop';

import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Contact } from './sections/Contact';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-800 overflow-x-hidden">
      {/* Efek Visual Latar Belakang */}
      <GlowSpotlight />
      <ParticleCanvas />

      {/* Indikator Progres Scroll Bagian Atas */}
      <ScrollProgress />

      {/* Header Navigasi */}
      <Navbar />

      {/* Bagian Utama Halaman */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* Footer dan Ajakan Bertindak (CTA) */}
      <Footer />

      {/* Tombol Aksi Melayang (Kembali ke Atas) */}
      <BackToTop />
    </div>
  );
};

export default App;
