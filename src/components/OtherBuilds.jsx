import React from 'react';
import { ArrowUpRight, Code } from 'lucide-react';
import { minorProjects } from '../data/portfolioData';

export default function OtherBuilds() {
  return (
    <section className="py-14 border-b border-[#E2E2DF] bg-editorial-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E2DF] pb-4 mb-6">
          <div className="flex items-center gap-3">
            <Code className="w-4 h-4 text-[#7C3CFF]" />
            <h3 className="text-xs font-mono font-bold tracking-widest text-[#111111] uppercase">
              OTHER BUILDS & EXPERIMENTS
            </h3>
          </div>
          <span className="text-[11px] font-mono text-[#666666]">FOUNDATIONAL UTILITIES</span>
        </div>

        {/* Minimalist Grid List */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {minorProjects.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="bg-white border border-[#D8D8D5] p-4 flex items-center justify-between hover:border-[#7C3CFF] transition-all group"
            >
              <div>
                <div className="font-sans font-bold text-sm text-[#111111] group-hover:text-[#7C3CFF] transition-colors">
                  {item.title}
                </div>
                <div className="text-xs font-mono text-[#666666]">
                  {item.tech}
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#888888] group-hover:text-[#7C3CFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
