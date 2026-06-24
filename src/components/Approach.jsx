import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, CheckCircle2 } from 'lucide-react';

export default function Approach() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      title: 'DISCOVERY',
      subtitle: 'Spatial Analysis & Client Briefing',
      desc: 'We begin with an in-depth dialogue to extract your vision, aesthetic desires, and lifestyle demands. Our team performs full site surveys, analyzing volume, architectural features, and natural lighting patterns.',
      deliverables: ['Detailed Project Briefing', 'Budget Framework & Milestones', 'Spatial Survey Documentation'],
    },
    {
      num: '02',
      title: 'CONCEPT',
      subtitle: 'Mood Boards & Architectural Styling',
      desc: 'Translating discussions into tangible ideas, we curate material palettes, furniture concepts, and mood boards. We establish the emotional feel, color schemes, and textural direction of the spaces.',
      deliverables: ['Curated Mood Boards', 'Material & Texture Samples', 'Initial Spatial Sketches'],
    },
    {
      num: '03',
      title: 'PLANNING',
      subtitle: 'Zoning & Space Optimization',
      desc: 'We configure optimal zoning layouts to ensure natural flow and logical transitions. Every square foot is detailed on floor plans, drafting initial CAD drawings to align structural properties.',
      deliverables: ['Spatial Layout CAD Drawings', 'Furniture Layout Schemes', 'Circulation & Flow Diagrams'],
    },
    {
      num: '04',
      title: 'DESIGN',
      subtitle: 'Photorealistic 3D Visuals & Details',
      desc: 'Our visualization team creates high-fidelity 3D renders of your rooms. You see the exact marbles, custom cabinetry, lighting designs, and textiles in place, allowing you to walk through the design virtually.',
      deliverables: ['Photorealistic 3D Renders', 'Lighting & Reflected Ceiling Plans', 'Bespoke Joinery Details'],
    },
    {
      num: '05',
      title: 'PROCUREMENT',
      subtitle: 'Sourcing & Bespoke Commissioning',
      desc: 'We leverage our global network of elite suppliers to source premium marbles, exotic timbers, and designer fittings. We manage custom commissions with master craftsmen for unique furniture pieces.',
      deliverables: ['Itemized Fittings & Fixtures Schedule', 'Material Procurement Logs', 'Artisanal Workshop Commissions'],
    },
    {
      num: '06',
      title: 'EXECUTION',
      subtitle: 'Site Supervision & Construction Management',
      desc: 'Our architects supervise the site execution, working closely with elite builders. We ensure that lighting tracks, stone matching, and custom wood details are constructed exactly to our precise specifications.',
      deliverables: ['Weekly Site Audits & Reports', 'Contractor Coordination', 'Snagging List Management'],
    },
    {
      num: '07',
      title: 'HANDOVER',
      subtitle: 'Styling & Reveal',
      desc: 'The final phase is the complete curation of the space. We style all furniture, position custom art pieces, align designer lighting, and hand over a fully realized, breathtaking architectural masterpiece.',
      deliverables: ['Walkthrough & Inspection', 'Maintenance & Material Manual', 'Professional Editorial Photography'],
    },
  ];

  return (
    <section id="methodology" className="relative z-10 w-full py-24 md:py-32 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-semibold text-gold-400 mb-4 block">
            HOW WE CREATE
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-carbon-100 mb-6">
            Methodical Approach
          </h2>
          <p className="text-carbon-400 font-light text-sm md:text-base leading-relaxed">
            Our systematic framework transforms conceptual design ideas into fully executed physical spaces, ensuring timelines, budget alignment, and quality.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Side: Steps Selector Line */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible pb-6 lg:pb-0 gap-4 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gold-400/20">
            {steps.map((step, idx) => (
              <button
                key={step.title}
                onClick={() => setActiveStep(idx)}
                className={`flex-shrink-0 lg:w-full flex items-center gap-5 p-4 rounded-xl border transition-all duration-300 text-left ${
                  activeStep === idx
                    ? 'bg-gold-400/5 border-gold-400/30 text-gold-400 shadow-3d-gold'
                    : 'bg-transparent border-carbon-900/40 text-carbon-450 hover:border-carbon-850 hover:text-carbon-200'
                }`}
              >
                {/* Step Number Badge */}
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-serif text-lg font-bold border transition-colors duration-300 ${
                  activeStep === idx 
                    ? 'border-gold-400 bg-gold-400 text-gold-950' 
                    : 'border-carbon-850 bg-carbon-950 text-carbon-400'
                }`}>
                  {step.num}
                </span>

                <div className="hidden sm:block">
                  <h3 className="text-xs uppercase tracking-widest font-semibold">
                    {step.title}
                  </h3>
                  <span className="text-[9px] text-carbon-400 font-light block tracking-wider mt-0.5 truncate max-w-[180px]">
                    {step.subtitle}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Right Side: Active Step Details Box */}
          <div className="lg:col-span-8">
            <div className="glass-panel-heavy p-8 md:p-12 rounded-3xl border border-gold-400/10 min-h-[420px] relative overflow-hidden flex flex-col justify-between shadow-3d-carbon">
              
              {/* Massive 3D-offset outline watermarked step number */}
              <div 
                className="absolute right-6 top-6 text-9xl md:text-[14rem] font-serif font-black select-none pointer-events-none opacity-5 tracking-tight text-gold-400"
                style={{ WebkitTextStroke: '2px #d4af37' }}
              >
                {steps[activeStep].num}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-8"
                >
                  
                  {/* Step Title Header */}
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gold-400 block mb-2">
                      PHASE {steps[activeStep].num}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-wider text-carbon-100">
                      {steps[activeStep].title}
                    </h3>
                    <p className="text-xs text-carbon-400 font-medium tracking-wide uppercase mt-1">
                      {steps[activeStep].subtitle}
                    </p>
                  </div>

                  {/* Step Detailed Description */}
                  <p className="text-carbon-300 font-light text-sm md:text-base tracking-wide leading-relaxed max-w-2xl">
                    {steps[activeStep].desc}
                  </p>

                  {/* Bulleted Deliverables */}
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-semibold text-carbon-200 mb-4 flex items-center gap-2">
                      <Compass className="w-3.5 h-3.5 text-gold-400" />
                      <span>Key Deliverables</span>
                    </h4>
                    
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {steps[activeStep].deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-xs text-carbon-350 font-light tracking-wide">
                          <CheckCircle2 className="w-4 h-4 text-gold-400/70 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </motion.div>
              </AnimatePresence>

              {/* Decorative Border Details */}
              <div className="absolute top-0 left-0 w-24 h-[1px] bg-gradient-to-r from-gold-400/30 to-transparent" />
              <div className="absolute top-0 left-0 w-[1px] h-24 bg-gradient-to-b from-gold-400/30 to-transparent" />

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
