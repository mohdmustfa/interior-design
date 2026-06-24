import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Map from './Map';
import { MapPin, Phone, Mail, Rotate3d, Compass, ZoomIn, ZoomOut } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Residential',
    message: '',
  });

  // Map 3D perspective states
  const [mapTilt, setMapTilt] = useState(45);
  const [mapRotate, setMapRotate] = useState(-25);
  const [mapZoom, setMapZoom] = useState(1.0);

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API submission
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', projectType: 'Residential', message: '' });
      setFormSubmitted(false);
      alert('Consultation request received. Our studio will reach out to you within 24 hours.');
    }, 1500);
  };

  return (
    <section id="contact" className="relative z-10 w-full py-24 md:py-32 bg-[#0c0c0c] border-t border-carbon-900/50">
      
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-gold-400/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Start Your Journey Form */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-semibold text-gold-400 mb-4 block">
                BEGIN YOUR INQUIRY
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-carbon-100 mb-8">
                Start Your Journey
              </h2>
              <p className="text-carbon-400 mb-7">
                Leave us a message and we'll get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-carbon-400 font-semibold">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your Name"
                      className="w-full bg-[#121212] border border-carbon-850 focus:border-gold-400 text-carbon-100 rounded-xl px-4 py-3.5 text-sm transition-colors duration-300 outline-none"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-carbon-400 font-semibold">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Email Address"
                      className="w-full bg-[#121212] border border-carbon-850 focus:border-gold-400 text-carbon-100 rounded-xl px-4 py-3.5 text-sm transition-colors duration-300 outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-carbon-400 font-semibold">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Phone Number"
                      className="w-full bg-[#121212] border border-carbon-850 focus:border-gold-400 text-carbon-100 rounded-xl px-4 py-3.5 text-sm transition-colors duration-300 outline-none"
                    />
                  </div>

                  {/* Project Type Select */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="projectType" className="text-[10px] uppercase tracking-widest text-carbon-400 font-semibold">Project Type</label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      className="w-full bg-[#121212] border border-carbon-850 focus:border-gold-400 text-carbon-350 rounded-xl px-4 py-3.5 text-sm transition-colors duration-300 outline-none"
                    >
                      <option value="Residential">Residential Space</option>
                      <option value="Commercial">Commercial Office</option>
                      <option value="Kitchen">Kitchen & Bath</option>
                      <option value="Bespoke">Bespoke Furniture</option>
                    </select>
                  </div>
                </div>

                {/* Message Input */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-carbon-400 font-semibold">Tell us about your space</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe your design goals, timeline, and spatial requirements..."
                    className="w-full bg-[#121212] border border-carbon-850 focus:border-gold-400 text-carbon-100 rounded-xl px-4 py-3.5 text-sm transition-colors duration-300 outline-none resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={formSubmitted}
                  className="w-full relative group overflow-hidden px-8 py-4 rounded-xl bg-gold-400 text-gold-950 font-bold text-xs uppercase tracking-widest hover:bg-gold-300 transition-all duration-300 shadow-md hover:shadow-gold-400/20 disabled:bg-carbon-800 disabled:text-carbon-500"
                >
                  {formSubmitted ? 'Sending Request...' : 'Request A Consultation'}
                </button>

              </form>
            </motion.div>
          </div>

          {/* Right Column: Contact info & Interactive 3D Map */}
          <div className="lg:col-span-6 space-y-12 text-left w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-8"
            >
              
              {/* Studio Info Panel */}
              <div>
                <h3 className="font-serif text-xl font-semibold tracking-wider text-gold-400 mb-6 uppercase">Our Studio</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Address */}
                  <div className="flex gap-4">
                    <MapPin className="w-5 h-5 text-gold-400 flex-shrink-0" />
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-carbon-400 font-bold block mb-1">HQ Address</span>
                      <span className="text-xs text-carbon-300 font-light tracking-wide leading-relaxed">
                        5th Floor, Anzar Villa, Hill Rd, opp. Andrew's Church, Bandra West, Mumbai, Maharashtra 400050
                      </span>
                    </div>
                  </div>

                  {/* Contact Methods */}
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <Phone className="w-4.5 h-4.5 text-gold-400 flex-shrink-0" />
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-carbon-400 font-bold block mb-0.5">Telephone</span>
                        <span className="text-xs text-carbon-300 font-light tracking-wide">+1 (212) 555-8900</span>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Mail className="w-4.5 h-4.5 text-gold-400 flex-shrink-0" />
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-carbon-400 font-bold block mb-0.5">General Inquiries</span>
                        <span className="text-xs text-carbon-300 font-light tracking-wide">atelier@aureliandesign.com</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* 3D Styled Map Showcase */}
              <div className="relative">
                

                <Map />
              </div>

            </motion.div>
          </div>

        </div>
      </div>
      
    </section>
  );
}
