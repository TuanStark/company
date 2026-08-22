import React, { useState, useRef } from 'react';
import { useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const differences = [
  {
    title: 'TƯ DUY THIẾT KẾ',
    desc: 'Mọi quyết định thiết kế đều dựa trên lý do xác đáng — không phải vì nó đẹp, mà vì nó đúng.',
  },
  {
    title: 'TRẢI NGHIỆM TƯƠNG TÁC',
    desc: 'Chuyển động, phản hồi xúc giác và nhịp điệu tương tác được thiết kế có chủ đích — không phải animation cho vui.',
  },
  {
    title: 'CÔNG NGHỆ ĐÚNG ĐẮN',
    desc: 'Chúng tôi chọn công nghệ dựa trên bài toán kinh doanh của bạn — không phải vì công nghệ mới hay trending.',
  },
  {
    title: 'HIỆU NĂNG THỰC SỰ',
    desc: 'Tốc độ tải trang, điểm Lighthouse, FPS render — mọi thứ được đo lường, không phải hứa suông.',
  },
  {
    title: 'CHI TIẾT TẠO KHÁC BIỆT',
    desc: 'Từ hover state, thanh cuộn, đến phông chữ tiếng Việt — chúng tôi chăm chút những thứ người khác bỏ qua.',
  },
];

export const WhyUs: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { amount: 0.3 });
  const isListInView = useInView(listRef, { amount: 0.1 });

  return (
    <section
      id="why-us"
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-dark)',
        color: '#F4F3EF',
        borderTop: '1px solid var(--color-border-dark)',
      }}
    >
      <div className="stark-container">
        {/* Header — Clip reveal */}
        <div
          ref={headerRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            alignItems: 'end',
            marginBottom: 'clamp(3rem, 5vw, 4.5rem)',
            borderBottom: '1px solid rgba(244, 243, 239, 0.08)',
            paddingBottom: '2rem',
          }}
        >
          <div>
            <h2
              className={`clip-reveal${isHeaderInView ? ' is-visible' : ''}`}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: '#F4F3EF',
                textTransform: 'uppercase',
              }}
            >
              KHÔNG CHỈ ĐẸP.
              <br />
              <span style={{ color: 'var(--color-accent)' }}>PHẢI CÓ MỤC ĐÍCH.</span>
            </h2>
          </div>
          <p
            style={{
              color: '#94A3B8',
              fontSize: '1rem',
              lineHeight: 1.65,
              maxWidth: '480px',
              opacity: isHeaderInView ? 1 : 0,
              filter: isHeaderInView ? 'blur(0px)' : 'blur(6px)',
              transform: isHeaderInView ? 'translateY(0)' : 'translateY(15px)',
              transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s, filter 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
            }}
          >
            Nhiều website đẹp nhưng không hiệu quả. Chúng tôi tin rằng thiết kế tốt
            phải giải quyết bài toán kinh doanh — không chỉ để ngắm.
          </p>
        </div>

        {/* Differences List — Alternating slide (odd from left, even from right) */}
        <div ref={listRef} style={{ display: 'flex', flexDirection: 'column' }}>
          {differences.map((diff, idx) => {
            const isHovered = hoveredIdx === idx;
            const isOdd = idx % 2 === 0;
            return (
              <div
                key={diff.title}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '1.5rem',
                  padding: 'clamp(1.25rem, 2vw, 1.75rem) 0',
                  borderBottom: '1px solid rgba(244, 243, 239, 0.06)',
                  cursor: 'default',
                  transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: isListInView
                    ? (isHovered ? 'translateX(8px)' : 'translateX(0)')
                    : (isOdd ? 'translateX(-50px)' : 'translateX(50px)'),
                  opacity: isListInView ? 1 : 0,
                  transitionDelay: isListInView ? `${0.1 + idx * 0.08}s` : '0s',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: isHovered ? 'var(--color-accent)' : '#64748B',
                    fontWeight: 600,
                    transition: 'color 0.3s ease',
                    minWidth: '32px',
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
                    color: isHovered ? '#FFFFFF' : '#CCCCCC',
                    transition: 'color 0.3s ease',
                    margin: 0,
                    flex: 1,
                    minWidth: '220px',
                  }}
                >
                  {diff.title}
                </h3>
                <p
                  style={{
                    flex: 1,
                    minWidth: '250px',
                    maxWidth: '450px',
                    fontSize: '0.9rem',
                    color: '#94A3B8',
                    lineHeight: 1.55,
                    margin: 0,
                  }}
                >
                  {diff.desc}
                </p>
                <ArrowUpRight
                  size={18}
                  color={isHovered ? 'var(--color-accent)' : '#555555'}
                  style={{ transition: 'color 0.3s ease', flexShrink: 0 }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
