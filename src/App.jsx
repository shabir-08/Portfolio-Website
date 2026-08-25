import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import OtherBuilds from './components/OtherBuilds';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [customPhotoUrl, setCustomPhotoUrl] = useState(null);

  return (
    <div className="min-h-screen bg-[#F5F5F3] text-[#111111] relative font-sans selection:bg-[#7C3CFF] selection:text-white">
      {/* Top Navigation */}
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      {/* Main Editorial Presentation Flow */}
      <main>
        <Hero
          onOpenResume={() => setIsResumeOpen(true)}
          customPhotoUrl={customPhotoUrl}
          onPhotoChange={(url) => setCustomPhotoUrl(url)}
        />
        <About />
        <Skills />
        <Projects />
        <OtherBuilds />
        <Contact onOpenContact={() => setIsContactOpen(true)} />
      </main>

      {/* Minimal Footer */}
      <Footer />

      {/* Interactive Modals */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
