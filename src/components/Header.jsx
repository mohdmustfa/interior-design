import React, { useState, useEffect } from 'react';
import { Menu, X, Compass, PhoneCall } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Our Team', href: '#about' },
    { name: 'Our Expertise', href: '#expertise' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Methodology', href: '#methodology' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled 
          ? 'py-4 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-gold-400/15 shadow-3d-carbon' 
          : 'py-6 bg-[#0a0a0a]/90 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* SBID Brand Logo */}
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
            <span className={`text-[8px] tracking-[0.2em] uppercase font-light mt-0.5 ${isScrolled ? 'text-carbon-450' : 'text-carbon-450'}`}>
              Studio Atelier
            </span>
          </div>
        </a>

        {/* Desktop Navigation links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-[10px] sm:text-xs uppercase tracking-[0.25em] font-semibold transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-gold-400 after:transition-all after:duration-300 hover:after:w-full ${
                isScrolled ? 'text-carbon-300 hover:text-gold-400' : 'text-white-700 hover:text-gold-550'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a 
            href="#contact" 
            className="relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-400 text-gold-950 font-semibold text-xs uppercase tracking-widest hover:bg-gold-300 transition-all duration-300 shadow-md hover:shadow-gold-400/20 shadow-3d-gold group"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Book Consultation</span>
          </a>
        </div>

        {/* Mobile menu trigger button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-carbon-100 hover:text-gold-400 transition-colors duration-200"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* Mobile Navigation Drawer */}
      <div 
        className={`fixed inset-y-0 right-0 z-40 w-full max-w-xs bg-[#0f0f0f]/98 backdrop-blur-xl border-l border-gold-400/20 shadow-2xl p-8 flex flex-col justify-between transition-transform duration-500 ease-in-out transform ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-12">
          <div className="flex items-center justify-between pb-6 border-b border-carbon-800">
             
            <span className="font-serif text-xl tracking-[0.2em] text-gold-400">SBID</span>
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="p-1 text-carbon-400 hover:text-gold-400"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <nav className="flex flex-col gap-6">
            {navLinks.map((link, idx) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-carbon-200 hover:text-gold-400 font-medium transition-colors duration-300 flex items-center gap-3"
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <Compass className="w-4 h-4 text-gold-400/50" />
                <span>{link.name}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-6">
          <a 
            href="#contact" 
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center px-6 py-3.5 rounded-full bg-gold-400 text-gold-950 font-bold text-xs uppercase tracking-widest hover:bg-gold-300 transition-colors"
          >
            Request Consultation
          </a>
          <span className="text-[10px] text-center text-carbon-500 uppercase tracking-widest">
            SBID © 2026
          </span>
        </div>
      </div>

      {/* Backdrop overlay for mobile menu drawer */}
      {mobileMenuOpen && (
        <div 
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden"
        />
      )}
    </header>
  );
}
