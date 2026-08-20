import React from 'react';
import { motion } from 'framer-motion';

export const Positioning: React.FC = () => {
  return (
    <section
      id="positioning"
      style={{
        paddingTop: 'clamp(5.5rem, 11vh, 8rem)',
        paddingBottom: 'clamp(5.5rem, 11vh, 8rem)',
        backgroundColor: '#E8E8E3',
        position: 'relative',
        borderTop: '1px solid rgba(20, 20, 22, 0.08)',
      }}
    >
      <div className="stark-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'clamp(2.5rem, 5vw, 4.5rem)',
            alignItems: 'start',
          }}
        >
          {/* Main Headline */}
          <div>
            <span className="section-tag">02 — ĐỊNH VỊ // CHÚNG TÔI LÀ AI</span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4.2vw, 3.4rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.12,
                color: '#141416',
                textTransform: 'uppercase',
                marginTop: '0.75rem',
              }}
            >
              CHÚNG TÔI TẠO RA
              <br />
              NHỮNG TRẢI NGHIỆM SỐ
              <br />
              <span style={{ color: '#2457FF' }}>ĐỂ LẠI DẤU ẤN KHÓ PHAI.</span>
            </motion.h2>
          </div>

          {/* Description & Core Pillars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <p
              style={{
                fontSize: 'clamp(1.1rem, 1.6vw, 1.3rem)',
                color: '#1A1A1D',
                lineHeight: 1.6,
                fontWeight: 500,
              }}
            >
              S.T.A.R.K là studio thiết kế số và phát triển sáng tạo độc lập, kết hợp chiến lược, nghệ thuật thị giác, tương tác và kỹ thuật công nghệ để tạo ra những trải nghiệm số khác biệt.
            </p>

            <p style={{ color: '#55555A', fontSize: '0.95rem', lineHeight: 1.65 }}>
              Chúng tôi hợp tác cùng các thương hiệu tham vọng để kiến tạo website, cửa hàng flagship thương mại số, không gian 3D WebGL và các sản phẩm số mang tính biểu tượng, nơi chuẩn mực kỹ thuật và xúc cảm thẩm mỹ hòa làm một.
            </p>

            {/* Core Capability Badges */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                paddingTop: '1.25rem',
                borderTop: '1px solid rgba(20, 20, 22, 0.1)',
              }}
            >
              {[
                'WEBSITE BIỂU TƯỢNG',
                'TRẢI NGHIỆM THƯƠNG HIỆU',
                'E-COMMERCE XA XỈ',
                'SẢN PHẨM SỐ & SAAS',
                'TƯƠNG TÁC ĐỘNG LỰC',
                '3D / WEBGL REALTIME',
                'BIÊN ĐẠO CHUYỂN ĐỘNG',
              ].map((pill) => (
                <span
                  key={pill}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    padding: '6px 14px',
                    borderRadius: '100px',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid rgba(20, 20, 22, 0.08)',
                    color: '#2A2A2E',
                    fontWeight: 600,
                  }}
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
