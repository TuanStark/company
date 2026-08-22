import React, { useState, useRef } from 'react';
import { useInView } from 'framer-motion';
import {
  Compass,
  PenTool,
  Globe,
  Code2,
  ShoppingBag,
  BarChart3,
  Boxes,
  Sparkles,
} from 'lucide-react';

const services = [
  { title: 'CHIẾN LƯỢC SỐ', desc: 'Phân tích mục tiêu kinh doanh, đối tượng người dùng và kiến trúc thông tin trước khi bắt tay vào thiết kế.', icon: Compass },
  { title: 'UX / UI DESIGN', desc: 'Nghiên cứu trải nghiệm, thiết kế giao diện và xây dựng design system cho sản phẩm số.', icon: PenTool },
  { title: 'THIẾT KẾ WEBSITE', desc: 'Website doanh nghiệp, thương hiệu, landing page với thiết kế riêng biệt cho từng dự án.', icon: Globe },
  { title: 'CREATIVE DEV', desc: 'Phát triển frontend với chuyển động điện ảnh, interaction phức tạp và trải nghiệm cuộn trang.', icon: Code2 },
  { title: 'E-COMMERCE', desc: 'Cửa hàng trực tuyến với trải nghiệm mua sắm tùy biến, tối ưu chuyển đổi.', icon: ShoppingBag },
  { title: 'DIGITAL PRODUCT', desc: 'Dashboard, SaaS, booking system và các sản phẩm web phức tạp.', icon: BarChart3 },
  { title: '3D / WEBGL', desc: 'Mô phỏng 3D thời gian thực, product configurator và trải nghiệm không gian trên trình duyệt.', icon: Boxes },
  { title: 'MOTION DESIGN', desc: 'Biên đạo chuyển động, micro-interaction và âm thanh tương tác cho trải nghiệm số.', icon: Sparkles },
];

export const Services: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });

  // Calculate positions for radial layout (desktop)
  const getRadialPosition = (index: number, total: number) => {
    const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
    const radiusX = 42; // % from center
    const radiusY = 40;
    return {
      left: `${50 + radiusX * Math.cos(angle)}%`,
      top: `${50 + radiusY * Math.sin(angle)}%`,
    };
  };

  const activeService = hoveredIdx !== null ? services[hoveredIdx] : null;

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-bg)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="stark-container">
        {/* Heading — Blur scale dissolve (unique: starts larger) */}
        <div style={{ marginBottom: 'clamp(3rem, 5vw, 4.5rem)' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: 'var(--color-text-main)',
              textTransform: 'uppercase',
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'scale(1) translateY(0)' : 'scale(1.08) translateY(20px)',
              filter: isInView ? 'blur(0px)' : 'blur(6px)',
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), filter 0.7s ease',
              transformOrigin: 'left top',
            }}
          >
            DỊCH VỤ CHUYÊN SÂU
            <br />
            <span style={{ color: 'var(--color-accent)' }}>&amp; NĂNG LỰC TRIỂN KHAI.</span>
          </h2>
        </div>

        {/* Radial layout — Desktop only (unique to this section) */}
        <div className="services-radial-wrapper">
          <style>{`
            .services-radial-container {
              display: none;
            }
            .services-mobile-scroll {
              display: flex;
            }
            @media (min-width: 900px) {
              .services-radial-container {
                display: block;
              }
              .services-mobile-scroll {
                display: none !important;
              }
            }
          `}</style>

          {/* Desktop: Radial orbital layout */}
          <div
            className="services-radial-container"
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '900px',
              margin: '0 auto',
              aspectRatio: '1 / 0.85',
            }}
          >
            {/* Center hub */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                zIndex: 10,
                width: '220px',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {activeService ? (
                // Show description of hovered service
                <div
                  style={{
                    opacity: 1,
                    transition: 'opacity 0.3s ease',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      color: 'var(--color-accent)',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      display: 'block',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {activeService.title}
                  </span>
                  <p
                    style={{
                      fontSize: '0.825rem',
                      color: 'var(--color-text-muted)',
                      lineHeight: 1.55,
                      margin: 0,
                    }}
                  >
                    {activeService.desc}
                  </p>
                </div>
              ) : (
                // Default center label
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: 'var(--color-text-subtle)',
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                    }}
                  >
                    NĂNG LỰC CỐT LÕI
                  </span>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2rem',
                      fontWeight: 800,
                      color: 'var(--color-text-main)',
                      lineHeight: 1,
                      marginTop: '0.25rem',
                    }}
                  >
                    08
                  </div>
                </div>
              )}
            </div>

            {/* Orbital service nodes */}
            {services.map((service, idx) => {
              const pos = getRadialPosition(idx, services.length);
              const isActive = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && !isActive;
              const IconComp = service.icon;

              // Calculate orbit-in starting position (further out)
              const angle = (idx / services.length) * 2 * Math.PI - Math.PI / 2;
              const startX = 50 + 65 * Math.cos(angle);
              const startY = 50 + 60 * Math.sin(angle);

              return (
                <div
                  key={service.title}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{
                    position: 'absolute',
                    left: isInView ? pos.left : `${startX}%`,
                    top: isInView ? pos.top : `${startY}%`,
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'default',
                    opacity: isInView ? (isDimmed ? 0.3 : 1) : 0,
                    transition: `left 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.08 + idx * 0.06}s, top 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.08 + idx * 0.06}s, opacity 0.4s ease, transform 0.3s ease`,
                    zIndex: isActive ? 20 : 5,
                  }}
                >
                  {/* Icon circle */}
                  <div
                    style={{
                      width: isActive ? '52px' : '44px',
                      height: isActive ? '52px' : '44px',
                      borderRadius: '50%',
                      backgroundColor: isActive ? 'var(--color-accent)' : 'var(--color-card)',
                      border: isActive ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      boxShadow: isActive
                        ? '0 8px 25px rgba(49, 92, 255, 0.3)'
                        : '0 2px 8px rgba(0, 0, 0, 0.04)',
                    }}
                  >
                    <IconComp
                      size={isActive ? 20 : 17}
                      color={isActive ? '#FFFFFF' : 'var(--color-text-muted)'}
                      style={{ transition: 'all 0.3s ease' }}
                    />
                  </div>

                  {/* Label */}
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      color: isActive ? 'var(--color-accent)' : 'var(--color-text-main)',
                      letterSpacing: '0.02em',
                      textAlign: 'center',
                      whiteSpace: 'nowrap',
                      transition: 'color 0.3s ease',
                    }}
                  >
                    {service.title}
                  </span>
                </div>
              );
            })}

            {/* Subtle connecting ring */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '72%',
                aspectRatio: '1 / 0.85',
                borderRadius: '50%',
                border: '1px dashed rgba(20, 20, 22, 0.06)',
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* Mobile: Horizontal scrollable chips */}
          <div
            className="services-mobile-scroll"
            style={{
              overflowX: 'auto',
              gap: '0.75rem',
              paddingBottom: '1rem',
              scrollbarWidth: 'none',
            }}
          >
            <style>{`
              .services-mobile-scroll::-webkit-scrollbar { display: none; }
            `}</style>
            {services.map((service, idx) => {
              const IconComp = service.icon;
              return (
                <div
                  key={service.title}
                  style={{
                    flexShrink: 0,
                    backgroundColor: 'var(--color-card)',
                    borderRadius: '10px',
                    padding: '1rem 1.25rem',
                    border: '1px solid var(--color-border)',
                    width: '240px',
                    opacity: isInView ? 1 : 0,
                    transform: isInView ? 'translateY(0)' : 'translateY(20px)',
                    transition: `opacity 0.5s ease ${0.05 + idx * 0.04}s, transform 0.5s ease ${0.05 + idx * 0.04}s`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
                    <IconComp size={15} color="var(--color-accent)" />
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        color: 'var(--color-text-main)',
                      }}
                    >
                      {service.title}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', lineHeight: 1.5, margin: 0 }}>
                    {service.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
