import React from 'react';
import { ArrowUpRight, Github, FileText } from 'lucide-react';
import { personalData } from '../data/portfolioData';
import PortraitFrame from './PortraitFrame';

export default function Hero({ onOpenResume, customPhotoUrl, onPhotoChange }) {
  return (
    <section id="hero" className="relative pt-28 sm:pt-36 pb-16 lg:pb-24 border-b border-[#E2E2DF] bg-editorial-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Metadata Bar (Matches Reference 1 & 2) */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111111] pb-3 mb-8 text-xs font-mono tracking-wider text-[#111111] uppercase font-bold">
          <div>{personalData.name}</div>
          <div className="hidden sm:block text-[#7C3CFF]">{personalData.presentationLabel}</div>
          <div>{personalData.year}</div>
        </div>

        {/* Main Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Column: Enormous Display Typography & Metadata */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            
            {/* Display Typography Header */}
            <div>
              <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.5rem] xl:text-[6.2rem] uppercase tracking-tighter text-[#111111] leading-[0.88] select-none">
                {personalData.heroHeadline.map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </h1>
            </div>

            {/* Concise Summary Paragraph */}
            <p className="text-sm sm:text-base text-[#4A4A4A] max-w-xl leading-relaxed font-sans">
              {personalData.tagline}
            </p>

            {/* Buttons Row (Matches Reference 3) */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a
                href="#projects"
                className="btn-pill-primary px-6 sm:px-7 py-3.5 text-xs font-semibold rounded-full flex items-center gap-2 uppercase tracking-wider"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="btn-pill-secondary px-6 sm:px-7 py-3.5 text-xs font-semibold rounded-full flex items-center gap-2 uppercase tracking-wider"
              >
                <span>View Resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noreferrer"
                className="btn-pill-secondary px-5 py-3.5 text-xs font-semibold rounded-full flex items-center gap-2 uppercase tracking-wider"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
                <span className="hidden sm:inline">GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Metadata Grid (Matches Bottom Left of Reference 1) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#E2E2DF] pt-8 mt-6">
              <div>
                <div className="text-[10px] font-mono text-[#7C3CFF] font-bold uppercase tracking-widest mb-1">
                  ROLE
                </div>
                <div className="text-xs font-semibold text-[#111111] font-sans">
                  {personalData.role}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-mono text-[#7C3CFF] font-bold uppercase tracking-widest mb-1">
                  FOCUS
                </div>
                <div className="text-xs font-semibold text-[#111111] font-sans">
                  {personalData.focus}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-mono text-[#7C3CFF] font-bold uppercase tracking-widest mb-1">
                  BASED IN
                </div>
                <div className="text-xs font-semibold text-[#111111] font-sans">
                  {personalData.basedIn}
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Large Editorial Portrait Photo */}
          <div className="lg:col-span-5 lg:pl-4">
            <PortraitFrame customPhotoUrl={customPhotoUrl} onPhotoChange={onPhotoChange} />
          </div>

        </div>
      </div>
    </section>
  );
}
