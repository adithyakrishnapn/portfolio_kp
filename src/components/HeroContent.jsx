import React from 'react';
import { ArrowUpRight, Mail, FileText, Sparkles } from 'lucide-react';

export default function HeroContent({ onResumeClick, onContactClick, onHoverChange }) {
  return (
    <div className="fixed bottom-8 left-6 sm:bottom-12 sm:left-12 lg:bottom-16 lg:left-16 z-20 pointer-events-none select-none">
      <div className="flex flex-col items-start max-w-[380px]">
        
        {/* Intro Tag */}
        <p className="text-white/80 text-sm sm:text-base font-medium tracking-[0.22em] uppercase mb-1">
          Hi, I'm
        </p>

        {/* Elegant Cursive Name */}
        <h1 className="font-script text-6xl sm:text-7xl lg:text-8xl text-white font-bold tracking-wide -mt-2 mb-2 cursive-shadow drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
          Krishnaprabha
        </h1>

        {/* Professional Title */}
        <div className="flex items-center gap-2 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <h2 className="text-white/95 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase font-display">
            Graphic Designer <span className="text-white/40 font-normal">|</span> Motion Graphics Artist <span className="text-white/40 font-normal">|</span> 3D Artist
          </h2>
        </div>

        {/* Compact 3-line Bio (strictly max-width ~340px) */}
        <p className="text-white/85 text-xs sm:text-sm leading-relaxed max-w-[340px] font-normal mb-7 tracking-wide">
          I'm a multidisciplinary visual creative passionate about graphic design, brand identities, motion graphics and 3D art. I transform ideas into engaging visual experiences through design and storytelling.
        </p>

        {/* Action Buttons */}
        <div className="pointer-events-auto flex items-center gap-3 sm:gap-4">
          {/* Resume Button: Solid white with arrow icon */}
          <button
          onClick={() => window.open('/Krishnaprabha-Resume.pdf', '_blank')}
            onMouseEnter={() => onHoverChange && onHoverChange(true)}
            onMouseLeave={() => onHoverChange && onHoverChange(false)}
            className="btn-magnetic group relative flex items-center gap-2 px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-white text-neutral-900 font-semibold text-xs sm:text-sm tracking-wide shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:bg-neutral-100 transition-all duration-200"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          {/* Let's Talk Button: Frosted glass / white border */}
          <button
            onClick={onContactClick}
            onMouseEnter={() => onHoverChange && onHoverChange(true)}
            onMouseLeave={() => onHoverChange && onHoverChange(false)}
            className="btn-magnetic group relative flex items-center gap-2 px-6 py-2.5 sm:px-7 sm:py-3 rounded-full frosted-glass border border-white/40 text-white font-medium text-xs sm:text-sm tracking-wide hover:border-white/80 transition-all duration-200"
            style={{
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
            }}
          >
            <span>Let's Talk</span>
            <Sparkles className="w-3.5 h-3.5 text-white/80 transition-transform duration-200 group-hover:rotate-12" />
          </button>
        </div>

      </div>
    </div>
  );
}
