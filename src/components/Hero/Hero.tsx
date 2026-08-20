import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Eye } from 'lucide-react';
import { HeroObject } from './HeroObject';
import { sound } from '../../utils/sound';

interface HeroProps {
  onExploreWork: () => void;
  onOpenInquiry: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onOpenInquiry }) => {
  const [fps, setFps] = useState(60);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animId: number;

    const calcFps = (now: number) => {
      frameCount++;
      if (now - lastTime >= 1000) {
        setFps(Math.min(60, Math.round((frameCount * 1000) / (now - lastTime))));
        frameCount = 0;
        lastTime = now;
      }
      animId = requestAnimationFrame(calcFps);
    };

    animId = requestAnimationFrame(calcFps);
    return () => cancelAnimationFrame(animId);
  }, []);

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
        backgroundColor: '#F3F3EF',
        overflow: 'hidden',
      }}
    >
      {/* 3D Liquid Chrome & Quantum Core Sculpture */}
      <HeroObject />

      {/* Main Hero Content Frame */}
      <div
        className="stark-container"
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
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Brand & Editorial Typography */}
          <div style={{ maxWidth: '720px', pointerEvents: 'auto' }}>
            
            {/* Studio Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ marginBottom: '1.25rem' }}
            >
              <span
                className="section-tag"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.88)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  padding: '7px 16px',
                  borderRadius: '100px',
                  border: '1px solid rgba(20, 20, 22, 0.08)',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.02)',
                  margin: 0,
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    backgroundColor: '#2457FF',
                    borderRadius: '50%',
                    boxShadow: '0 0 8px #2457FF',
                  }}
                />
                S.T.A.R.K // ATELIER THIẾT KẾ SỐ & LẬP TRÌNH SÁNG TẠO
              </span>
            </motion.div>

            {/* Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.4rem, 5.8vw, 5.2rem)',
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
                textTransform: 'uppercase',
                color: '#141416',
                marginBottom: '1.5rem',
              }}
            >
              TRẢI NGHIỆM SỐ,
              <br />
              <span style={{ color: '#2457FF' }}>ĐƯỢC CHẾ TÁC CHÍNH XÁC.</span>
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
                lineHeight: 1.6,
                color: '#444448',
                fontWeight: 500,
                maxWidth: '580px',
                marginBottom: '2rem',
              }}
            >
              Chúng tôi thiết kế và xây dựng những trải nghiệm số nơi chiến lược, nghệ thuật thị giác và kỹ thuật công nghệ hòa làm một.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}
            >
              <button
                onClick={() => {
                  sound.playClick();
                  onExploreWork();
                }}
                className="btn-primary interactive"
                data-cursor="DỰ ÁN"
                style={{
                  backgroundColor: '#141416',
                  color: '#F3F3EF',
                  padding: '15px 32px',
                  boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)',
                }}
              >
                <span>KHÁM PHÁ DỰ ÁN</span>
                <ArrowUpRight size={16} />
              </button>

              <button
                onClick={() => {
                  sound.playClick();
                  onOpenInquiry();
                }}
                className="btn-secondary interactive"
                data-cursor="BẮT ĐẦU"
                style={{
                  padding: '14px 28px',
                  backgroundColor: 'rgba(255, 255, 255, 0.88)',
                  borderColor: 'rgba(20, 20, 22, 0.15)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <span>BẮT ĐẦU DỰ ÁN</span>
                <ArrowUpRight size={16} color="#2457FF" />
              </button>
            </motion.div>
          </div>

          {/* Right Column: Floating Telemetry HUD Cards */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: '1rem',
              pointerEvents: 'auto',
            }}
            className="hero-telemetry-panel"
          >
            <style>{`
              @media (max-width: 900px) {
                .hero-telemetry-panel { display: none !important; }
              }
            `}</style>

            {/* Telemetry Card 1: 3D Engine Status */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                padding: '1rem 1.25rem',
                borderRadius: '16px',
                border: '1px solid rgba(20, 20, 22, 0.08)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.03)',
                width: '260px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#888888' }}>
                  ĐỘNG CƠ ĐỒ HỌA
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: '#2457FF',
                    fontWeight: 700,
                  }}
                >
                  {fps} FPS KHÓA CỨNG
                </span>
              </div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8125rem', fontWeight: 600, color: '#141416', margin: 0 }}>
                WebGL 3D Tăng Tốc Phần Cứng
              </p>
            </motion.div>

            {/* Telemetry Card 2: Interactive Hint */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              style={{
                backgroundColor: 'rgba(20, 20, 22, 0.88)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                padding: '0.85rem 1.25rem',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#F3F3EF',
                width: '260px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <Eye size={16} color="#2457FF" style={{ flexShrink: 0 }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#DDDDDD' }}>
                Kéo chuột để xoay khối điêu khắc không gian
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Metadata Bar */}
      <div className="stark-container" style={{ position: 'relative', zIndex: 10 }}>
        <div
          style={{
            borderTop: '1px solid rgba(20, 20, 22, 0.08)',
            paddingTop: '1rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.725rem',
            color: '#666668',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '6px', height: '6px', backgroundColor: '#2457FF', borderRadius: '50%' }} />
            <span>THIẾT KẾ + CÔNG NGHỆ + TƯƠNG TÁC SỐ // EST. 2026</span>
          </div>

          <button
            onClick={() => {
              sound.playClick();
              onExploreWork();
            }}
            className="interactive"
            data-cursor="CUỘN"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: '#555558',
              fontFamily: 'inherit',
              fontSize: 'inherit',
              padding: 0,
            }}
          >
            <span>CUỘN ĐỂ KHÁM PHÁ</span>
            <ArrowDown size={13} color="#2457FF" />
          </button>
        </div>
      </div>
    </section>
  );
};
