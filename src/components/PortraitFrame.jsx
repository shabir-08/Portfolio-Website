import React, { useState } from 'react';
import { Camera, Upload, UserCheck } from 'lucide-react';

export default function PortraitFrame({ customPhotoUrl, onPhotoChange }) {
  const [photoUrl, setPhotoUrl] = useState(customPhotoUrl || null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPhotoUrl(url);
      if (onPhotoChange) onPhotoChange(url);
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto lg:max-w-none group">
      {/* Outer Editorial Container with Thin Purple Border (#7C3CFF) */}
      <div className="relative aspect-[3/4] w-full bg-[#E5E5E2] border-2 border-[#7C3CFF] overflow-hidden shadow-2xl transition-all duration-300">
        {photoUrl ? (
          <img
            src={photoUrl}
            alt="Shabir Shaikh Portrait"
            className="w-full h-full object-cover contrast-105 transition-all duration-500"
          />
        ) : (
          /* High-end Editorial Photography SVG Silhouette Placeholder */
          <div className="w-full h-full bg-gradient-to-b from-[#EAEAE7] to-[#D5D5D0] flex flex-col items-center justify-between p-8 relative">
            {/* Top metadata tag */}
            <div className="w-full flex justify-between items-center text-[11px] font-mono text-[#555555] z-10 border-b border-[#CCCCCC] pb-3">
              <span>PORTRAIT / 2026</span>
              <span className="text-[#7C3CFF] font-semibold">SHABIR SHAIKH</span>
            </div>

            {/* Stylized Minimalist Editorial Silhouette */}
            <div className="my-auto relative flex flex-col items-center justify-center">
              <svg className="w-48 h-64 text-[#222222]/80" viewBox="0 0 200 260" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Minimal editorial head and shoulders shape */}
                <circle cx="100" cy="70" r="42" fill="#111111" />
                <path d="M20 250C20 180 50 145 100 145C150 145 180 180 180 250H20Z" fill="#111111" />
                {/* Subtle glasses accent */}
                <rect x="72" y="62" width="22" height="14" rx="2" stroke="#7C3CFF" strokeWidth="2.5" fill="none" />
                <rect x="106" y="62" width="22" height="14" rx="2" stroke="#7C3CFF" strokeWidth="2.5" fill="none" />
                <line x1="94" y1="68" x2="106" y2="68" stroke="#7C3CFF" strokeWidth="2.5" />
              </svg>

              <div className="mt-4 text-center">
                <span className="font-display text-2xl text-[#111111] uppercase tracking-tight block">SHABIR SHAIKH</span>
                <span className="text-xs font-mono text-[#555555]">CSE STUDENT & DEVELOPER</span>
              </div>
            </div>

            {/* Bottom metadata */}
            <div className="w-full text-center text-[10px] font-mono text-[#666666] border-t border-[#CCCCCC] pt-3 z-10">
              MUMBAI, INDIA · EDITORIAL PRESENTATION
            </div>
          </div>
        )}

        {/* Hover overlay with Upload button for user convenience */}
        <label className="absolute bottom-4 right-4 bg-[#111111] text-white p-3 rounded-full cursor-pointer hover:bg-[#7C3CFF] transition-colors shadow-lg opacity-80 hover:opacity-100 flex items-center gap-2 text-xs font-mono z-20">
          <Upload className="w-4 h-4" />
          <span className="hidden group-hover:inline">Change Photo</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      </div>

      {/* Editorial shadow line frame */}
      <div className="absolute -bottom-3 -right-3 inset-0 border border-[#111111]/20 -z-10 pointer-events-none"></div>
    </div>
  );
}
