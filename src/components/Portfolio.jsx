import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Eye } from 'lucide-react';
import resImg from '../assets/residential.png';
import comImg from '../assets/commercial.png';
import kitImg from '../assets/kitchen.png';
import bedImg from '../assets/bedroom.png';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filters = ['ALL', 'RESIDENTIAL', 'COMMERCIAL', 'KITCHEN', 'BEDROOM'];

  const projects = [
    {
      id: 1,
      title: 'The Obsidian Penthouse',
      category: 'RESIDENTIAL',
      location: 'Manhattan, NY',
      image: resImg,
      gridClass: 'md:col-span-2 md:row-span-1',
    },
    {
      id: 2,
      title: 'Luminary Headquarters',
      category: 'COMMERCIAL',
      location: 'Soho, London',
      image: comImg,
      gridClass: 'md:col-span-1 md:row-span-2',
    },
    {
      id: 3,
      title: 'Monolithic Kitchen Studio',
      category: 'KITCHEN',
      location: 'Paris, France',
      image: kitImg,
      gridClass: 'md:col-span-1 md:row-span-1',
    },
    {
      id: 4,
      title: 'Aura Master Suite',
      category: 'BEDROOM',
      location: 'Beverly Hills, CA',
      image: bedImg,
      gridClass: 'md:col-span-1 md:row-span-1',
    },
    {
      id: 5,
      title: 'Emerald Dining Salon',
      category: 'RESIDENTIAL',
      location: 'Milan, Italy',
      image: resImg, // fallback/reuse
      gridClass: 'md:col-span-2 md:row-span-1',
    },
  ];

  // Filter projects list
  const filteredProjects = activeFilter === 'ALL'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="portfolio" className="relative z-10 w-full py-24 md:py-32 bg-[#0c0c0c] border-t border-carbon-900/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-semibold text-gold-400 mb-4 block">
              PORTFOLIO SELECTION
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-carbon-100">
              Curated Spaces
            </h2>
          </div>

          {/* Filters List */}
          <div className="flex flex-wrap items-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-[10px] sm:text-xs font-semibold tracking-widest uppercase transition-all duration-300 rounded-full border ${
                  activeFilter === filter
                    ? 'bg-gold-400 border-gold-400 text-gold-950 shadow-3d-gold'
                    : 'border-carbon-800 text-carbon-450 hover:border-gold-400 hover:text-gold-400'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-[250px] md:auto-rows-[300px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer border border-carbon-900 hover:border-gold-400/30 transition-all duration-500 shadow-3d-carbon ${project.gridClass}`}
              >
                {/* Project Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Dark Vignette Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/20 opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* Glassmorphic Project Info Panel (pops up on hover) */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out flex items-center justify-between">
                    
                    <div>
                      {/* Sub-details */}
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] uppercase tracking-widest text-gold-400 font-semibold">
                          {project.category}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-carbon-500"></span>
                        <span className="text-[10px] tracking-wide text-carbon-350">
                          {project.location}
                        </span>
                      </div>

                      {/* Main Title */}
                      <h3 className="font-serif text-lg md:text-xl font-bold tracking-wide text-carbon-50">
                        {project.title}
                      </h3>
                    </div>

                    {/* View Details Icon */}
                    <div className="w-10 h-10 rounded-full glass-panel border border-gold-400/30 flex items-center justify-center text-gold-400 hover:bg-gold-400 hover:text-gold-950 transition-colors duration-300 shadow-lg">
                      <Eye className="w-4 h-4" />
                    </div>

                  </div>
                </div>

                {/* Grid Line Accents */}
                <div className="absolute inset-0 pointer-events-none border border-gold-400/5 group-hover:border-gold-400/10 transition-colors duration-300" />
                
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
