import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const needs = [
  {
    id: 'corporate',
    title: 'WEBSITE DOANH NGHIỆP',
    desc: 'Xây dựng hình ảnh thương hiệu chuyên nghiệp trên môi trường số.',
    tags: ['Giới thiệu', 'Dịch vụ', 'Thương hiệu'],
  },
  {
    id: 'ecommerce',
    title: 'E-COMMERCE',
    desc: 'Biến sản phẩm thành một trải nghiệm mua sắm khác biệt.',
    tags: ['Bán hàng', 'Giỏ hàng', 'Thanh toán'],
  },
  {
    id: 'product',
    title: 'SẢN PHẨM SỐ',
    desc: 'Thiết kế và phát triển các sản phẩm web phức tạp.',
    tags: ['Dashboard', 'SaaS', 'Platform'],
  },
  {
    id: 'webapp',
    title: 'WEB APPLICATION',
    desc: 'Xây dựng hệ thống web theo nhu cầu vận hành.',
    tags: ['Quản lý', 'Booking', 'CRM'],
  },
  {
    id: 'interactive',
    title: 'TRẢI NGHIỆM TƯƠNG TÁC',
    desc: '3D, WebGL, motion và những trải nghiệm web mang tính trình diễn.',
    tags: ['3D', 'WebGL', 'Motion'],
  },
];

export const CustomerNeeds: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section
      id="needs"
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-bg)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="stark-container">
        {/* Header */}
        <div style={{ marginBottom: 'clamp(3rem, 5vw, 4.5rem)' }}>
          <span className="section-tag">03 — NHU CẦU</span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: 'var(--color-text-main)',
              textTransform: 'uppercase',
              marginTop: '0.5rem',
            }}
          >
            BẠN ĐANG MUỐN
            <br />
            <span style={{ color: 'var(--color-accent)' }}>XÂY DỰNG ĐIỀU GÌ?</span>
          </h2>
        </div>

        {/* Editorial List */}
        <div style={{ borderTop: '1px solid var(--color-border)' }}>
          {needs.map((need, idx) => {
            const isHovered = hoveredId === need.id;
            return (
              <motion.div
                key={need.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                onMouseEnter={() => setHoveredId(need.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1.5rem',
                  padding: 'clamp(1.25rem, 2.5vw, 2rem) 0',
                  borderBottom: '1px solid var(--color-border)',
                  cursor: 'pointer',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: isHovered ? 'translateX(8px)' : 'translateX(0)',
                }}
              >
                {/* Left: Number + Title */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '1.5rem', flex: 1, minWidth: '280px' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: isHovered ? 'var(--color-accent)' : 'var(--color-text-subtle)',
                      fontWeight: 600,
                      transition: 'color 0.3s ease',
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                      color: isHovered ? 'var(--color-accent)' : 'var(--color-text-main)',
                      transition: 'color 0.3s ease',
                      margin: 0,
                    }}
                  >
                    {need.title}
                  </h3>
                </div>

                {/* Center: Description */}
                <p
                  style={{
                    flex: 1,
                    minWidth: '200px',
                    maxWidth: '400px',
                    fontSize: '0.9375rem',
                    color: 'var(--color-text-muted)',
                    lineHeight: 1.5,
                    margin: 0,
                  }}
                >
                  {need.desc}
                </p>

                {/* Right: Tags + Arrow */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {need.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.65rem',
                          padding: '4px 10px',
                          borderRadius: '100px',
                          backgroundColor: isHovered ? 'var(--color-accent-soft)' : 'var(--color-bg-alt)',
                          color: isHovered ? 'var(--color-accent)' : 'var(--color-text-muted)',
                          fontWeight: 600,
                          transition: 'all 0.3s ease',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight
                    size={18}
                    color={isHovered ? 'var(--color-accent)' : 'var(--color-text-subtle)'}
                    style={{ transition: 'color 0.3s ease', flexShrink: 0 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
