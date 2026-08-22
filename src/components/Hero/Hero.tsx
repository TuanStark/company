import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { HeroObject } from './HeroObject';
import { sound } from '../../utils/sound';

interface HeroProps {
  onExploreWork: () => void;
  onOpenInquiry: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onOpenInquiry }) => {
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
        backgroundColor: 'var(--color-bg)',
        overflow: 'hidden',
      }}
    >
      {/* 3D Visual */}
      <HeroObject />

      {/* Main Content */}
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
        <div style={{ maxWidth: '820px', pointerEvents: 'auto' }}>
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.6rem, 6.5vw, 5.8rem)',
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: '-0.04em',
              textTransform: 'uppercase',
              color: 'var(--color-text-main)',
              marginBottom: '1.75rem',
            }}
          >
            THIẾT KẾ NHỮNG
            <br />
            TRẢI NGHIỆM SỐ
            <br />
            <span style={{ color: 'var(--color-accent)' }}>ĐÁNG NHỚ.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
              lineHeight: 1.65,
              color: '#555558',
              fontWeight: 500,
              maxWidth: '560px',
              marginBottom: '2.25rem',
            }}
          >
            S.T.A.R.K thiết kế và phát triển website, sản phẩm số và trải nghiệm
            tương tác cho những thương hiệu muốn tạo ra dấu ấn khác biệt trên
            môi trường số.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}
          >
            <button
              onClick={() => { sound.playClick(); onExploreWork(); }}
              className="btn-primary interactive"
              style={{ padding: '15px 32px', boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)' }}
            >
              <span>XEM DỰ ÁN</span>
              <ArrowUpRight size={16} />
            </button>

            <button
              onClick={() => { sound.playClick(); onOpenInquiry(); }}
              className="btn-secondary interactive"
              style={{
                padding: '14px 28px',
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <span>BẮT ĐẦU DỰ ÁN</span>
              <ArrowUpRight size={16} color="var(--color-accent)" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="stark-container" style={{ position: 'relative', zIndex: 10 }}>
        <div
          style={{
            borderTop: '1px solid var(--color-border)',
            paddingTop: '1rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.725rem',
            color: '#777777',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--color-accent)', borderRadius: '50%' }} />
            <span>THIẾT KẾ × CÔNG NGHỆ × TRẢI NGHIỆM</span>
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
              color: '#777777',
              fontFamily: 'inherit',
              fontSize: 'inherit',
              padding: 0,
            }}
          >
            <span>CUỘN ĐỂ KHÁM PHÁ</span>
            <ArrowDown size={13} color="var(--color-accent)" />
          </button>
        </div>
      </div>
    </section>
  );
};
