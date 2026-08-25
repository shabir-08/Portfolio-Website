import React from 'react';
import { personalData } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 border-b border-[#E2E2DF] bg-[#F5F5F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Tag */}
        <div className="flex items-center gap-3 text-xs font-mono text-[#7C3CFF] font-bold uppercase tracking-widest mb-6">
          <span>01</span>
          <span className="w-8 h-[1px] bg-[#7C3CFF]"></span>
          <span>ABOUT & PHILOSOPHY</span>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Large Display Headline (Reference 2 style) */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tighter text-[#111111] leading-[0.9]">
              LET'S<br />
              cREATE<br />
              AN IMPACT.
            </h2>
          </div>

          {/* Right Column: Editorial Copy */}
          <div className="lg:col-span-6 space-y-6 pt-2">
            <p className="text-base sm:text-lg text-[#111111] leading-relaxed font-normal">
              {personalData.aboutBio}
            </p>

            <div className="p-6 bg-white border border-[#D8D8D5] border-l-4 border-l-[#7C3CFF] space-y-2">
              <div className="text-[11px] font-mono font-bold text-[#7C3CFF] uppercase tracking-wider">
                // CURRENT FOCUS & EXPLORATION
              </div>
              <p className="text-xs sm:text-sm text-[#4A4A4A] leading-relaxed">
                {personalData.aboutTechFocus}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
