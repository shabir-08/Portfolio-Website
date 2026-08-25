import React from 'react';
import { skillsCategories } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28 border-b border-[#E2E2DF] bg-editorial-dots">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#111111] pb-6 mb-12">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono text-[#7C3CFF] font-bold uppercase tracking-widest mb-2">
              <span>02</span>
              <span className="w-8 h-[1px] bg-[#7C3CFF]"></span>
              <span>CAPABILITIES</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tighter text-[#111111] leading-none">
              TECHNICAL TOOLKIT
            </h2>
          </div>
          <div className="text-xs font-mono text-[#555555] uppercase mt-4 sm:mt-0">
            SYSTEMS · FRAMEWORKS · LANGUAGES
          </div>
        </div>

        {/* Typographic Numbered Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsCategories.map((category) => (
            <div
              key={category.id}
              className="bg-white border border-[#D8D8D5] p-6 sm:p-8 flex flex-col justify-between hover:border-[#7C3CFF] transition-colors duration-300 group"
            >
              {/* Category Header */}
              <div className="border-b border-[#E2E2DF] pb-4 mb-6 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#7C3CFF] group-hover:text-[#111111] transition-colors">
                  {category.id}
                </span>
                <h3 className="font-mono text-sm font-bold tracking-wider uppercase text-[#111111]">
                  {category.title}
                </h3>
              </div>

              {/* Skill List */}
              <ul className="space-y-3 font-sans">
                {category.skills.map((skill, idx) => (
                  <li key={idx} className="flex items-center justify-between text-sm text-[#333333] border-b border-[#F0F0EE] pb-2 last:border-0">
                    <span className="font-medium text-[#111111] group-hover:translate-x-1 transition-transform duration-200">
                      {skill}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E2E2DF] group-hover:bg-[#7C3CFF] transition-colors"></span>
                  </li>
                ))}
              </ul>

              {/* Bottom accent line */}
              <div className="w-0 h-[2px] bg-[#7C3CFF] group-hover:w-full transition-all duration-300 mt-6"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
