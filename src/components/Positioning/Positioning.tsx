import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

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

export const Products: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.3 });
  const isTagsInView = useInView(tagsRef, { amount: 0.3 });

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
          {/* Left: Heading — Clip reveal */}
          <div>
            <h2
              className={`clip-reveal${isInView ? ' is-visible' : ''}`}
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
              KHÔNG CHỈ LÀ
              <br />
              <span style={{ color: 'var(--color-accent)' }}>MỘT WEBSITE.</span>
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

            {/* Product Tags — Staggered scale entrance */}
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
                    borderRadius: '100px',
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-main)',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    cursor: 'default',
                    opacity: isTagsInView ? 1 : 0,
                    transform: isTagsInView ? 'scale(1)' : 'scale(0.85)',
                    transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + idx * 0.05}s, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.1 + idx * 0.05}s, background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease`,
                  }}
                  whileHover={{
                    backgroundColor: 'var(--color-text-main)',
                    color: 'var(--color-bg)',
                    borderColor: 'var(--color-text-main)',
                  }}
                >
                  {product}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
