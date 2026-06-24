import React from 'react';
import { motion } from 'framer-motion';

export default function Stats() {
  const stats = [
    { number: '12+', label: 'Years of Excellence', detail: 'Designing bespoke luxury spaces globally' },
    { number: '412+', label: 'Projects Delivered', detail: 'From custom penthouses to boutique hotels' },
    { number: '171+', label: 'Happy Clients', detail: 'Elite patrons who value architectural distinction' },
  ];

  return (
    <section className="relative z-10 w-full bg-[#0a0a0a] py-16 md:py-24 border-y border-carbon-900/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-center divide-y md:divide-y-0 md:divide-x divide-carbon-900">
          
          {stats.map((stat, idx) => (
            <motion.div 
              key={stat.label}
              className="flex flex-col items-center text-center p-6 md:p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: idx * 0.15, duration: 0.8, ease: 'easeOut' }}
            >
              {/* Stat Number */}
              <span className=" text-5xl md:text-6xl font-extrabold text-gold-400 text-gold-gradient tracking-tight mb-3">
                {stat.number}
              </span>
              
              {/* Stat Label */}
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-carbon-100 mb-2">
                {stat.label}
              </span>

              {/* Stat Details */}
              <span className="text-xs text-carbon-400 font-light tracking-wide max-w-[220px]">
                {stat.detail}
              </span>
            </motion.div>
          ))}
          
        </div>
      </div>
    </section>
  );
}
