import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useScrambleText } from '../../hooks/useScrollReveal';

const products = [
  'WEBSITE THƯƠNG HIỆU',
  'DIGITAL PRODUCT',
  'E-COMMERCE',
  'WEB APPLICATION',
  'BRAND EXPERIENCE',
  'INTERACTIVE EXPERIENCE',
  'CREATIVE DEVELOPMENT',
  '3D / WEBGL',
];

// Marquee items (duplicated for seamless loop)
const marqueeItems = [
  'THIẾT KẾ', 'LẬP TRÌNH', 'CHIẾN LƯỢC', 'SÁNG TẠO', 'TƯƠNG TÁC',
  'HIỆU NĂNG', 'THƯƠNG HIỆU', 'TRẢI NGHIỆM', 'CHUYỂN ĐỔI', 'CÔNG NGHỆ',
];

export const Products: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });
  const isTagsInView = useInView(tagsRef, { amount: 0.3 });

  // Scramble text decode for heading (unique to Positioning)
  const scramble = useScrambleText('KHÔNG CHỈ LÀ MỘT WEBSITE.', { duration: 900 });

  return (
    <section
      id="products"
      ref={sectionRef}
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-bg-alt)',
        borderTop: '1px solid var(--color-border)',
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
          {/* Left: Heading — Scramble decode (unique to Positioning) */}
          <div>
            <h2
              ref={scramble.ref as React.RefObject<HTMLHeadingElement>}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: 'var(--color-text-main)',
                textTransform: 'uppercase',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {scramble.displayText.split('WEBSITE.')[0]}
              <br />
              <span style={{ color: 'var(--color-accent)' }}>
                {scramble.displayText.includes('WEBSITE.') ? 'MỘT WEBSITE.' : scramble.displayText.slice(scramble.displayText.length - 12)}
              </span>
            </h2>
          </div>

          {/* Right: Description + Product List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
                color: 'var(--color-text-main)',
                lineHeight: 1.65,
                fontWeight: 500,
                opacity: isInView ? 1 : 0,
                filter: isInView ? 'blur(0px)' : 'blur(6px)',
                transform: isInView ? 'translateY(0)' : 'translateY(15px)',
                transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, filter 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
              }}
            >
              S.T.A.R.K kết hợp chiến lược, thiết kế, công nghệ và tương tác để
              tạo ra những sản phẩm số vừa đẹp, vừa có mục đích.
            </p>

            {/* Product Tags — Elastic spring hover (unique to Positioning) */}
            <div
              ref={tagsRef}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--color-border)',
              }}
            >
              {products.map((product, idx) => (
                <motion.span
                  key={product}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.85rem',
                    padding: '10px 20px',
                    borderRadius: '6px',
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-main)',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    cursor: 'default',
                    opacity: isTagsInView ? 1 : 0,
                    transform: isTagsInView ? 'scale(1)' : 'scale(0.85)',
                    transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + idx * 0.05}s, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.1 + idx * 0.05}s`,
                  }}
                  whileHover={{
                    scale: 1.08,
                    backgroundColor: 'var(--color-text-main)',
                    color: 'var(--color-bg)',
                    borderColor: 'var(--color-text-main)',
                    transition: { type: 'spring', stiffness: 400, damping: 15 },
                  }}
                >
                  {product}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Marquee Ribbon — unique visual separator (unique to Positioning) */}
      <div
        style={{
          marginTop: 'clamp(3rem, 5vw, 4.5rem)',
          overflow: 'hidden',
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
          padding: '0.75rem 0',
        }}
      >
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'var(--color-text-subtle)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                padding: '0 2rem',
                whiteSpace: 'nowrap',
              }}
            >
              {item}
              <span style={{ color: 'var(--color-accent)', margin: '0 0 0 2rem' }}>+</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
