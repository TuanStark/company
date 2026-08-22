import React, { useRef } from 'react';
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
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { amount: 0.3 });
  const isGridInView = useInView(gridRef, { amount: 0.1 });

  return (
    <section
      id="capabilities"
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-bg-alt)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="stark-container">
        {/* Header — Clip reveal */}
        <div ref={headerRef} style={{ marginBottom: 'clamp(3rem, 5vw, 4.5rem)' }}>
          <h2
            className={`clip-reveal${isHeaderInView ? ' is-visible' : ''}`}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: 'var(--color-text-main)',
              textTransform: 'uppercase',
            }}
          >
            TỪ Ý TƯỞNG
            <br />
            <span style={{ color: 'var(--color-accent)' }}>ĐẾN SẢN PHẨM HOÀN CHỈNH.</span>
          </h2>
        </div>

        {/* 4-Column Grid — Staggered scale entrance */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {capabilities.map((cap, idx) => (
            <div
              key={cap.title}
              style={{
                backgroundColor: 'var(--color-card)',
                borderRadius: '20px',
                padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                border: '1px solid var(--color-border)',
                opacity: isGridInView ? 1 : 0,
                transform: isGridInView ? 'scale(1) translateY(0)' : 'scale(0.92) translateY(25px)',
                transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + idx * 0.1}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + idx * 0.1}s, border-color 0.3s ease`,
              }}
              onMouseOver={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-accent)';
              }}
              onMouseOut={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(20, 20, 22, 0.08)';
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'var(--color-accent)',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                }}
              >
                0{idx + 1}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  marginTop: '0.75rem',
                  marginBottom: '1.5rem',
                  color: 'var(--color-text-main)',
                }}
              >
                {cap.title}
              </h3>

              {/* Skills List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {cap.items.map((item) => (
                  <div
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '0.85rem',
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    <span style={{ color: 'var(--color-accent)', fontWeight: 700, fontSize: '0.7rem' }}>→</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
