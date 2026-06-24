import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import founderImg from '../assets/founder.png';

export default function About() {
  return (
    <section id="about" className="relative z-10 w-full py-24 md:py-32 bg-[#0c0c0c] overflow-hidden">
      
      {/* Decorative Background Glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full bg-gold-400/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Image with 3D Offset Border */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div 
              className="relative w-full max-w-[360px] aspect-[4/5] rounded-lg cursor-pointer group"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.0, ease: 'easeOut' }}
            >
              {/* Outer floating golden outline box (3D depth offset) */}
              <div className="absolute -inset-3 rounded-lg border border-gold-400/30 translate-x-2 translate-y-2 group-hover:translate-x-[-2px] group-hover:translate-y-[-2px] transition-transform duration-500 ease-out" />
              
              {/* Inner container containing the portrait */}
              <div className="relative w-full h-full rounded-lg overflow-hidden border border-gold-400/10 shadow-3d-carbon z-10 bg-carbon-950">
                <img 
                  src={founderImg} 
                  alt="Aurelian Founder" 
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Shiny overlay highlight */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narratives & Text */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              {/* Gold subtitle indicator */}
              <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-semibold text-gold-400 mb-4 block">
                THE TEAM STORY
              </span>

              {/* Title heading */}
              <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-carbon-100 leading-tight mb-8">
                Curating environments that <br />
                breathe soul into structure.
              </h2>

              {/* Philosophical description paragraphs */}
              <div className="text-carbon-350 font-light text-sm sm:text-base leading-relaxed tracking-wide space-y-6 mb-10 max-w-2xl">
                <p>
                  Founded on the principles of refined aesthetics, material honesty, and architectural precision, Aurelian designs environments that are far more than beautiful spaces. We believe that an interior should be a physical extension of a person’s story, translating raw structure into an artistic sanctuary.
                </p>
                <p>
                  Our collaborative approach fuses artisanal craftsmanship with cutting-edge 3D visualization. We select only the most premium natural stones, rich woods, and bespoke fixtures, tailoring every detail to reflect structural harmony.
                </p>
              </div>

              {/* Read story gold link */}
              <div>
                <a 
                  href="#contact" 
                  className="inline-flex items-center gap-2 group text-xs uppercase tracking-[0.25em] font-semibold text-gold-400 hover:text-gold-200 transition-colors duration-300"
                >
                  <span>Read the Full Story</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
      
    </section>
  );
}
