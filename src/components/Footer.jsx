import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalData } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 bg-[#F5F5F3] text-[#111111] border-t border-[#E2E2DF] text-xs font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left */}
        <div className="font-bold tracking-wider uppercase text-[#111111]">
          {personalData.name}
        </div>

        {/* Center */}
        <div className="text-[#666666]">
          © {personalData.year} · ALL RIGHTS RESERVED
        </div>

        {/* Right Links & Back to Top */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 text-[#555555]">
            <a
              href={personalData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#7C3CFF] transition-colors"
            >
              LinkedIn
            </a>
            <span>·</span>
            <a
              href={personalData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#7C3CFF] transition-colors"
            >
              GitHub
            </a>
            <span>·</span>
            <a
              href={`mailto:${personalData.socials.email}`}
              className="hover:text-[#7C3CFF] transition-colors"
            >
              Email
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="p-2 bg-white border border-[#D8D8D5] rounded-full hover:border-[#111111] hover:text-[#7C3CFF] transition-all"
            aria-label="Back to Top"
            title="Back to Top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
