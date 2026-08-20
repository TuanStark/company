import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navigation/Navbar';
import { Hero } from './components/Hero/Hero';
import { Positioning } from './components/Positioning/Positioning';
import { StudioSnapshot } from './components/Snapshot/StudioSnapshot';
import { Portfolio } from './components/Portfolio/Portfolio';
import { Services } from './components/Services/Services';
import { WhyUs } from './components/WhyUs/WhyUs';
import { CapabilitiesSection } from './components/Capabilities/CapabilitiesSection';
import { Process } from './components/Process/Process';
import { TechStack } from './components/TechStack/TechStack';
import { Studio } from './components/Studio/Studio';
import { DigitalLab } from './components/Lab/DigitalLab';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { CustomCursor } from './components/Cursor/CustomCursor';
import { ProjectInquiryModal } from './components/Contact/ProjectInquiryModal';

export const App: React.FC = () => {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  useEffect(() => {
    // Initialize Lenis smooth scroll for weighted, cinematic feel
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const handleExploreWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="stark-app" style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Subtle Film Grain Noise Texture */}
      <div className="noise-overlay" />

      {/* Adaptive Interactive Cursor */}
      <CustomCursor />

      {/* Primary 5-Item Studio Navigation */}
      <Navbar onOpenInquiry={() => setIsInquiryOpen(true)} />

      {/* 12-Section Progressive Business Narrative */}
      <main>
        {/* 01 — HERO */}
        <Hero
          onExploreWork={handleExploreWork}
          onOpenInquiry={() => setIsInquiryOpen(true)}
        />

        {/* 02 — POSITIONING */}
        <Positioning />

        {/* 03 — PROOF / STUDIO SNAPSHOT */}
        <StudioSnapshot />

        {/* 04 — SELECTED WORK (5 Featured Editorial Compositions + 10 Demonstrations) */}
        <Portfolio />

        {/* 05 — WHAT WE DO (8 Core Services Editorial List) */}
        <Services />

        {/* 06 — WHY S.T.A.R.K (Not Just Beautiful. Built With Purpose) */}
        <WhyUs />

        {/* 07 — CAPABILITIES (Design, Experience, Engineering, Digital) */}
        <CapabilitiesSection />

        {/* 08 — PROCESS (From First Idea to Final Experience) */}
        <Process />

        {/* 09 — TECHNOLOGY (Technology Behind The Experience) */}
        <TechStack />

        {/* 10 — STUDIO (Design With Intent. Technology With Purpose) */}
        <Studio />

        {/* 11 — LAB (The Lab — Where We Experiment) */}
        <DigitalLab />

        {/* 12 — FINAL CTA (Have A Project Worth Building?) */}
        <Contact onOpenInquiry={() => setIsInquiryOpen(true)} />
      </main>

      {/* Studio Footer */}
      <Footer />

      {/* Project Inquiry Dossier Modal */}
      <ProjectInquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
      />
    </div>
  );
};

export default App;
