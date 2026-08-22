import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, ShieldCheck, Zap, Smartphone } from 'lucide-react';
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
        <div style={{ maxWidth: '640px', pointerEvents: 'auto' }}>
          {/* Top Pill */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ marginBottom: '1.25rem' }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.725rem',
                fontWeight: 700,
                color: '#60A5FA',
                backgroundColor: 'rgba(59, 130, 246, 0.12)',
                padding: '5px 14px',
                borderRadius: '100px',
                border: '1px solid rgba(59, 130, 246, 0.28)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                letterSpacing: '0.04em',
                boxShadow: '0 0 15px rgba(59, 130, 246, 0.15)',
              }}
            >
              <span style={{ width: '6px', height: '6px', backgroundColor: '#60A5FA', borderRadius: '50%', boxShadow: '0 0 8px #60A5FA' }} />
              DIGITAL WEB STUDIO // CHUẨN SEO & HIỆU NĂNG CAO
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 5.6vw, 5rem)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.04em',
              textTransform: 'uppercase',
              color: '#FFFFFF',
              marginBottom: '1.5rem',
            }}
          >
            THIẾT KẾ WEBSITE &
            <br />
            TRẢI NGHIỆM SỐ
            <br />
            <span style={{ color: '#3B82F6', textShadow: '0 0 35px rgba(59, 130, 246, 0.45)' }}>
              CHUYÊN NGHIỆP.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(0.95rem, 1.3vw, 1.125rem)',
              lineHeight: 1.65,
              color: '#94A3B8',
              fontWeight: 500,
              maxWidth: '540px',
              marginBottom: '2rem',
            }}
          >
            S.T.A.R.K kiến tạo website doanh nghiệp, landing page và ứng dụng web chuẩn SEO, tối ưu tốc độ tải trang dưới 1.2s và gia tăng tỷ lệ chuyển đổi khách hàng.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}
          >
            <button
              onClick={() => { sound.playClick(); onExploreWork(); }}
              className="btn-primary interactive"
              style={{
                padding: '14px 30px',
                backgroundColor: '#3B82F6',
                color: '#FFFFFF',
                boxShadow: '0 8px 25px rgba(59, 130, 246, 0.35)',
              }}
            >
              <span>XEM KHO DỰ ÁN</span>
              <ArrowUpRight size={16} />
            </button>

            <button
              onClick={() => { sound.playClick(); onOpenInquiry(); }}
              className="btn-secondary interactive"
              style={{
                padding: '13px 26px',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                backdropFilter: 'blur(10px)',
                color: '#FFFFFF',
                borderColor: 'rgba(255, 255, 255, 0.15)',
              }}
            >
              <span>BÁO GIÁ DỰ ÁN</span>
              <ArrowUpRight size={16} color="#60A5FA" />
            </button>
          </motion.div>

          {/* Inline Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Zap size={14} color="#60A5FA" />
              <span>Tốc độ tải 99+ Lighthouse</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={14} color="#60A5FA" />
              <span>Bảo hành 5 năm & trọn đời</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Smartphone size={14} color="#60A5FA" />
              <span>Responsive 100% Mobile</span>
            </div>
          </motion.div>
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
            <span style={{ width: '6px', height: '6px', backgroundColor: '#3B82F6', borderRadius: '50%', boxShadow: '0 0 6px #3B82F6' }} />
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
