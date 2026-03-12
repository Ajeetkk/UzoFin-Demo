import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import WhyUzofin from './components/WhyUzofin';
import ApiSection from './components/ApiSection';
import IndustryStandard from './components/IndustryStandard';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';
import backgroundEmagesSectionOne from './images/sec1-images.png'

function App() {
  return (
    <div className="min-h-screen bg-brand-black text-white relative flex flex-col items-center overflow-hidden">
      {/* Background ambient glows */}
      <div className="radial-glow top-0 left-[-10%]"></div>
      <div className="radial-glow-pink top-[20%] right-[-10%]"></div>
      <div className="radial-glow-green top-[50%] left-[-20%]"></div>

      <div className="w-full max-w-[1440px] flex flex-col mx-auto relative z-10">
        <section
          className="h-screen w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundEmagesSectionOne})` }}
        >
          <Header />
          <Hero />
        </section>

        <main className="w-full px-4 md:px-12">

          <Stats />
          <Features />
          <WhyUzofin />
          <ApiSection />
          <IndustryStandard />
          <CtaSection />
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default App;
