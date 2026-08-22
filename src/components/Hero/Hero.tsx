import React from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, ArrowDown, ShieldCheck, Zap, Smartphone } from 'lucide-react';
import { HeroObject } from './HeroObject';
import { sound } from '../../utils/sound';
import { useMagneticHover } from '../../hooks/useScrollReveal';

interface HeroProps {
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork }) => {
  const contentRef = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(contentRef, { amount: 0.2 });
  const magnetic = useMagneticHover();

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: '680px',
        maxHeight: '1080px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: 'clamp(5.5rem, 11vh, 7.5rem)',
        paddingBottom: 'clamp(1.25rem, 2.5vh, 2rem)',
        backgroundColor: '#0A0B10',
        color: '#F4F4F6',
        overflow: 'hidden',
      }}
    >
      {/* 3D Web Studio Workspace Visual & Glowing Ambient Flares */}
      <HeroObject />

      {/* Main Content */}
      <div
        className="stark-container"
        ref={contentRef}
        style={{
          position: 'relative',
          zIndex: 10,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div style={{ maxWidth: '680px', pointerEvents: 'auto' }}>
          {/* Status Indicator — slide in from left */}
          <div
            style={{
              marginBottom: '1.5rem',
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateX(0)' : 'translateX(-30px)',
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: '#E2E8F0',
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                padding: '6px 14px',
                borderRadius: '100px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                letterSpacing: '0.02em',
                backdropFilter: 'blur(12px)',
              }}
            >
              <span style={{ width: '7px', height: '7px', backgroundColor: '#10B981', borderRadius: '50%', boxShadow: '0 0 8px #10B981' }} />
              <span>SẴN SÀNG TIẾP NHẬN DỰ ÁN MỚI · Q3/2026</span>
            </div>
          </div>

          {/* Headline — Split text reveal (line by line) */}
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5.8vw, 5.2rem)',
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: '-0.04em',
              textTransform: 'uppercase',
              color: '#FFFFFF',
              marginBottom: '1.5rem',
            }}
          >
            <span className="split-line">
              <span
                className={`split-line-inner${isInView ? ' is-visible' : ''}`}
                style={{ transitionDelay: '0.15s' }}
              >
                KIẾN TẠO SẢN PHẨM SỐ
              </span>
            </span>
            <span className="split-line">
              <span
                className={`split-line-inner${isInView ? ' is-visible' : ''}`}
                style={{ transitionDelay: '0.28s' }}
              >
                & TRẢI NGHIỆM ĐẲNG CẤP.
              </span>
            </span>
          </h1>

          {/* Description — Blur dissolve */}
          <p
            style={{
              fontSize: 'clamp(1rem, 1.35vw, 1.15rem)',
              lineHeight: 1.65,
              color: '#94A3B8',
              fontWeight: 400,
              maxWidth: '580px',
              marginBottom: '2.25rem',
              opacity: isInView ? 1 : 0,
              filter: isInView ? 'blur(0px)' : 'blur(8px)',
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.4s, filter 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.4s, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
            }}
          >
            Studio thiết kế UI/UX độc bản, phát triển web app hiệu năng cao và 3D tương tác dành cho các thương hiệu và nhà sáng lập mong muốn tạo dấu ấn khác biệt.
          </p>

          {/* CTAs — Spring scale entrance */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '2rem',
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'scale(1) translateY(0)' : 'scale(0.85) translateY(15px)',
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.55s, transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.55s',
            }}
          >
            <motion.a
              ref={magnetic.ref as React.RefObject<HTMLAnchorElement>}
              href="https://zalo.me/0845663357"
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playClick()}
              className="btn-primary interactive"
              data-cursor="NHẮN ZALO"
              style={{
                padding: '14px 30px',
                backgroundColor: 'var(--color-accent)',
                color: '#FFFFFF',
                boxShadow: '0 8px 25px rgba(49, 92, 255, 0.35)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                x: magnetic.magneticStyle.x,
                y: magnetic.magneticStyle.y,
              }}
              {...magnetic.handlers}
            >
              <span>BẮT ĐẦU QUA ZALO</span>
              <ArrowUpRight size={16} />
            </motion.a>

            <button
              onClick={() => { sound.playClick(); onExploreWork(); }}
              className="btn-secondary interactive"
              style={{
                padding: '13px 26px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(10px)',
                color: '#FFFFFF',
                borderColor: 'rgba(255, 255, 255, 0.15)',
              }}
            >
              <span>KHÁM PHÁ DỰ ÁN</span>
              <ArrowDown size={15} color="#94A3B8" />
            </button>
          </div>

          {/* Inline Trust Badges — Stagger horizontal slide-in */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.25rem',
              alignItems: 'center',
              fontFamily: 'var(--font-body)',
              fontSize: '0.785rem',
              color: '#94A3B8',
            }}
          >
            {[
              { icon: <Zap size={14} color="#60A5FA" />, text: 'Tốc độ tải 99+ Lighthouse' },
              { icon: <ShieldCheck size={14} color="#60A5FA" />, text: 'Bảo hành 5 năm & trọn đời' },
              { icon: <Smartphone size={14} color="#60A5FA" />, text: 'Responsive 100% Mobile' },
            ].map((badge, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  opacity: isInView ? 1 : 0,
                  transform: isInView ? 'translateX(0)' : 'translateX(-25px)',
                  transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.7 + idx * 0.1}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.7 + idx * 0.1}s`,
                }}
              >
                {badge.icon}
                <span>{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="stark-container" style={{ position: 'relative', zIndex: 10 }}>
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '1rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.725rem',
            color: '#64748B',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--color-accent)', borderRadius: '50%', boxShadow: '0 0 8px var(--color-accent)' }} />
            <span>THIẾT KẾ WEB × LẬP TRÌNH REACT / NEXT.JS × TỐI ƯU CHUYỂN ĐỔI</span>
          </div>

          <button
            onClick={() => { sound.playClick(); onExploreWork(); }}
            className="interactive"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: '#94A3B8',
              fontFamily: 'inherit',
              fontSize: 'inherit',
              padding: 0,
            }}
          >
            <span>CUỘN ĐỂ KHÁM PHÁ</span>
            <ArrowDown size={13} color="#60A5FA" />
          </button>
        </div>
      </div>
    </section>
  );
};
