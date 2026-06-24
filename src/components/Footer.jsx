import { Compass, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 w-full bg-[#070707] border-t border-carbon-950 pt-20 pb-12 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-carbon-900/40">
          
          {/* Logo & Brand Column */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <a href="#" className="flex items-center gap-3 group">
              <svg className="w-9 h-9 text-gold-400 group-hover:text-gold-300 transition-colors duration-300" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                <circle cx="50" cy="50" r="45" strokeWidth="1.5" strokeDasharray="3 3" />
                <polygon points="50,15 85,50 50,85 15,50" strokeWidth="1" />
                <circle cx="50" cy="50" r="30" strokeWidth="1.5" />
                <text x="50" y="56" textAnchor="middle" fill="currentColor" className="font-serif text-[18px] font-bold tracking-[0.1em]">
                  SBID
                </text>
              </svg>
              <div className="flex flex-col text-left">
                <span className="font-serif text-lg tracking-[0.25em] font-semibold text-gold-400 leading-none">
                  SBID
                </span>
                <span className="text-[8px] tracking-[0.2em] uppercase font-light text-carbon-450 mt-0.5">
                  Studio Atelier
                </span>
              </div>
            </a>
            
            <p className="text-xs text-carbon-450 font-light tracking-wide leading-relaxed max-w-sm">
              We design luxury residential and commercial environments that integrate structural honesty, materiality, and client narratives to deliver experiences of distinction.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-[#111] hover:bg-gold-400 hover:text-gold-950 flex items-center justify-center text-carbon-450 hover:border-gold-400 border border-carbon-850 transition-all duration-300"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-[#111] hover:bg-gold-400 hover:text-gold-950 flex items-center justify-center text-carbon-450 hover:border-gold-400 border border-carbon-850 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0zM7.12 20.45H3.56V9h3.56v11.45zM5.34 7.43c-1.14 0-2.06-.92-2.06-2.06 0-1.14.92-2.06 2.06-2.06 1.14 0 2.06.92 2.06 2.06 0 1.14-.92 2.06-2.06 2.06zM20.45 20.45h-3.56v-5.6c0-1.34-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95v5.7h-3.56V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29z" />
                </svg>
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-[#111] hover:bg-gold-400 hover:text-gold-950 flex items-center justify-center text-carbon-450 hover:border-gold-400 border border-carbon-850 transition-all duration-300"
                aria-label="Pinterest"
              >
                <Compass className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Column 1: Services */}
          <div className="lg:col-span-3 text-left space-y-5">
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-carbon-100 pb-2 border-b border-carbon-900/30">Services</h4>
            <nav className="flex flex-col gap-3">
              <a href="#expertise" className="text-xs text-carbon-450 hover:text-gold-300 transition-colors duration-300 font-light">Residential Interiors</a>
              <a href="#expertise" className="text-xs text-carbon-450 hover:text-gold-300 transition-colors duration-300 font-light">Commercial Design</a>
              <a href="#expertise" className="text-xs text-carbon-450 hover:text-gold-300 transition-colors duration-300 font-light">Kitchen & Baths</a>
              <a href="#expertise" className="text-xs text-carbon-450 hover:text-gold-300 transition-colors duration-300 font-light">3D Virtual walkthroughs</a>
            </nav>
          </div>

          {/* Links Column 2: Studio */}
          <div className="lg:col-span-2 text-left space-y-5">
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-carbon-100 pb-2 border-b border-carbon-900/30">Studio</h4>
            <nav className="flex flex-col gap-3">
              <a href="#about" className="text-xs text-carbon-450 hover:text-gold-300 transition-colors duration-300 font-light">Our Story</a>
              <a href="#portfolio" className="text-xs text-carbon-450 hover:text-gold-300 transition-colors duration-300 font-light">Curated Spaces</a>
              <a href="#methodology" className="text-xs text-carbon-450 hover:text-gold-300 transition-colors duration-300 font-light">Our Approach</a>
              <a href="#contact" className="text-xs text-carbon-450 hover:text-gold-300 transition-colors duration-300 font-light">Contact atelier</a>
            </nav>
          </div>

          {/* Links Column 3: Legal */}
          <div className="lg:col-span-2 text-left space-y-5">
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-carbon-100 pb-2 border-b border-carbon-900/30">Legal</h4>
            <nav className="flex flex-col gap-3">
              <a href="#" className="text-xs text-carbon-450 hover:text-gold-300 transition-colors duration-300 font-light">Privacy Policy</a>
              <a href="#" className="text-xs text-carbon-450 hover:text-gold-300 transition-colors duration-300 font-light">Terms of Service</a>
              <a href="#" className="text-xs text-carbon-450 hover:text-gold-300 transition-colors duration-300 font-light">Press Inquiries</a>
            </nav>
          </div>

        </div>

        {/* Footer Base Info & Scroll To Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-12 gap-6">
          <span className="text-[10px] text-carbon-500 tracking-wider">
            © 2026 SBID STUDIO ATELIER. ALL RIGHTS RESERVED.
          </span>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel hover:border-gold-400/30 text-carbon-400 hover:text-gold-400 transition-all duration-300 text-[10px] font-semibold uppercase tracking-widest shadow-md"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

      </div>

    </footer>
  );
}
