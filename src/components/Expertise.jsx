import React from 'react';
import { motion } from 'framer-motion';
import { Home, Briefcase, UtensilsCrossed, Layout, Hammer, Boxes } from 'lucide-react';
import TiltCard from './TiltCard';

export default function Expertise() {
  const services = [
    {
      icon: <Home className="w-6 h-6 text-gold-300" />,
      title: 'Residential',
      desc: 'Bespoke living spaces and high-end estate interiors crafted with absolute refinement, customized to represent your personal story.',
    },
    {
      icon: <Briefcase className="w-6 h-6 text-gold-300" />,
      title: 'Commercial',
      desc: 'Innovative, functional luxury workspaces and boutique retail spaces designed to reflect brand identity and elevate client interaction.',
    },
    {
      icon: <UtensilsCrossed className="w-6 h-6 text-gold-300" />,
      title: 'Kitchen & Bath',
      desc: 'Ultra-premium culinary environments and home spa settings configured with natural stone, warm brass, and state-of-the-art automation.',
    },
    {
      icon: <Layout className="w-6 h-6 text-gold-300" />,
      title: 'Space Planning',
      desc: 'Precision spatial optimization analyses to configure flow, balance proportions, and unlock the architectural potential of any layout.',
    },
    {
      icon: <Hammer className="w-6 h-6 text-gold-300" />,
      title: 'Renovation',
      desc: 'Meticulous restorations and modern updates that breathe new architectural life into historic homes and outdated layouts.',
    },
    {
      icon: <Boxes className="w-6 h-6 text-gold-300" />,
      title: '3D Visualization',
      desc: 'Stunning, photorealistic WebGL virtual walkthroughs and material simulations to preview your luxury spaces prior to construction.',
    },
  ];

  return (
    <section id="expertise" className="relative z-10 w-full py-24 md:py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.span 
            className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-semibold text-gold-400 mb-4 block"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            OUR FIELDS OF WORK
          </motion.span>
          <motion.h2 
            className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-carbon-100 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Our Expertise
          </motion.h2>
          <motion.p 
            className="text-carbon-400 font-light text-sm md:text-base leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Delivering comprehensive architectural solutions from conceptual sketches to custom hand-picked materials and fine styling details.
          </motion.p>
        </div>

        {/* 3D Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
            >
              <TiltCard className="h-full">
                <div className="h-full glass-panel hover:border-gold-400/30 p-8 rounded-2xl transition-all duration-300 flex flex-col justify-between hover:shadow-3d-gold bg-[#0e0e0e]/50 backdrop-blur-md relative overflow-hidden group">
                  
                  {/* Glowing card border overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-b from-gold-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div>
                    {/* Icon container */}
                    <div className="w-12 h-12 rounded-xl bg-gold-400/10 border border-gold-400/25 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>

                    {/* Card Title */}
                    <h3 className="font-serif text-lg font-semibold tracking-wider text-carbon-100 mb-4 group-hover:text-gold-300 transition-colors duration-300">
                      {service.title}
                    </h3>

                    {/* Card Description */}
                    <p className="text-xs text-carbon-450 font-light tracking-wide leading-relaxed">
                      {service.desc}
                    </p>
                  </div>

                  {/* Corner Accent Detail */}
                  <div className="absolute bottom-4 right-4 w-1.5 h-1.5 border-b border-r border-carbon-700 group-hover:border-gold-400 transition-colors duration-300" />
                  
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
