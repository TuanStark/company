import React, { useRef } from 'react';
import { useInView } from 'framer-motion';

const steps = [
  {
    number: '01',
    name: 'TÌM HIỂU & PHÂN TÍCH',
    desc: 'Trao đổi chi tiết về mục tiêu kinh doanh, đối tượng người dùng và kỳ vọng. Phân tích đối thủ và thị trường.',
    duration: '3-5 ngày',
  },
  {
    number: '02',
    name: 'CHIẾN LƯỢC & KIẾN TRÚC',
    desc: 'Xác định chiến lược nội dung, kiến trúc thông tin và luồng chuyển đổi tối ưu.',
    duration: '3-5 ngày',
  },
  {
    number: '03',
    name: 'THIẾT KẾ',
    desc: 'Concept thị giác, UI screens, typography system và motion direction cho toàn bộ dự án.',
    duration: '1-3 tuần',
  },
  {
    number: '04',
    name: 'PHÁT TRIỂN',
    desc: 'Xây dựng frontend, tích hợp CMS/backend, triển khai animation và tối ưu hiệu năng.',
    duration: '2-6 tuần',
  },
  {
    number: '05',
    name: 'KIỂM THỬ & TỐI ƯU',
    desc: 'Cross-browser testing, responsive audit, Core Web Vitals optimization và SEO technical.',
    duration: '3-5 ngày',
  },
  {
    number: '06',
    name: 'BÀN GIAO & HỖ TRỢ',
    desc: 'Deploy production, bàn giao source code, tài liệu kỹ thuật và hỗ trợ sau ra mắt.',
    duration: '1-2 ngày',
  },
];

export const Process: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { amount: 0.3 });
  const isGridInView = useInView(gridRef, { amount: 0.1 });

  return (
    <section
      id="process"
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-bg-alt)',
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
              fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: 'var(--color-text-main)',
              textTransform: 'uppercase',
            }}
          >
            QUY TRÌNH THỰC THI
            <br />
            <span style={{ color: 'var(--color-accent)' }}>4 GIAI ĐOẠN MINH BẠCH.</span>
          </h2>
        </div>

        {/* Timeline — Sequential reveal with 3D perspective */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {steps.map((step, idx) => (
            <div
              key={step.number}
              style={{
                backgroundColor: 'var(--color-card)',
                borderRadius: '20px',
                padding: 'clamp(1.5rem, 3vw, 2.25rem)',
                border: '1px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem',
                transition: `border-color 0.3s ease, opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${0.15 + idx * 0.1}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${0.15 + idx * 0.1}s`,
                opacity: isGridInView ? 1 : 0,
                transform: isGridInView
                  ? 'perspective(1000px) rotateY(0deg) translateZ(0)'
                  : 'perspective(1000px) rotateY(6deg) translateZ(-30px)',
              }}
              onMouseOver={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-accent)';
              }}
              onMouseOut={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(20, 20, 22, 0.08)';
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--color-accent)',
                      fontWeight: 700,
                    }}
                  >
                    BƯỚC {step.number}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      padding: '4px 10px',
                      borderRadius: '100px',
                      backgroundColor: 'var(--color-bg)',
                      color: 'var(--color-text-muted)',
                      fontWeight: 600,
                    }}
                  >
                    {step.duration}
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    letterSpacing: '-0.01em',
                    marginBottom: '0.75rem',
                    color: 'var(--color-text-main)',
                  }}
                >
                  {step.name}
                </h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', lineHeight: 1.6, margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
