import React, { useRef } from 'react';
import { useInView } from 'framer-motion';

export const Philosophy: React.FC = () => {
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isHeadingInView = useInView(headingRef, { amount: 0.3 });
  const isGridInView = useInView(gridRef, { amount: 0.2 });

  return (
    <section
      id="philosophy"
      style={{
        paddingTop: 'clamp(6rem, 14vh, 10rem)',
        paddingBottom: 'clamp(6rem, 14vh, 10rem)',
        backgroundColor: '#111111',
        color: '#F3F3EF',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Graphic Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(243, 243, 239, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(243, 243, 239, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
          pointerEvents: 'none',
        }}
      />

      <div className="stark-container" style={{ position: 'relative', zIndex: 10 }}>
        
        {/* Section Tag */}
        <div style={{ marginBottom: '3rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--color-accent)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              opacity: isHeadingInView ? 1 : 0,
              transform: isHeadingInView ? 'translateX(0)' : 'translateX(-20px)',
              transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
            }}
          >
            <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--color-accent)', borderRadius: '50%' }} />
            03 — TRIẾT LÝ THIẾT KẾ
          </span>
        </div>

        {/* Huge Editorial Statement — Split text reveal */}
        <div ref={headingRef} style={{ marginBottom: '4rem' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 5.8vw, 5.5rem)',
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              textTransform: 'uppercase',
              color: '#F3F3EF',
            }}
          >
            <span className="split-line">
              <span
                className={`split-line-inner${isHeadingInView ? ' is-visible' : ''}`}
                style={{ transitionDelay: '0.1s' }}
              >
                CHÚNG TÔI KHÔNG THIẾT KẾ
              </span>
            </span>
            <span className="split-line">
              <span
                className={`split-line-inner${isHeadingInView ? ' is-visible' : ''}`}
                style={{ transitionDelay: '0.22s', color: '#555555' }}
              >
                ĐỂ GÂY CHÚ Ý.
              </span>
            </span>
            <span className="split-line">
              <span
                className={`split-line-inner${isHeadingInView ? ' is-visible' : ''}`}
                style={{ transitionDelay: '0.34s' }}
              >
                CHÚNG TÔI THIẾT KẾ
              </span>
            </span>
            <span className="split-line">
              <span
                className={`split-line-inner${isHeadingInView ? ' is-visible' : ''}`}
                style={{ transitionDelay: '0.46s', color: 'var(--color-accent)' }}
              >
                ĐỂ TẠO TÁC ĐỘNG.
              </span>
            </span>
          </h2>
        </div>

        {/* Core Principles Grid — Staggered entrance */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2.5rem',
            borderTop: '1px solid rgba(243, 243, 239, 0.12)',
            paddingTop: '3rem',
          }}
        >
          {[
            {
              num: '01',
              title: 'THIẾT KẾ CÓ CHỦ ĐÍCH',
              text: 'Mỗi tương tác đều phải có lý do. Chúng tôi loại bỏ các chi tiết trang trí rườm rà vô nghĩa để tôn vinh khoảng trắng có chủ đích, typography điêu khắc và phân cấp thị giác nghiêm cẩn.',
            },
            {
              num: '02',
              title: 'HÌNH ẢNH TRUYỀN TẢI THÔNG ĐIỆP',
              text: 'Mỗi hình ảnh đều phải truyền tải ý niệm. 3D thời gian thực, hiệu ứng ánh sáng shader và vi chuyển động chỉ tồn tại để làm rõ giá trị cốt lõi và đắm chìm người xem.',
            },
            {
              num: '03',
              title: 'CODE PHỤC VỤ TRẢI NGHIỆM',
              text: 'Mỗi dòng code đều phải phục vụ cảm giác người dùng. Nhịp chuyển động dưới 16ms, kiến trúc TypeScript mô-đun tinh gọn và sự mượt mà không khoan nhượng trên mọi thiết bị.',
            },
          ].map((principle, idx) => (
            <div
              key={principle.num}
              style={{
                opacity: isGridInView ? 1 : 0,
                transform: isGridInView ? 'translateY(0)' : 'translateY(35px)',
                transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + idx * 0.15}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + idx * 0.15}s`,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  color: 'var(--color-accent)',
                  fontWeight: 600,
                  display: 'block',
                  marginBottom: '1rem',
                }}
              >
                {principle.num} // NGUYÊN TẮC
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.2rem',
                  fontWeight: 700,
                  color: '#F3F3EF',
                  marginBottom: '0.75rem',
                  letterSpacing: '0.01em',
                }}
              >
                {principle.title}
              </h3>
              <p
                style={{
                  color: '#888888',
                  fontSize: '0.9375rem',
                  lineHeight: 1.65,
                }}
              >
                {principle.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
