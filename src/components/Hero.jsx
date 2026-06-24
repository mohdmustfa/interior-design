import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import heroBg from '../assets/residential.png'; // Reused as light luxury hero background
import heroBg2 from '../assets/bg-hero-2.jpg';
import heroBg22 from '../assets/bg-hero-22.jpg';

export default function Hero() {
  // Setup scroll based parallax for the background image
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 500], [0, 150]);
  const opacityText = useTransform(scrollY, [0, 300], [1, 0]);
  const scaleBg = useTransform(scrollY, [0, 500], [1.02, 1.12]);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden py-24 md:py-32 bg-[#eaeaea]">
      
      {/* Parallax Background Image */}
      <motion.div 
        style={{ 
          y: yBg,
          scale: scaleBg,
          backgroundImage: `url(${heroBg})` 
        }} 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-300 pointer-events-none banner-shade"
      >
        
      </motion.div>

      {/* Floating 3D Geometric Accents */}
      <div className="absolute top-[20%] left-[10%] w-32 h-32 rounded-full border border-gold-500/10 blur-[1px] animate-float opacity-60 bg-[#d4af37] pointer-events-none hidden md:block" />
      <div className="absolute bottom-[25%] right-[12%] w-40 h-40 rounded-full border border-gold-500/10 blur-[1px] animate-float opacity-60 bg-[#d4af37] pointer-events-none hidden md:block" style={{ animationDelay: '-3s' }} />

      {/* Grid Lines Overlay */}
      <div className="absolute inset-0 map-grid-lines pointer-events-none opacity-25" />

      {/* Main Content Area */}
      <motion.div 
        style={{ opacity: opacityText }}
        className="relative z-10 max-w-6xl ml-0 px-6 md:px-12 text-center flex bg-[rgb(12 12 12 / 50%)] py-4 px-3 rounded-2xl flex-col items-center justify-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        {/* Subtitle tag */}
        <motion.div 
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur border border-gold-400/30 text-[9px] md:text-xs uppercase tracking-[0.3em] text-gold-600 mb-8 shadow-sm"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse"></span>
          <span>Award-winning Architectural Studio</span>
        </motion.div>

        {/* Hero Main Heading with Cormorant Garamond style and size */}
        <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-[4.5rem] font-light tracking-tight leading-[1.05] mb-10 max-w-5xl">
          Transforming Spaces <br className="hidden sm:inline" />
          Into <span className="font-serif italic font-light text-gold-500 text-gold-light-gradient">Timeless</span> <br className="sm:hidden" />
          Experiences
        </h1>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-6 justify-center w-full max-w-md sm:max-w-none">
          
          <a 
            href="#contact" 
            className="w-full sm:w-auto relative group overflow-hidden px-8 py-4 rounded-full bg-gold-400 text-gold-950 font-bold text-xs sm:text-sm uppercase tracking-widest hover:bg-gold-300 transition-all duration-300 shadow-md hover:shadow-gold-400/20 flex items-center justify-center gap-2"
          >
            <span>Consult With Our Team</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <a 
            href="#portfolio" 
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-stone-800 hover:border-gold-500 text-stone-900 hover:text-gold-600 font-bold text-xs sm:text-sm uppercase tracking-widest bg-white/50 hover:bg-white/80 transition-all duration-300 shadow-sm flex items-center justify-center"
          >
            View Portfolio
          </a>
        </div>
      </motion.div>

      {/* Down Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-carbon-450 pointer-events-none cursor-pointer"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <span className="text-[9px] uppercase tracking-[0.3em] font-semibold text-stone-100">Scroll to explore</span>
        <ChevronDown className="w-4 h-4 text-gold-500/80" />
      </motion.div>
      
    </section>
  );
}
