import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { sound } from '../../utils/sound';
import { useMagneticHover } from '../../hooks/useScrollReveal';

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const magnetic = useMagneticHover();

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        paddingTop: 'clamp(6rem, 14vh, 10.5rem)',
        paddingBottom: 'clamp(6rem, 14vh, 9.5rem)',
        backgroundColor: '#0D0D0D',
        color: '#F3F3EF',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(243, 243, 239, 0.08)',
      }}
    >
      {/* Subtle Radial Ambient Glow — Pulsing animation */}
      <div
        className="glow-pulse"
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px',
          height: '700px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(36, 87, 255, 0.09) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="stark-container" style={{ position: 'relative', zIndex: 10 }}>

        {/* Headline — Dramatic split-text reveal */}
        <div style={{ marginBottom: '3.5rem' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6.5vw, 6.2rem)',
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              textTransform: 'uppercase',
              color: '#F3F3EF',
              marginBottom: '1.5rem',
            }}
          >
            <span className="split-line">
              <span
                className={`split-line-inner${isInView ? ' is-visible' : ''}`}
                style={{ transitionDelay: '0.1s' }}
              >
                BẠN CÓ MỘT DỰ ÁN
              </span>
            </span>
            <span className="split-line">
              <span
                className={`split-line-inner${isInView ? ' is-visible' : ''}`}
                style={{
                  transitionDelay: '0.25s',
                  color: 'var(--color-accent)',
                }}
              >
                ĐÁNG ĐỂ XÂY DỰNG?
              </span>
            </span>
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.4vw, 1.25rem)',
              color: '#94A3B8',
              maxWidth: '620px',
              lineHeight: 1.6,
              fontWeight: 400,
              opacity: isInView ? 1 : 0,
              filter: isInView ? 'blur(0px)' : 'blur(8px)',
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s, filter 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
            }}
          >
            Hãy cùng nhau kiến tạo điều gì đó để mọi người luôn nhớ đến.
          </p>
        </div>

        {/* Conversion Action Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 'clamp(1rem, 2.5vw, 2rem)',
            marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
            paddingTop: 'clamp(1.75rem, 3vw, 3rem)',
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateY(0)' : 'translateY(25px)',
            transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.5s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.5s',
          }}
        >
          {/* Animated divider */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              height: '1px',
              backgroundColor: 'rgba(243, 243, 239, 0.12)',
              width: isInView ? '100%' : '0%',
              transition: 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
            }}
          />

          <motion.a
            ref={magnetic.ref as React.RefObject<HTMLAnchorElement>}
            href="https://zalo.me/0845663357"
            target="_blank"
            rel="noreferrer"
            onClick={() => sound.playClick()}
            className="btn-primary interactive"
            data-cursor="NHẮN ZALO"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: '#FFFFFF',
              padding: 'clamp(13px, 2vw, 16px) clamp(22px, 3vw, 36px)',
              fontSize: 'clamp(0.8125rem, 1.5vw, 0.875rem)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              x: magnetic.magneticStyle.x,
              y: magnetic.magneticStyle.y,
            }}
            {...magnetic.handlers}
          >
            <span>BẮT ĐẦU DỰ ÁN QUA ZALO</span>
            <ArrowUpRight size={18} />
          </motion.a>

          <a
            href="https://zalo.me/0845663357"
            target="_blank"
            rel="noreferrer"
            className="interactive"
            data-cursor="NHẮN ZALO"
            style={{
              color: '#F3F3EF',
              fontSize: 'clamp(0.925rem, 2vw, 1.45rem)',
              fontWeight: 600,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'color 0.25s ease',
            }}
            onMouseOver={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--color-accent)')}
            onMouseOut={(e) => ((e.currentTarget as HTMLElement).style.color = '#F3F3EF')}
          >
            <MessageCircle size={20} color="var(--color-accent)" />
            <span>NHẮN ZALO: 0845.663.357 (24/7)</span>
          </a>
        </div>

        {/* Availability Footer Note */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: '#888888',
            opacity: isInView ? 1 : 0,
            transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.7s',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-accent)',
                boxShadow: '0 0 10px var(--color-accent)',
              }}
            />
            <span>HIỆN ĐANG NHẬN CÁC DỰ ÁN TUYỂN CHỌN TRONG & NGOÀI NƯỚC</span>
          </div>

          <span>CHU KỲ THỰC HIỆN TIÊU CHUẨN: 6 — 12 TUẦN</span>
        </div>
      </div>
    </section>
  );
};
