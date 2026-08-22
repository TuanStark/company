import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const services = [
  { title: 'CHIẾN LƯỢC SỐ', desc: 'Phân tích mục tiêu kinh doanh, đối tượng người dùng và kiến trúc thông tin trước khi bắt tay vào thiết kế.' },
  { title: 'UX / UI DESIGN', desc: 'Nghiên cứu trải nghiệm, thiết kế giao diện và xây dựng design system cho sản phẩm số.' },
  { title: 'THIẾT KẾ WEBSITE', desc: 'Website doanh nghiệp, thương hiệu, landing page với thiết kế riêng biệt cho từng dự án.' },
  { title: 'CREATIVE DEVELOPMENT', desc: 'Phát triển frontend với chuyển động điện ảnh, interaction phức tạp và trải nghiệm cuộn trang.' },
  { title: 'E-COMMERCE', desc: 'Cửa hàng trực tuyến với trải nghiệm mua sắm tùy biến, tối ưu chuyển đổi.' },
  { title: 'DIGITAL PRODUCT', desc: 'Dashboard, SaaS, booking system và các sản phẩm web phức tạp.' },
  { title: '3D / WEBGL', desc: 'Mô phỏng 3D thời gian thực, product configurator và trải nghiệm không gian trên trình duyệt.' },
  { title: 'MOTION & INTERACTION', desc: 'Biên đạo chuyển động, micro-interaction và âm thanh tương tác cho trải nghiệm số.' },
];

export const Services: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="services"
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
          <span className="section-tag">07 — DỊCH VỤ</span>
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
            CHÚNG TÔI CÓ THỂ
            <br />
            <span style={{ color: 'var(--color-accent)' }}>GIÚP BẠN NHỮNG GÌ?</span>
          </h2>
        </div>

        {/* Editorial Service List */}
        <div style={{ borderTop: '1px solid var(--color-border)' }}>
          {services.map((service, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1.25rem',
                  padding: 'clamp(1.25rem, 2.2vw, 1.75rem) 0',
                  borderBottom: '1px solid var(--color-border)',
                  cursor: 'default',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: isHovered ? 'translateX(8px)' : 'translateX(0)',
                }}
              >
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
                      fontSize: 'clamp(1.3rem, 2.2vw, 1.8rem)',
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                      color: isHovered ? 'var(--color-accent)' : 'var(--color-text-main)',
                      transition: 'color 0.3s ease',
                      margin: 0,
                    }}
                  >
                    {service.title}
                  </h3>
                </div>

                <p
                  style={{
                    flex: 1,
                    minWidth: '220px',
                    maxWidth: '420px',
                    fontSize: '0.9rem',
                    color: 'var(--color-text-muted)',
                    lineHeight: 1.55,
                    margin: 0,
                    opacity: isHovered ? 1 : 0.8,
                    transition: 'opacity 0.3s ease',
                  }}
                >
                  {service.desc}
                </p>

                <ArrowUpRight
                  size={18}
                  color={isHovered ? 'var(--color-accent)' : 'var(--color-text-subtle)'}
                  style={{ transition: 'color 0.3s ease', flexShrink: 0 }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
