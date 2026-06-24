import React, { useState, useRef, useEffect } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({ beforeImage, afterImage, beforeLabel = 'BEFORE RENOVATION', afterLabel = 'AFTER DESIGN' }) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const clientX = e.clientX;
    handleMove(clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    handleMove(e.clientX);
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    
    // Attach mouseup and touchend to window to handle release outside container
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      className="relative w-full h-[350px] md:h-[480px] rounded-3xl overflow-hidden shadow-3d-carbon border border-gold-400/10 cursor-ew-resize select-none bg-carbon-950"
    >
      {/* 1. After Image (Background layer) */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src={afterImage} 
          alt="After Renovation" 
          className="w-full h-full object-cover pointer-events-none"
        />
        {/* After Label Badge */}
        <div className="absolute top-4 right-4 z-10 glass-panel py-1.5 px-3 rounded-full text-[9px] font-bold tracking-widest text-gold-400">
          {afterLabel}
        </div>
      </div>

      {/* 2. Before Image (Foreground overlay layer) */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`
        }}
      >
        <img 
          src={beforeImage} 
          alt="Before Renovation" 
          // Apply a gritty, dusty, desaturated filter to make it look unrenovated
          className="w-full h-full object-cover filter grayscale contrast-125 brightness-75 sepia-[0.15] blur-[1px] pointer-events-none"
        />
        {/* Before Label Badge */}
        <div className="absolute top-4 left-4 z-10 glass-panel py-1.5 px-3 rounded-full text-[9px] font-bold tracking-widest text-carbon-300">
          {beforeLabel}
        </div>
      </div>

      {/* 3. Slider Control bar / line */}
      <div 
        className="absolute inset-y-0 z-20 w-[2px] bg-gradient-to-b from-gold-300 via-gold-400 to-gold-600 shadow-3d-gold pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Center Grab Handle Circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gold-400 text-gold-950 border border-gold-200 flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform duration-200 z-30">
          <MoveHorizontal className="w-4 h-4 animate-pulse-slow" />
        </div>
      </div>

      {/* Grid lines layout decoration overlay */}
      <div className="absolute inset-0 pointer-events-none border border-gold-400/5 rounded-3xl" />
      
    </div>
  );
}
