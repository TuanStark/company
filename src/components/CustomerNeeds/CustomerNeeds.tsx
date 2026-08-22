import React, { useState, useRef } from 'react';
import { useInView } from 'framer-motion';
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
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { amount: 0.3 });
  const isListInView = useInView(listRef, { amount: 0.1 });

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
        {/* Header — Clip reveal */}
        <div ref={headerRef} style={{ marginBottom: 'clamp(3rem, 5vw, 4.5rem)' }}>
          <h2
            className={`clip-reveal${isHeaderInView ? ' is-visible' : ''}`}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: 'var(--color-text-main)',
              textTransform: 'uppercase',
            }}
          >
            BẠN ĐANG CẦN
            <br />
            <span style={{ color: 'var(--color-accent)' }}>KIẾN TẠO ĐIỀU GÌ?</span>
          </h2>
        </div>

        {/* Editorial List — Staggered entrance */}
        <div ref={listRef} style={{ borderTop: '1px solid var(--color-border)' }}>
          {needs.map((need, idx) => {
            const isHovered = hoveredId === need.id;
            return (
              <div
                key={need.id}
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
                  transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: isListInView
                    ? (isHovered ? 'translateX(8px)' : 'translateX(0)')
                    : 'translateX(40px)',
                  opacity: isListInView ? 1 : 0,
                  transitionDelay: isListInView ? `${0.08 + idx * 0.06}s` : '0s',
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
