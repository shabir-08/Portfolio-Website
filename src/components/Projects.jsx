import React from 'react';
import { featuredProjects } from '../data/portfolioData';
import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-28 border-b border-[#E2E2DF] bg-[#F5F5F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="border-b border-[#111111] pb-6 mb-8">
          <div className="flex items-center gap-3 text-xs font-mono text-[#7C3CFF] font-bold uppercase tracking-widest mb-2">
            <span>03</span>
            <span className="w-8 h-[1px] bg-[#7C3CFF]"></span>
            <span>FEATURED WORK</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tighter text-[#111111] leading-none">
              SELECTED PROJECTS
            </h2>
            <p className="text-xs sm:text-sm text-[#4A4A4A] max-w-md font-sans leading-relaxed">
              A collection of applications and systems I've built while exploring AI/ML, backend development and web technologies.
            </p>
          </div>
        </div>

        {/* Project Blocks List */}
        <div className="divide-y divide-[#E2E2DF]">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
