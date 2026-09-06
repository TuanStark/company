import React, { useState, useRef } from 'react';
import { useInView } from 'framer-motion';
import { labExperimentsData, LabExperiment } from '../../data/labExperiments';
import { LabExperimentCard } from './LabExperimentCard';
import { LabSandboxModal } from './LabSandboxModal';

export const DigitalLab: React.FC = () => {
  const [activeExperiment, setActiveExperiment] = useState<LabExperiment | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });
  const [hasGlitched, setHasGlitched] = useState(false);

  // Trigger glitch once
  if (isInView && !hasGlitched) {
    setHasGlitched(true);
  }

  return (
    <section
      id="lab"
      ref={sectionRef}
      className="scanline-overlay"
      style={{
        paddingTop: 'clamp(6rem, 12vh, 9rem)',
        paddingBottom: 'clamp(6rem, 12vh, 9rem)',
        backgroundColor: '#E8E8E3',
        position: 'relative',
        borderTop: '1px solid rgba(17, 17, 17, 0.08)',
      }}
    >
      <div className="stark-container" style={{ position: 'relative', zIndex: 2 }}>
        
        {/* Section Header — Glitch RGB text (unique to DigitalLab) */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: 'clamp(3rem, 5vw, 4.5rem)',
            borderBottom: '1px solid rgba(17, 17, 17, 0.1)',
            paddingBottom: '2rem',
          }}
        >
          <div>
            <h2
              className={hasGlitched ? 'glitch-text' : ''}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 5.5vw, 4.8rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 0.98,
                color: '#111111',
                textTransform: 'uppercase',
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              PHÒNG THÍ NGHIỆM
              <br />
              <span style={{ color: 'var(--color-accent)' }}>R&D & TRẢI NGHIỆM SỐ.</span>
            </h2>
          </div>

          <div style={{ maxWidth: '460px' }}>
            <p
              style={{
                color: '#444444',
                fontSize: '1rem',
                lineHeight: 1.6,
                fontWeight: 500,
                opacity: isInView ? 1 : 0,
                filter: isInView ? 'blur(0px)' : 'blur(6px)',
                transition: 'opacity 0.7s ease 0.3s, filter 0.7s ease 0.3s',
              }}
            >
              Sân chơi thực nghiệm nơi chúng tôi khám phá giới hạn của vật lý trình duyệt, shader GLSL, nghệ thuật chữ biến thiên và đồ họa không gian ba chiều.
            </p>
          </div>
        </div>

        {/* Experiments Grid — Holographic flip-in entrance (unique to DigitalLab) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
            gap: 'clamp(1.25rem, 3vw, 2rem)',
            perspective: '1200px',
          }}
        >
          {labExperimentsData.map((exp, idx) => (
            <div
              key={exp.id}
              style={{
                opacity: isInView ? 1 : 0,
                transform: isInView
                  ? 'rotateY(0deg)'
                  : 'rotateY(90deg)',
                transformOrigin: idx % 2 === 0 ? 'left center' : 'right center',
                transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + idx * 0.12}s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + idx * 0.12}s`,
                backfaceVisibility: 'hidden',
              }}
            >
              <LabExperimentCard
                experiment={exp}
                onOpenSandbox={(e) => setActiveExperiment(e)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lab Sandbox Modal */}
      <LabSandboxModal
        experiment={activeExperiment}
        onClose={() => setActiveExperiment(null)}
      />
    </section>
  );
};
