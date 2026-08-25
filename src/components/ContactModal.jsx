import React, { useState } from 'react';
import { X, Send, Copy, Check, Mail, Phone, Linkedin, Github } from 'lucide-react';
import { personalData } from '../data/portfolioData';

export default function ContactModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-xl bg-[#F5F5F3] text-[#111111] border-2 border-[#111111] p-6 sm:p-8 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E2DF] pb-4 mb-6">
          <div>
            <div className="text-[10px] font-mono tracking-widest text-[#7C3CFF] uppercase font-bold">DIRECT CONTACT</div>
            <h3 className="text-2xl sm:text-3xl font-display uppercase tracking-tight text-[#111111] mt-0.5">
              LET'S START A CONVERSATION
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#111111] hover:text-[#7C3CFF] hover:bg-[#EAEAE7] rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {submitted ? (
          <div className="py-12 text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-display uppercase font-bold text-[#111111]">MESSAGE TRANSMITTED</h4>
            <p className="text-xs text-[#555555] max-w-xs mx-auto">
              Thank you for reaching out. Shabir will respond to your message shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono font-semibold text-[#4A4A4A] mb-1 uppercase">Your Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Alex Rivera"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-white border border-[#D8D8D5] px-4 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#7C3CFF] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-[#4A4A4A] mb-1 uppercase">Email Address</label>
              <input
                type="email"
                required
                placeholder="alex@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-white border border-[#D8D8D5] px-4 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#7C3CFF] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-semibold text-[#4A4A4A] mb-1 uppercase">Message / Project Details</label>
              <textarea
                required
                rows={4}
                placeholder="Describe your inquiry, project scope, or opportunity..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-white border border-[#D8D8D5] px-4 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#7C3CFF] transition-colors resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E2E2DF]">
              {/* Quick Copy Email Button */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full sm:w-auto text-xs font-mono text-[#555555] hover:text-[#111111] flex items-center justify-center gap-1.5 py-2 px-3 border border-[#D8D8D5] bg-white transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied Email!' : 'Copy Email Address'}</span>
              </button>

              <button
                type="submit"
                className="w-full sm:w-auto btn-pill-primary px-6 py-2.5 text-xs font-semibold rounded-full flex items-center justify-center gap-2 uppercase tracking-wide"
              >
                <span>Send Message</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
