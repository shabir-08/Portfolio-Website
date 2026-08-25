import React from 'react';
import { ArrowUpRight, Github, ExternalLink, Sparkles } from 'lucide-react';
import ProjectMockup from './ProjectMockup';

export default function ProjectCard({ project, index }) {
  const isRightImage = project.layout === 'right-image';

  return (
    <article className="py-12 lg:py-20 border-b border-[#E2E2DF] last:border-b-0">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Text Content Column */}
        <div
          className={`lg:col-span-6 space-y-6 ${
            isRightImage ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          {/* Metadata Bar */}
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-[#7C3CFF] font-bold">{project.number}</span>
            <span className="text-[#999999]">/</span>
            <span className="text-[#555555] tracking-wider uppercase font-semibold">{project.category}</span>
            {project.isPrimary && (
              <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-mono bg-[#7C3CFF] text-white px-2.5 py-0.5 rounded-full uppercase tracking-wider font-bold">
                <Sparkles className="w-3 h-3" /> Deployed AI Model
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tighter text-[#111111] leading-none">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed font-sans">
            {project.description}
          </p>

          {/* Technologies Tag List */}
          <div className="pt-2">
            <div className="text-[10px] font-mono text-[#7C3CFF] font-bold uppercase tracking-widest mb-2">
              TECHNOLOGY STACK
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono px-3 py-1 bg-white border border-[#D8D8D5] text-[#111111]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-pill-primary px-6 py-3 text-xs font-semibold rounded-full flex items-center gap-2 uppercase tracking-wider"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-pill-secondary px-6 py-3 text-xs font-semibold rounded-full flex items-center gap-2 uppercase tracking-wider"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Visual Showcase Column */}
        <div
          className={`lg:col-span-6 ${
            isRightImage ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div className="relative group">
            <ProjectMockup
              type={project.imageType}
              image={project.image}
              title={project.title}
              category={project.category}
            />
            {/* Subtle background shadow offset line */}
            <div className="absolute -bottom-2 -right-2 inset-0 border border-[#111111]/15 -z-10 pointer-events-none"></div>
          </div>
        </div>

      </div>
    </article>
  );
}
