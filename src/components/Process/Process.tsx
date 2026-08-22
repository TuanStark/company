import React, { useRef } from 'react';
import { useInView } from 'framer-motion';

const steps = [
  {
    title: 'NGHIÊN CỨU & KHÁM PHÁ',
    desc: 'Phân tích sâu thương hiệu, đối thủ và người dùng. Xác định mục tiêu kinh doanh, KPI và phạm vi dự án.',
    tag: 'DISCOVER',
    duration: '1-2 Tuần',
    accent: '#315CFF',
  },
  {
    title: 'CHIẾN LƯỢC & KIẾN TRÚC',
    desc: 'Xây dựng chiến lược nội dung, kiến trúc thông tin, user flow và wireframe cho trải nghiệm tối ưu.',
    tag: 'STRATEGY',
    duration: '1-2 Tuần',
    accent: '#8B5CF6',
  },
  {
    title: 'THIẾT KẾ SÁNG TẠO',
    desc: 'Moodboard, art direction, high-fidelity mockup. Thiết kế tập trung vào chuyển đổi, thẩm mỹ và nhận diện.',
    tag: 'DESIGN',
    duration: '2-3 Tuần',
    accent: '#EC4899',
  },
  {
    title: 'LẬP TRÌNH & TÍCH HỢP',
    desc: 'Frontend / backend engineering. Code sạch, responsive, animation mượt và tích hợp CMS/API theo yêu cầu.',
    tag: 'DEVELOP',
    duration: '3-4 Tuần',
    accent: '#10B981',
  },
  {
    title: 'KIỂM THỬ & TỐI ƯU',
    desc: 'Cross-browser testing, performance audit, Lighthouse, SEO kỹ thuật và bảo mật. Mọi thứ phải hoàn hảo.',
    tag: 'QA & OPTIMIZE',
    duration: '1 Tuần',
    accent: '#F59E0B',
  },
  {
    title: 'BÀNG GIAO & HỖ TRỢ',
    desc: 'Đào tạo sử dụng, bàn giao tài liệu kỹ thuật. Bảo hành 12 tháng, hỗ trợ kỹ thuật trọn đời.',
    tag: 'LAUNCH',
    duration: 'Liên tục',
    accent: '#EF4444',
  },
];

export const Process: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.1 });

  return (
    <section
      id="process"
      ref={sectionRef}
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-bg)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="stark-container">
        {/* Heading — Underline draw (unique to this section) */}
        <div style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              textTransform: 'uppercase',
              color: 'var(--color-text-main)',
              display: 'inline-block',
              position: 'relative',
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(15px)',
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            QUY TRÌNH
            <br />
            6 GIAI ĐOẠN MINH BẠCH.
            {/* Animated underline draw */}
            <span
              style={{
                position: 'absolute',
                bottom: '-6px',
                left: 0,
                height: '4px',
                borderRadius: '2px',
                backgroundColor: 'var(--color-accent)',
                width: isInView ? '120px' : '0px',
                transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
              }}
            />
          </h2>
        </div>

        {/* Timeline — Vertical zigzag with connecting line (unique to this section) */}
        <div
          style={{
            position: 'relative',
            maxWidth: '900px',
            margin: '0 auto',
          }}
        >
          {/* Vertical connecting line — stroke draw animation */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              width: '2px',
              height: isInView ? '100%' : '0%',
              backgroundColor: 'rgba(20, 20, 22, 0.07)',
              transform: 'translateX(-50%)',
              transition: 'height 2s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
            }}
          />

          {/* Mobile: line on left side */}
          <style>{`
            @media (max-width: 768px) {
              .process-timeline-line { left: 20px !important; transform: none !important; }
              .process-node { margin-left: 50px !important; }
              .process-dot { left: 20px !important; transform: translateX(-50%) !important; }
              .process-node-wrapper { flex-direction: column !important; }
            }
          `}</style>

          {/* Timeline nodes */}
          {steps.map((step, idx) => {
            const isLeft = idx % 2 === 0;

            return (
              <div
                key={step.tag}
                className="process-node-wrapper"
                style={{
                  display: 'flex',
                  justifyContent: isLeft ? 'flex-start' : 'flex-end',
                  position: 'relative',
                  marginBottom: idx < steps.length - 1 ? 'clamp(2rem, 4vw, 3.5rem)' : 0,
                }}
              >
                {/* Center dot — elastic pop-in */}
                <div
                  className="process-dot"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '20px',
                    transform: `translateX(-50%) scale(${isInView ? 1 : 0})`,
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    backgroundColor: step.accent,
                    border: '3px solid var(--color-bg)',
                    boxShadow: `0 0 0 2px ${step.accent}30`,
                    zIndex: 5,
                    transition: `transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.3 + idx * 0.12}s`,
                  }}
                />

                {/* Content card — offset left/right */}
                <div
                  className="process-node"
                  style={{
                    width: '43%',
                    padding: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                    backgroundColor: 'var(--color-card)',
                    borderRadius: '10px',
                    border: '1px solid var(--color-border)',
                    opacity: isInView ? 1 : 0,
                    transform: isInView
                      ? 'scale(1) translateY(0)'
                      : `scale(0) translateY(15px)`,
                    transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + idx * 0.1}s, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.2 + idx * 0.1}s`,
                  }}
                >
                  {/* Step number — stamp effect */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                        fontWeight: 800,
                        color: `${step.accent}18`,
                        lineHeight: 1,
                        transform: isInView ? 'scale(1) rotate(0deg)' : 'scale(2.5) rotate(15deg)',
                        display: 'inline-block',
                        transition: `transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.4 + idx * 0.1}s`,
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.6rem',
                        fontWeight: 700,
                        color: step.accent,
                        padding: '2px 8px',
                        backgroundColor: `${step.accent}0C`,
                        borderRadius: '4px',
                        letterSpacing: '0.06em',
                      }}
                    >
                      {step.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1rem',
                      fontWeight: 700,
                      letterSpacing: '-0.01em',
                      color: 'var(--color-text-main)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: '0.825rem',
                      color: 'var(--color-text-muted)',
                      lineHeight: 1.55,
                      margin: '0 0 0.75rem 0',
                    }}
                  >
                    {step.desc}
                  </p>

                  {/* Duration label */}
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      color: 'var(--color-text-subtle)',
                      fontWeight: 600,
                    }}
                  >
                    {step.duration}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
