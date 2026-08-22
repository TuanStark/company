import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navigation/Navbar';
import { Hero } from './components/Hero/Hero';
import { StudioSnapshot } from './components/Snapshot/StudioSnapshot';
import { CustomerNeeds } from './components/CustomerNeeds/CustomerNeeds';
import { Products } from './components/Positioning/Positioning';
import { Portfolio } from './components/Portfolio/Portfolio';
import { WhyUs } from './components/WhyUs/WhyUs';
import { Services } from './components/Services/Services';
import { CapabilitiesSection } from './components/Capabilities/CapabilitiesSection';
import { Investment } from './components/Investment/Investment';
import { CaseStudy } from './components/CaseStudy/CaseStudy';
import { FAQ } from './components/FAQ/FAQ';
import { Studio } from './components/Studio/Studio';
import { Process } from './components/Process/Process';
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

      {/* Navigation */}
      <Navbar onOpenInquiry={() => setIsInquiryOpen(true)} />

      {/* 6-Act Cinematic Business Flow */}
      <main>
        {/* ACT 1: HOOK & AUTHORITY */}
        <section id="act-1-hook">
          <Hero
            onExploreWork={handleExploreWork}
            onOpenInquiry={() => setIsInquiryOpen(true)}
          />
          <StudioSnapshot />
        </section>

        {/* ACT 2: THE PROOF */}
        <section id="act-2-proof">
          <Portfolio onOpenInquiry={() => setIsInquiryOpen(true)} />
          <CaseStudy />
        </section>

        {/* ACT 3: THE OFFER & EDGE */}
        <section id="act-3-offer">
          <CustomerNeeds />
          <Products />
          <WhyUs />
        </section>

        {/* ACT 4: CAPABILITIES & METHOD */}
        <section id="act-4-capabilities">
          <Services />
          <CapabilitiesSection />
          <Process />
        </section>

        {/* ACT 5: INVESTMENT & INNOVATION */}
        <section id="act-5-investment">
          <Investment />
          <DigitalLab />
          <Studio />
        </section>

        {/* ACT 6: OBJECTION & CLOSE */}
        <section id="act-6-close">
          <FAQ />
          <Contact onOpenInquiry={() => setIsInquiryOpen(true)} />
        </section>
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Inquiry Modal */}
      <ProjectInquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
      />
    </div>
  );
};

export default App;
