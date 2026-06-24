import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Expertise from './components/Expertise';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import Portfolio from './components/Portfolio';
import Approach from './components/Approach';
import Contact from './components/Contact';
import Footer from './components/Footer';
import resImg from './assets/residential.png';
import { Sparkles } from 'lucide-react';

function App() {

  return (
    <div className="bg-[#0a0a0a] text-carbon-100 min-h-screen relative font-sans overflow-x-hidden selection:bg-gold-400 selection:text-gold-950">
      
      {/* Structural layout grid overlay */}
      <div className="fixed inset-y-0 left-1/4 w-[1px] bg-carbon-900/10 pointer-events-none z-0 hidden md:block" />
      <div className="fixed inset-y-0 left-2/4 w-[1px] bg-carbon-900/10 pointer-events-none z-0 hidden md:block" />
      <div className="fixed inset-y-0 left-3/4 w-[1px] bg-carbon-900/10 pointer-events-none z-0 hidden md:block" />

      {/* Global Header */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Metrics Section */}
      <Stats />

      {/* Philosophy & Team Section */}
      <About />

    
      {/* Before / After Transformation Section */}
      <section className="relative z-10 w-full py-24 md:py-32 bg-[#0c0c0c] border-t border-carbon-900/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-semibold text-gold-400 mb-4 block">
              SPATIAL METAMORPHOSIS
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-carbon-100 mb-6">
              Bespoke Transformations
            </h2>
            <p className="text-carbon-400 font-light text-sm md:text-base leading-relaxed">
              Witness the power of luxury design. Drag the slider to reveal the physical transformation from a raw, unpolished concrete shell to our finished residential masterwork.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Side: Before/After Comparison Slider */}
            <div className="lg:col-span-12 w-full">
              <BeforeAfterSlider 
                beforeImage={resImg} 
                afterImage={resImg} 
                beforeLabel="BEFORE RENOVATION"
                afterLabel="AFTER DESIGN"
              />
            </div>
          </div>

        </div>
      </section>
                       
      {/* Service Expertise Section */}
      <Expertise />
      {/* Portfolio Gallery Section */}
      <Portfolio />

      {/* Stepped Process Section */}
      <Approach />

      {/* Contact Section with Interactive Map */}
      <Contact />

      {/* Global Footer */}
      <Footer />

    </div>
  );
}

export default App;
