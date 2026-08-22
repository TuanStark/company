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

      {/* 15-Section Business Flow */}
      <main>
        {/* 01 — HERO */}
        <Hero
          onExploreWork={handleExploreWork}
          onOpenInquiry={() => setIsInquiryOpen(true)}
        />

        {/* 02 — TRUST / GIỚI THIỆU NHANH */}
        <StudioSnapshot />

        {/* 03 — NHU CẦU KHÁCH HÀNG */}
        <CustomerNeeds />

        {/* 04 — S.T.A.R.K TẠO RA GÌ */}
        <Products />

        {/* 05 — DỰ ÁN TIÊU BIỂU */}
        <Portfolio onOpenInquiry={() => setIsInquiryOpen(true)} />

        {/* 06 — TẠI SAO S.T.A.R.K */}
        <WhyUs />

        {/* 07 — DỊCH VỤ */}
        <Services />

        {/* 08 — NĂNG LỰC */}
        <CapabilitiesSection />

        {/* 09 — MỨC ĐẦU TƯ */}
        <Investment />

        {/* 10 — CASE STUDY */}
        <CaseStudy />

        {/* 11 — FAQ */}
        <FAQ />

        {/* 12 — STUDIO */}
        <Studio />

        {/* 13 — QUY TRÌNH */}
        <Process />

        {/* 14 — LAB */}
        <DigitalLab />

        {/* 15 — CTA CUỐI */}
        <Contact onOpenInquiry={() => setIsInquiryOpen(true)} />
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
