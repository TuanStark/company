import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import { useRotateReveal, useTiltCard, useFanOutEntrance } from '../../hooks/useScrollReveal';
import { Monitor, ShoppingBag, BarChart3, Settings, Boxes } from 'lucide-react';

const needs = [
  {
    id: 'corporate',
    title: 'WEBSITE DOANH NGHIỆP',
    desc: 'Xây dựng hình ảnh thương hiệu chuyên nghiệp trên môi trường số. Thiết kế riêng biệt, chuẩn SEO và tối ưu chuyển đổi.',
    tags: ['Giới thiệu', 'Dịch vụ', 'Thương hiệu'],
    icon: Monitor,
    accent: '#315CFF',
  },
  {
    id: 'ecommerce',
    title: 'E-COMMERCE',
    desc: 'Biến sản phẩm thành trải nghiệm mua sắm khác biệt. Giỏ hàng, thanh toán tự động, quản lý kho thông minh.',
    tags: ['Bán hàng', 'Giỏ hàng', 'Thanh toán'],
    icon: ShoppingBag,
    accent: '#10B981',
  },
  {
    id: 'product',
    title: 'SẢN PHẨM SỐ',
    desc: 'Thiết kế và phát triển dashboard, SaaS, platform với trải nghiệm dữ liệu trực quan.',
    tags: ['Dashboard', 'SaaS', 'Platform'],
    icon: BarChart3,
    accent: '#8B5CF6',
  },
  {
    id: 'webapp',
    title: 'WEB APPLICATION',
    desc: 'Xây dựng hệ thống web theo nhu cầu vận hành: quản lý, booking, CRM với logic nghiệp vụ riêng.',
    tags: ['Quản lý', 'Booking', 'CRM'],
    icon: Settings,
    accent: '#F59E0B',
  },
  {
    id: 'interactive',
    title: 'TRẢI NGHIỆM TƯƠNG TÁC',
    desc: '3D, WebGL, motion và những trải nghiệm web mang tính trình diễn vượt giới hạn trình duyệt.',
    tags: ['3D', 'WebGL', 'Motion'],
    icon: Boxes,
    accent: '#EC4899',
  },
];

// Individual tilt card component
const TiltCard: React.FC<{
  need: typeof needs[0];
  index: number;
  isInView: boolean;
}> = ({ need, index, isInView }) => {
  const tilt = useTiltCard();
  const fan = useFanOutEntrance(index, needs.length, isInView);
  const IconComp = need.icon;

  return (
    <div
      ref={tilt.ref}
      {...tilt.handlers}
      style={{
        ...fan.style,
        backgroundColor: 'var(--color-card)',
        borderRadius: '10px',
        padding: 'clamp(1.25rem, 2.5vw, 1.75rem)',
        border: '1px solid var(--color-border)',
        cursor: 'default',
        transition: `${fan.style.transition}, border-color 0.3s ease, box-shadow 0.3s ease`,
        willChange: 'transform',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = need.accent;
        (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 40px ${need.accent}15`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(20, 20, 22, 0.08)';
        (e.currentTarget as HTMLElement).style.boxShadow = 'none';
        tilt.handlers.onMouseLeave();
      }}
    >
      {/* Icon + Number */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            backgroundColor: `${need.accent}12`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <IconComp size={18} color={need.accent} />
        </div>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            color: need.accent,
            fontWeight: 700,
            letterSpacing: '0.08em',
          }}
        >
          0{index + 1}
        </span>
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.15rem',
          fontWeight: 700,
          letterSpacing: '-0.01em',
          color: 'var(--color-text-main)',
          marginBottom: '0.65rem',
        }}
      >
        {need.title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontSize: '0.85rem',
          color: 'var(--color-text-muted)',
          lineHeight: 1.55,
          margin: '0 0 1rem 0',
        }}
      >
        {need.desc}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
        {need.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.625rem',
              padding: '3px 8px',
              borderRadius: '4px',
              backgroundColor: `${need.accent}0A`,
              color: need.accent,
              fontWeight: 600,
              letterSpacing: '0.02em',
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export const CustomerNeeds: React.FC = () => {
  const headingReveal = useRotateReveal();
  const gridRef = useRef<HTMLDivElement>(null);
  const isGridInView = useInView(gridRef, { amount: 0.1 });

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
        {/* Header — Rotate reveal (unique to this section) */}
        <div style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
          <h2
            ref={headingReveal.ref as React.RefObject<HTMLHeadingElement>}
            style={{
              ...headingReveal.style,
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              color: 'var(--color-text-main)',
              textTransform: 'uppercase' as const,
            }}
          >
            BẠN ĐANG CẦN
            <br />
            <span style={{ color: 'var(--color-accent)' }}>KIẾN TẠO ĐIỀU GÌ?</span>
          </h2>
        </div>

        {/* Subheading — blur dissolve */}
        <p
          style={{
            fontSize: '1rem',
            color: 'var(--color-text-muted)',
            lineHeight: 1.65,
            maxWidth: '560px',
            marginBottom: 'clamp(2rem, 4vw, 3rem)',
            opacity: headingReveal.isInView ? 1 : 0,
            filter: headingReveal.isInView ? 'blur(0px)' : 'blur(6px)',
            transform: headingReveal.isInView ? 'translateY(0)' : 'translateY(15px)',
            transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, filter 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
          }}
        >
          Chọn loại hình dự án phù hợp. Mỗi giải pháp được thiết kế riêng biệt theo đặc thù ngành và mục tiêu kinh doanh.
        </p>

        {/* Card Grid — Fan-out stagger + 3D tilt (unique to this section) */}
        <div
          ref={gridRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))',
            gap: '1rem',
          }}
        >
          {needs.map((need, idx) => (
            <TiltCard
              key={need.id}
              need={need}
              index={idx}
              isInView={isGridInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
