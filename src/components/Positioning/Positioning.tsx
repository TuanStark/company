import React from 'react';
import { motion } from 'framer-motion';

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
  return (
    <section
      id="products"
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
          {/* Left: Heading */}
          <div>
            <span className="section-tag">04 — SẢN PHẨM</span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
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
              KHÔNG CHỈ LÀ
              <br />
              <span style={{ color: 'var(--color-accent)' }}>MỘT WEBSITE.</span>
            </motion.h2>
          </div>

          {/* Right: Description + Product List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
                color: 'var(--color-text-main)',
                lineHeight: 1.65,
                fontWeight: 500,
              }}
            >
              S.T.A.R.K kết hợp chiến lược, thiết kế, công nghệ và tương tác để
              tạo ra những sản phẩm số vừa đẹp, vừa có mục đích.
            </p>

            {/* Product Tags */}
            <div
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
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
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
                    transition: 'all 0.3s ease',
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
