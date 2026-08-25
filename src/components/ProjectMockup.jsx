import React from 'react';
import { Cpu, Terminal, CloudSun, ShoppingBag, ExternalLink, ArrowUpRight } from 'lucide-react';

export default function ProjectMockup({ type, title, category }) {
  if (type === 'ai-analyzer') {
    return (
      <div className="w-full aspect-[16/10] bg-[#111111] text-[#F5F5F3] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden font-mono border border-[#7C3CFF]/40 shadow-xl group">
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>
        
        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between text-xs text-[#888888] border-b border-[#222222] pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#7C3CFF]"></span>
            <span>MODEL: RESNET50_CLASSIFIER</span>
          </div>
          <span className="font-sans text-[10px] uppercase tracking-wider text-[#7C3CFF] border border-[#7C3CFF]/30 px-2 py-0.5 rounded">Primary Project</span>
        </div>

        {/* Center graphics */}
        <div className="relative z-10 my-4 grid grid-cols-2 gap-4 items-center">
          <div className="border border-[#222222] p-4 bg-[#181818]/80 backdrop-blur">
            <div className="text-[10px] text-[#7C3CFF] mb-1">// INFERENCE RESULT</div>
            <div className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-white mb-1">Class: Canis (Dog)</div>
            <div className="text-xs text-[#AAAAAA] flex justify-between">
              <span>Confidence:</span>
              <span className="text-emerald-400 font-bold">98.64%</span>
            </div>
            <div className="w-full bg-[#222222] h-1.5 mt-2 rounded-full overflow-hidden">
              <div className="bg-[#7C3CFF] h-full w-[98%]"></div>
            </div>
          </div>

          <div className="border border-[#222222] p-4 bg-[#181818]/80 backdrop-blur hidden sm:block">
            <div className="text-[10px] text-[#7C3CFF] mb-1">// MATRIX PIPELINE</div>
            <div className="text-xs text-[#888888] space-y-1 font-mono">
              <div>[RAW] 1024x1024x3 JPG</div>
              <div>[PRE] Normalization [-1, 1]</div>
              <div>[CONV] 64 filters 3x3</div>
              <div className="text-emerald-400">[OUT] Sigmoid (0.986)</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative z-10 flex items-center justify-between text-xs border-t border-[#222222] pt-3 text-[#777777]">
          <div className="flex items-center gap-3">
            <Cpu className="w-4 h-4 text-[#7C3CFF]" />
            <span className="font-sans text-white text-xs font-medium">TensorFlow / Keras + OpenCV</span>
          </div>
          <span className="text-[11px] font-sans">98.6% Accuracy</span>
        </div>
      </div>
    );
  }

  if (type === 'restro') {
    return (
      <div className="w-full aspect-[16/10] bg-[#F5F5F3] text-[#111111] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden border border-[#D8D8D5] shadow-lg group">
        {/* Top editorial header */}
        <div className="flex items-center justify-between border-b border-[#111111] pb-3">
          <span className="font-serif italic text-lg font-bold">RESTRO</span>
          <span className="text-xs uppercase tracking-widest text-[#4A4A4A]">Culinary Experience · 2026</span>
        </div>

        {/* Center UI layout */}
        <div className="my-auto py-2">
          <div className="text-3xl sm:text-4xl font-display font-extrabold leading-none tracking-tight text-[#111111] mb-2">
            FINE DINING,<br />REDEFINED.
          </div>
          <div className="text-xs text-[#4A4A4A] max-w-sm">
            Clean typography and minimal aesthetic crafted for modern gastronomic branding.
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between border-t border-[#E2E2DF] pt-3 text-xs text-[#666666]">
          <span className="font-mono">RESPONSIVE UI / LANDING</span>
          <span className="font-semibold text-[#111111] flex items-center gap-1 group-hover:text-[#7C3CFF] transition-colors">
            PREVIEW DESIGN <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    );
  }

  if (type === 'weather') {
    return (
      <div className="w-full aspect-[16/10] bg-white text-[#111111] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden border border-[#D8D8D5] shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E2DF] pb-3 text-xs">
          <div className="flex items-center gap-2 font-mono text-[#4A4A4A]">
            <CloudSun className="w-4 h-4 text-[#7C3CFF]" />
            <span>MUMBAI, IN</span>
          </div>
          <span className="text-[#888888] font-mono">LIVE API SYNC</span>
        </div>

        {/* Weather temperature visual */}
        <div className="flex items-baseline justify-between my-auto">
          <div>
            <div className="text-5xl sm:text-6xl font-display font-black tracking-tight text-[#111111]">
              28°C
            </div>
            <div className="text-xs font-mono text-[#555555] uppercase mt-1">Partly Cloudy · Humidity 65%</div>
          </div>
          <div className="text-right font-mono text-xs text-[#777777] hidden sm:block">
            <div>HIGH: 31°C</div>
            <div>LOW: 24°C</div>
            <div>WIND: 12 km/h</div>
          </div>
        </div>

        {/* Minimal temperature curve line */}
        <div className="border-t border-[#E2E2DF] pt-3 flex justify-between text-[11px] font-mono text-[#888888]">
          <span>09:00 — 26°</span>
          <span>12:00 — 30°</span>
          <span>15:00 — 29°</span>
          <span>18:00 — 27°</span>
        </div>
      </div>
    );
  }

  if (type === 'shopsphere') {
    return (
      <div className="w-full aspect-[16/10] bg-[#161618] text-[#E5E5E5] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden font-mono border border-[#333336] shadow-xl">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-[#2A2A2D] pb-3 text-xs text-[#888888]">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#7C3CFF]" />
            <span>REST API ENDPOINT: /api/v1/products</span>
          </div>
          <span className="text-emerald-400 font-semibold">200 OK</span>
        </div>

        {/* Code payload */}
        <div className="my-auto text-xs space-y-1 text-[#CCCCCC] bg-[#0E0E10] p-4 border border-[#222225]">
          <div className="text-[#7C3CFF]">// JSON API Response</div>
          <div>{"{"}</div>
          <div className="pl-4 text-[#9CDCF0]">"status": <span className="text-[#CE9178]">"success"</span>,</div>
          <div className="pl-4 text-[#9CDCF0]">"count": <span className="text-[#B5CEA8]">24</span>,</div>
          <div className="pl-4 text-[#9CDCF0]">"data": <span className="text-[#DCDCAA]">["Product_Catalog"]</span></div>
          <div>{"}"}</div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[#2A2A2D] pt-3 text-xs text-[#777777]">
          <span>Node.js / Express / MongoDB</span>
          <span className="text-[#AAAAAA]">JWT Auth Enabled</span>
        </div>
      </div>
    );
  }

  // Default fallback frame
  return (
    <div className="w-full aspect-[16/10] bg-[#EBEBE8] border border-[#D8D8D5] flex items-center justify-center p-8">
      <div className="text-center">
        <h4 className="font-display text-2xl text-[#111111] uppercase">{title}</h4>
        <p className="text-xs font-mono text-[#555555] mt-1">{category}</p>
      </div>
    </div>
  );
}
