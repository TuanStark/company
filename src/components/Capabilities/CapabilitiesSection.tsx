import React, { useState, useRef } from 'react';
import { useInView } from 'framer-motion';

const capabilities = [
  {
    title: 'THIẾT KẾ',
    items: ['UX Design', 'UI Design', 'Art Direction', 'Typography', 'Design System', 'Brand Identity'],
  },
  {
    title: 'TRẢI NGHIỆM',
    items: ['Motion Design', 'Interaction Design', 'Scroll Experience', '3D / WebGL', 'Sound Design', 'Prototype'],
  },
  {
    title: 'PHÁT TRIỂN',
    items: ['Frontend Dev', 'Backend Dev', 'API Integration', 'CMS', 'Performance Optimization', 'SEO Technical'],
  },
  {
    title: 'SẢN PHẨM',
    items: ['E-Commerce', 'Dashboard', 'Booking System', 'Membership', 'Digital Platform', 'Web Application'],
  },
];

export const CapabilitiesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-bg-alt)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="stark-container">
        {/* Heading — Gradient fill reveal (unique to this section) */}
        <div style={{ marginBottom: 'clamp(3rem, 5vw, 4.5rem)' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              textTransform: 'uppercase',
              background: isInView
                ? 'linear-gradient(90deg, var(--color-text-main) 0%, var(--color-accent) 100%)'
                : 'linear-gradient(90deg, transparent 0%, transparent 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: isInView ? 'transparent' : 'var(--color-text-main)',
              transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            TỪ Ý TƯỞNG
            <br />
            ĐẾN SẢN PHẨM HOÀN CHỈNH.
          </h2>
        </div>

        {/* Tabbed Interface — Asymmetric 30/70 split (unique to this section) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(180px, 240px) 1fr',
            gap: 'clamp(1.5rem, 3vw, 3rem)',
            alignItems: 'start',
          }}
        >
          {/* Left: Tab Navigation (slide-in from left) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
              position: 'relative',
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateX(0)' : 'translateX(-40px)',
              transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
            }}
          >
            {capabilities.map((cap, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={cap.title}
                  onClick={() => setActiveTab(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '14px 16px',
                    background: isActive ? 'var(--color-card)' : 'transparent',
                    border: 'none',
                    borderLeft: isActive ? '3px solid var(--color-accent)' : '3px solid transparent',
                    borderRadius: '0 8px 8px 0',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: isActive ? '0 2px 12px rgba(0, 0, 0, 0.04)' : 'none',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      color: isActive ? 'var(--color-accent)' : 'var(--color-text-subtle)',
                      fontWeight: 700,
                      transition: 'color 0.3s ease',
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      color: isActive ? 'var(--color-text-main)' : 'var(--color-text-muted)',
                      letterSpacing: '-0.01em',
                      transition: 'color 0.3s ease',
                    }}
                  >
                    {cap.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Panel content (crossfade dissolve from right — unique) */}
          <div
            style={{
              backgroundColor: 'var(--color-card)',
              borderRadius: '12px',
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              border: '1px solid var(--color-border)',
              minHeight: '300px',
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateX(0)' : 'translateX(30px)',
              transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.25s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.25s',
            }}
          >
            {/* Panel header */}
            <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  color: 'var(--color-accent)',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                }}
              >
                NĂNG LỰC 0{activeTab + 1}
              </span>
              <h3
                key={`title-${activeTab}`}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: 'var(--color-text-main)',
                  marginTop: '0.5rem',
                  animation: 'fadeSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {capabilities[activeTab].title}
              </h3>
              <style>{`
                @keyframes fadeSlideIn {
                  from { opacity: 0; transform: translateX(15px); }
                  to { opacity: 1; transform: translateX(0); }
                }
              `}</style>
            </div>

            {/* Skills list with stagger animation */}
            <div
              key={`panel-${activeTab}`}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                gap: '10px',
              }}
            >
              {capabilities[activeTab].items.map((item, idx) => (
                <div
                  key={`${activeTab}-${item}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 14px',
                    backgroundColor: 'var(--color-bg)',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    color: 'var(--color-text-main)',
                    fontWeight: 500,
                    animation: `fadeSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${0.05 + idx * 0.04}s both`,
                    border: '1px solid transparent',
                    transition: 'border-color 0.25s ease, background-color 0.25s ease',
                  }}
                  onMouseOver={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-accent)';
                    (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(49, 92, 255, 0.04)';
                  }}
                  onMouseOut={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'transparent';
                    (e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-bg)';
                  }}
                >
                  <span style={{ color: 'var(--color-accent)', fontWeight: 700, fontSize: '0.7rem' }}>→</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
