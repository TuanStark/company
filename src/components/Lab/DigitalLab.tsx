import React, { useState } from 'react';
import { labExperimentsData, LabExperiment } from '../../data/labExperiments';
import { LabExperimentCard } from './LabExperimentCard';
import { LabSandboxModal } from './LabSandboxModal';

export const DigitalLab: React.FC = () => {
  const [activeExperiment, setActiveExperiment] = useState<LabExperiment | null>(null);

  return (
    <section
      id="lab"
      style={{
        paddingTop: 'clamp(6rem, 12vh, 9rem)',
        paddingBottom: 'clamp(6rem, 12vh, 9rem)',
        backgroundColor: '#E8E8E3',
        position: 'relative',
        borderTop: '1px solid rgba(17, 17, 17, 0.08)',
      }}
    >
      <div className="stark-container">
        
        {/* Section Header */}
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
            <span className="section-tag">11 — S.T.A.R.K / LAB // PHÒNG THỬ NGHIỆM SÁNG TẠO</span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 5.5vw, 4.8rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 0.95,
                color: '#111111',
                textTransform: 'uppercase',
              }}
            >
              PHÒNG THỬ NGHIỆM,
              <br />
              <span style={{ color: '#2457FF' }}>NƠI CHÚNG TÔI SÁNG TẠO.</span>
            </h2>
          </div>

          <div style={{ maxWidth: '460px' }}>
            <p
              style={{
                color: '#444444',
                fontSize: '1rem',
                lineHeight: 1.6,
                fontWeight: 500,
              }}
            >
              Sân chơi thực nghiệm nơi chúng tôi khám phá giới hạn của vật lý trình duyệt, shader GLSL, nghệ thuật chữ biến thiên và đồ họa không gian ba chiều.
            </p>
          </div>
        </div>

        {/* 4 Experiments Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
          }}
        >
          {labExperimentsData.map((exp) => (
            <LabExperimentCard
              key={exp.id}
              experiment={exp}
              onOpenSandbox={(e) => setActiveExperiment(e)}
            />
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
