import React, { useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Phone, Copy, Check } from 'lucide-react';
import { personalData } from '../data/portfolioData';

export default function Contact({ onOpenContact }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalData.socials.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-20 lg:py-32 border-b border-[#E2E2DF] bg-[#F5F5F3] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 text-xs font-mono text-[#7C3CFF] font-bold uppercase tracking-widest mb-6">
          <span>04</span>
          <span className="w-8 h-[1px] bg-[#7C3CFF]"></span>
          <span>GET IN TOUCH</span>
        </div>

        {/* Huge Editorial Heading (Reference 2 style) */}
        <div className="border-b border-[#111111] pb-8 mb-12">
          <h2 className="font-display text-5xl sm:text-7xl lg:text-[6.5rem] uppercase tracking-tighter text-[#111111] leading-[0.88] mb-6">
            LET'S WORK<br />
            TOGETHER.
          </h2>

          <p className="text-base sm:text-xl text-[#4A4A4A] max-w-xl font-sans leading-relaxed">
            Have an idea, project, or opportunity? Let's connect.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <button
              onClick={onOpenContact}
              className="btn-pill-primary px-8 py-4 text-xs font-semibold rounded-full flex items-center gap-2 uppercase tracking-wider text-sm"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={personalData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="btn-pill-secondary px-8 py-4 text-xs font-semibold rounded-full flex items-center gap-2 uppercase tracking-wider text-sm"
            >
              <Github className="w-4 h-4" />
              <span>View GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Social Links & Contact Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Email Block */}
          <div className="bg-white border border-[#D8D8D5] p-6 space-y-2 hover:border-[#7C3CFF] transition-colors">
            <div className="flex items-center justify-between text-xs font-mono text-[#7C3CFF] font-bold uppercase">
              <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> EMAIL</span>
              <button onClick={copyEmail} className="hover:text-[#111111] transition-colors" title="Copy Email">
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
            <a
              href={`mailto:${personalData.socials.email}`}
              className="block font-sans text-sm font-semibold text-[#111111] hover:text-[#7C3CFF] transition-colors truncate"
            >
              {personalData.socials.email}
            </a>
            <span className="text-[10px] font-mono text-[#777777] block">[PLACEHOLDER — EMAIL ADDRESS]</span>
          </div>

          {/* LinkedIn Block */}
          <div className="bg-white border border-[#D8D8D5] p-6 space-y-2 hover:border-[#7C3CFF] transition-colors">
            <div className="flex items-center justify-between text-xs font-mono text-[#7C3CFF] font-bold uppercase">
              <span className="flex items-center gap-1.5"><Linkedin className="w-3.5 h-3.5" /> LINKEDIN</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#888888]" />
            </div>
            <a
              href={personalData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="block font-sans text-sm font-semibold text-[#111111] hover:text-[#7C3CFF] transition-colors truncate"
            >
              linkedin.com/in/shabirshaikh
            </a>
            <span className="text-[10px] font-mono text-[#777777] block">[PLACEHOLDER — LINKEDIN URL]</span>
          </div>

          {/* GitHub Block */}
          <div className="bg-white border border-[#D8D8D5] p-6 space-y-2 hover:border-[#7C3CFF] transition-colors">
            <div className="flex items-center justify-between text-xs font-mono text-[#7C3CFF] font-bold uppercase">
              <span className="flex items-center gap-1.5"><Github className="w-3.5 h-3.5" /> GITHUB</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#888888]" />
            </div>
            <a
              href={personalData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="block font-sans text-sm font-semibold text-[#111111] hover:text-[#7C3CFF] transition-colors truncate"
            >
              github.com/shabirshaikh
            </a>
            <span className="text-[10px] font-mono text-[#777777] block">[PLACEHOLDER — GITHUB URL]</span>
          </div>

          {/* Phone Block */}
          <div className="bg-white border border-[#D8D8D5] p-6 space-y-2 hover:border-[#7C3CFF] transition-colors">
            <div className="flex items-center justify-between text-xs font-mono text-[#7C3CFF] font-bold uppercase">
              <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> PHONE</span>
            </div>
            <div className="font-sans text-sm font-semibold text-[#111111]">
              {personalData.socials.phone}
            </div>
            <span className="text-[10px] font-mono text-[#777777] block">[PLACEHOLDER — PHONE NUMBER]</span>
          </div>
        </div>

      </div>
    </section>
  );
}
