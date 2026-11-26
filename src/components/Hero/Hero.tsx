import React from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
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
        minHeight: 'clamp(580px, 100dvh, 1080px)',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: 'clamp(5.5rem, 11vh, 8rem)',
        paddingBottom: 'clamp(1.25rem, 2.5vh, 2rem)',
        backgroundColor: '#0A0B10',
        color: '#F4F4F6',
        overflow: 'hidden',
      }}
    >
      {/* Interactive 3D Studio Showcase */}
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
        <div style={{ maxWidth: '580px', pointerEvents: 'auto' }}>
          {/* Headline — Split text reveal */}
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.35rem, 4.8vw, 4.4rem)',
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: '-0.03em',
              textTransform: 'uppercase',
              color: '#FFFFFF',
              marginBottom: '1.5rem',
            }}
          >
            <span className="split-line">
              <span
                className={`split-line-inner${isInView ? ' is-visible' : ''}`}
                style={{ transitionDelay: '0.12s' }}
              >
                THIẾT KẾ WEB &amp;
              </span>
            </span>
            <span className="split-line">
              <span
                className={`split-line-inner${isInView ? ' is-visible' : ''}`}
                style={{ transitionDelay: '0.24s' }}
              >
                SẢN PHẨM SỐ MANG
              </span>
            </span>
            <span className="split-line">
              <span
                className={`split-line-inner${isInView ? ' is-visible' : ''}`}
                style={{ transitionDelay: '0.36s', color: 'var(--color-accent)' }}
              >
                DẤU ẤN RIÊNG.
              </span>
            </span>
          </h1>

          {/* Description */}
          <p
            style={{
              fontSize: 'clamp(1rem, 1.3vw, 1.12rem)',
              lineHeight: 1.65,
              color: '#94A3B8',
              fontWeight: 400,
              maxWidth: '500px',
              marginBottom: '2.25rem',
              opacity: isInView ? 1 : 0,
              filter: isInView ? 'blur(0px)' : 'blur(8px)',
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
              transition:
                'opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.4s, filter 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.4s, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
            }}
          >
            Xưởng thiết kế UI/UX và lập trình web tại TP.HCM. Chúng tôi làm việc trực tiếp cùng
            bạn để tạo ra những trải nghiệm số rõ ràng, mượt mà và mang bản sắc riêng của thương hiệu.
          </p>

          {/* CTAs */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '1rem',
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'scale(1) translateY(0)' : 'scale(0.9) translateY(15px)',
              transition:
                'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.52s, transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.52s',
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
              <span>TRAO ĐỔI QUA ZALO</span>
              <ArrowUpRight size={16} />
            </motion.a>

            <button
              onClick={() => {
                sound.playClick();
                onExploreWork();
              }}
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
            <span
              style={{
                width: '6px',
                height: '6px',
                backgroundColor: 'var(--color-accent)',
                borderRadius: '50%',
              }}
            />
            <span>TP. HỒ CHÍ MINH · LÀM VIỆC TRỰC TIẾP 1–1 · BÀN GIAO 100% MÃ NGUỒN</span>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onExploreWork();
            }}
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
