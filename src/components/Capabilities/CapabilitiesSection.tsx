import React from 'react';
import { motion } from 'framer-motion';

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
        {/* Header */}
        <div style={{ marginBottom: 'clamp(3rem, 5vw, 4.5rem)' }}>
          <span className="section-tag">08 — NĂNG LỰC</span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4.2vw, 3.4rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: 'var(--color-text-main)',
              textTransform: 'uppercase',
              marginTop: '0.5rem',
            }}
          >
            TỪ Ý TƯỞNG
            <br />
            <span style={{ color: 'var(--color-accent)' }}>ĐẾN SẢN PHẨM HOÀN CHỈNH.</span>
          </h2>
        </div>

        {/* 4-Column Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {capabilities.map((cap, idx) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              style={{
                backgroundColor: 'var(--color-card)',
                borderRadius: '20px',
                padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                border: '1px solid var(--color-border)',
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
