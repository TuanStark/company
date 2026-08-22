import React from 'react';
import { motion } from 'framer-motion';

export const StudioSnapshot: React.FC = () => {
  const metrics = [
    { value: '10+', label: 'DỰ ÁN TRÌNH DIỄN' },
    { value: '08', label: 'LĨNH VỰC NĂNG LỰC' },
    { value: '04', label: 'NHÓM GIẢI PHÁP' },
  ];

  return (
    <section
      id="snapshot"
      style={{
        paddingTop: 'clamp(3.5rem, 7vh, 5rem)',
        paddingBottom: 'clamp(3.5rem, 7vh, 5rem)',
        backgroundColor: 'var(--color-bg-alt)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="stark-container">
        {/* Metrics Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 'clamp(2.5rem, 6vw, 5rem)',
            marginBottom: '2.5rem',
          }}
        >
          {metrics.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              style={{ textAlign: 'center' }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  color: 'var(--color-text-main)',
                  marginBottom: '0.5rem',
                }}
              >
                {m.value}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.12em',
                  color: 'var(--color-text-muted)',
                  fontWeight: 600,
                }}
              >
                {m.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            textAlign: 'center',
            borderTop: '1px solid var(--color-border)',
            paddingTop: '2rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)',
              fontWeight: 600,
              letterSpacing: '0.2em',
              color: 'var(--color-text-muted)',
              textTransform: 'uppercase',
            }}
          >
            THIẾT KẾ × CÔNG NGHỆ × TRẢI NGHIỆM
          </span>
        </motion.div>
      </div>
    </section>
  );
};
