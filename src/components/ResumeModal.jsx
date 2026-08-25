import React from 'react';
import { X, Download, FileText, ExternalLink, CheckCircle } from 'lucide-react';
import { personalData, skillsCategories } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl max-h-[85vh] bg-[#F5F5F3] text-[#111111] border-2 border-[#111111] p-6 sm:p-10 shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between border-b border-[#E2E2DF] pb-4 mb-6">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#7C3CFF] uppercase font-bold">CURRICULUM VITAE</span>
            <h3 className="text-2xl sm:text-3xl font-display uppercase tracking-tight text-[#111111]">
              SHABIR SHAIKH — RESUME SUMMARY
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => alert("Resume download triggered. (Replace placeholder link with your actual resume PDF file path).")}
              className="btn-pill-primary px-4 py-2 text-xs font-semibold rounded-full flex items-center gap-1.5 hidden sm:flex"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-[#111111] hover:text-[#7C3CFF] hover:bg-[#EAEAE7] rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Scrollable Editorial CV Viewport */}
        <div className="flex-1 overflow-y-auto pr-2 space-y-6 font-sans text-sm text-[#333333]">
          {/* Header metadata */}
          <div className="bg-white p-6 border border-[#D8D8D5] space-y-2">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-[#E2E2DF] pb-3">
              <div>
                <h4 className="text-xl font-bold font-display text-[#111111]">SHABIR SHAIKH</h4>
                <p className="text-xs text-[#555555]">Computer Science Engineering Student · Mumbai, India</p>
              </div>
              <div className="text-xs font-mono text-[#7C3CFF] mt-2 sm:mt-0 font-semibold">
                STATUS: ENROLLED (2026)
              </div>
            </div>
            <p className="text-xs text-[#4A4A4A] leading-relaxed pt-1">
              Focused on backend software engineering, REST API architecture, database optimization, and practical machine learning applications.
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-[#111111] border-b border-[#111111] pb-1">
              01 EDUCATION
            </h5>
            <div className="bg-white p-4 border border-[#D8D8D5] flex justify-between items-start">
              <div>
                <div className="font-bold text-[#111111]">Bachelor of Engineering in Computer Science</div>
                <div className="text-xs text-[#555555]">Mumbai University Affiliated College · Mumbai, India</div>
              </div>
              <div className="text-xs font-mono text-[#777777]">Expected 2026</div>
            </div>
          </div>

          {/* Technical Skills Overview */}
          <div className="space-y-3">
            <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-[#111111] border-b border-[#111111] pb-1">
              02 CORE COMPETENCIES
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {skillsCategories.map((cat) => (
                <div key={cat.id} className="bg-white p-3 border border-[#D8D8D5]">
                  <div className="text-[11px] font-mono text-[#7C3CFF] font-bold mb-1">{cat.id} {cat.title}</div>
                  <div className="text-xs text-[#333333]">{cat.skills.join(" · ")}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Featured Projects */}
          <div className="space-y-3">
            <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-[#111111] border-b border-[#111111] pb-1">
              03 TECHNICAL PROJECTS
            </h5>
            <div className="space-y-3">
              <div className="bg-white p-4 border border-[#D8D8D5] space-y-1">
                <div className="flex justify-between items-center font-bold text-[#111111]">
                  <span>AI IMAGE ANALYZER</span>
                  <span className="text-xs font-mono font-normal text-[#7C3CFF]">Python / TensorFlow</span>
                </div>
                <p className="text-xs text-[#555555]">
                  Deep learning binary image classification pipeline (Dogs vs Cats) trained with CNN architecture, covering data preprocessing, model evaluation, and inference.
                </p>
              </div>

              <div className="bg-white p-4 border border-[#D8D8D5] space-y-1">
                <div className="flex justify-between items-center font-bold text-[#111111]">
                  <span>SHOPSPHERE BACKEND</span>
                  <span className="text-xs font-mono font-normal text-[#7C3CFF]">Node.js / Express / MongoDB</span>
                </div>
                <p className="text-xs text-[#555555]">
                  RESTful backend e-commerce architecture implementing database models, CRUD operations, middleware controllers, and server endpoints.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-[#E2E2DF] flex justify-between items-center text-xs font-mono text-[#666666]">
          <span>SHABIR SHAIKH · CV SUMMARY</span>
          <button
            onClick={() => alert("Please place your actual PDF resume file in the public/ folder to link directly.")}
            className="text-[#7C3CFF] font-bold hover:underline flex items-center gap-1"
          >
            <span>Replace PDF URL</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
