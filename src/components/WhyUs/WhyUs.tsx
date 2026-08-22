import React, { useState, useRef } from 'react';
import { useInView } from 'framer-motion';
import { useVerticalClipReveal, useAccordionItem } from '../../hooks/useScrollReveal';
import { ChevronRight } from 'lucide-react';

const differences = [
  {
    title: 'TƯ DUY THIẾT KẾ',
    desc: 'Mọi quyết định thiết kế đều dựa trên lý do xác đáng — không phải vì nó đẹp, mà vì nó đúng. Chúng tôi đặt câu hỏi "Tại sao?" trước mọi pixel, mọi khoảng cách, mọi lựa chọn typography.',
    strength: 95,
  },
  {
    title: 'TRẢI NGHIỆM TƯƠNG TÁC',
    desc: 'Chuyển động, phản hồi xúc giác và nhịp điệu tương tác được thiết kế có chủ đích — không phải animation cho vui. Mỗi micro-interaction đều phục vụ trải nghiệm người dùng.',
    strength: 90,
  },
  {
    title: 'CÔNG NGHỆ ĐÚNG ĐẮN',
    desc: 'Chúng tôi chọn công nghệ dựa trên bài toán kinh doanh của bạn — không phải vì công nghệ mới hay trending. React, Next.js, Three.js — mỗi công cụ được chọn vì lý do cụ thể.',
    strength: 88,
  },
  {
    title: 'HIỆU NĂNG THỰC SỰ',
    desc: 'Tốc độ tải trang, điểm Lighthouse, FPS render — mọi thứ được đo lường, không phải hứa suông. Cam kết tối thiểu Lighthouse 95+ cho mọi dự án.',
    strength: 98,
  },
  {
    title: 'CHI TIẾT TẠO KHÁC BIỆT',
    desc: 'Từ hover state, thanh cuộn, đến phông chữ tiếng Việt — chúng tôi chăm chút những thứ người khác bỏ qua. Vì chất lượng nằm trong chi tiết.',
    strength: 92,
  },
];

// Individual accordion item with its own state
const AccordionRow: React.FC<{
  item: typeof differences[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  isListInView: boolean;
}> = ({ item, index, isOpen, onToggle, isListInView }) => {
  const accordion = useAccordionItem(isOpen);

  return (
    <div
      style={{
        borderBottom: '1px solid rgba(244, 243, 239, 0.06)',
        opacity: isListInView ? 1 : 0,
        transform: isListInView ? 'translateX(0)' : 'translateX(40px)',
        transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + index * 0.08}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + index * 0.08}s`,
      }}
    >
      {/* Clickable header row */}
      <button
        onClick={onToggle}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '1.25rem',
          padding: 'clamp(1rem, 2vw, 1.5rem) 0',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          position: 'relative',
        }}
      >
        {/* Left accent bar — animates height when open */}
        <div
          style={{
            position: 'absolute',
            left: '-1px',
            top: isOpen ? '15%' : '50%',
            width: '3px',
            height: isOpen ? '70%' : '0%',
            backgroundColor: 'var(--color-accent)',
            borderRadius: '2px',
            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: isOpen ? '0 0 8px rgba(49, 92, 255, 0.4)' : 'none',
          }}
        />

        {/* Number */}
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: isOpen ? 'var(--color-accent)' : '#64748B',
            fontWeight: 600,
            transition: 'color 0.3s ease',
            minWidth: '28px',
            paddingLeft: '12px',
          }}
        >
          0{index + 1}
        </span>

        {/* Title */}
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: isOpen ? '#FFFFFF' : '#CCCCCC',
            transition: 'color 0.3s ease',
            margin: 0,
            flex: 1,
          }}
        >
          {item.title}
        </h3>

        {/* Chevron indicator */}
        <ChevronRight
          size={16}
          color={isOpen ? 'var(--color-accent)' : '#555555'}
          style={{
            transition: 'transform 0.3s ease, color 0.3s ease',
            transform: isOpen ? 'rotate(90deg)' : 'rotate(0deg)',
            flexShrink: 0,
          }}
        />
      </button>

      {/* Expandable content */}
      <div ref={accordion.contentRef} style={accordion.contentStyle}>
        <div style={{ paddingLeft: '52px', paddingBottom: '1.25rem', paddingRight: '1rem' }}>
          <p
            style={{
              fontSize: '0.875rem',
              color: '#94A3B8',
              lineHeight: 1.65,
              margin: '0 0 1rem 0',
              maxWidth: '500px',
            }}
          >
            {item.desc}
          </p>

          {/* Animated progress bar — unique visual element */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                flex: 1,
                height: '3px',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                borderRadius: '2px',
                overflow: 'hidden',
                maxWidth: '200px',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: isOpen ? `${item.strength}%` : '0%',
                  backgroundColor: 'var(--color-accent)',
                  borderRadius: '2px',
                  transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
                }}
              />
            </div>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                color: 'var(--color-accent)',
                fontWeight: 700,
                minWidth: '28px',
              }}
            >
              {item.strength}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const WhyUs: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const headingReveal = useVerticalClipReveal();
  const listRef = useRef<HTMLDivElement>(null);
  const isListInView = useInView(listRef, { amount: 0.1 });

  return (
    <section
      id="why-us"
      className="dot-grid-bg"
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-dark)',
        color: '#F4F3EF',
        borderTop: '1px solid var(--color-border-dark)',
        position: 'relative',
      }}
    >
      <div className="stark-container">
        {/* Asymmetric layout: Sticky heading left (1/3), Accordion right (2/3) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(280px, 1fr) minmax(320px, 2fr)',
            gap: 'clamp(2.5rem, 5vw, 5rem)',
            alignItems: 'start',
          }}
        >
          {/* Left: Sticky heading — Vertical clip reveal (unique to this section) */}
          <div style={{ position: 'sticky', top: '120px' }}>
            <h2
              ref={headingReveal.ref as React.RefObject<HTMLHeadingElement>}
              style={{
                ...headingReveal.style,
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: '#F4F3EF',
                textTransform: 'uppercase' as const,
                marginBottom: '1.5rem',
              }}
            >
              KHÔNG CHỈ ĐẸP.
              <br />
              <span style={{ color: 'var(--color-accent)' }}>PHẢI CÓ MỤC ĐÍCH.</span>
            </h2>

            <p
              style={{
                color: '#94A3B8',
                fontSize: '0.9375rem',
                lineHeight: 1.65,
                maxWidth: '360px',
                opacity: headingReveal.isInView ? 1 : 0,
                filter: headingReveal.isInView ? 'blur(0px)' : 'blur(6px)',
                transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s, filter 0.6s ease 0.3s',
              }}
            >
              Nhiều website đẹp nhưng không hiệu quả. Chúng tôi tin rằng thiết kế tốt
              phải giải quyết bài toán kinh doanh — không chỉ để ngắm.
            </p>
          </div>

          {/* Right: Accordion list — unique expand/collapse behavior */}
          <div ref={listRef}>
            {differences.map((diff, idx) => (
              <AccordionRow
                key={diff.title}
                item={diff}
                index={idx}
                isOpen={openIndex === idx}
                onToggle={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                isListInView={isListInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
