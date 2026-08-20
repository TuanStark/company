import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { sound } from '../../utils/sound';

interface ContactProps {
  onOpenInquiry: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenInquiry }) => {
  return (
    <section
      id="contact"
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
      {/* Subtle Radial Ambient Glow */}
      <div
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
        
        {/* Top Tagline */}
        <div style={{ marginBottom: '2rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#2457FF',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span style={{ width: '6px', height: '6px', backgroundColor: '#2457FF', borderRadius: '50%' }} />
            12 — KHỞI ĐỘNG DỰ ÁN // KẾT NỐI VỚI STUDIO
          </span>
        </div>

        {/* Headline */}
        <div style={{ marginBottom: '3.5rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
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
            BẠN CÓ MỘT DỰ ÁN
            <br />
            <span style={{ color: '#2457FF' }}>ĐÁNG ĐỂ XÂY DỰNG?</span>
          </motion.h2>

          <p
            style={{
              fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
              color: '#AAAAAA',
              maxWidth: '620px',
              lineHeight: 1.5,
              fontWeight: 500,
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
            gap: '2rem',
            marginBottom: '4rem',
            borderTop: '1px solid rgba(243, 243, 239, 0.12)',
            paddingTop: '3rem',
          }}
        >
          <button
            onClick={() => {
              sound.playClick();
              onOpenInquiry();
            }}
            className="btn-primary interactive"
            data-cursor="BẮT ĐẦU"
            style={{
              backgroundColor: '#2457FF',
              color: '#FFFFFF',
              padding: '17px 36px',
              fontSize: '0.9375rem',
            }}
          >
            <span>BẮT ĐẦU DỰ ÁN</span>
            <ArrowUpRight size={18} />
          </button>

          <a
            href="mailto:hello@stark.digital"
            className="interactive"
            data-cursor="GỬI EMAIL"
            style={{
              color: '#F3F3EF',
              fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
              fontWeight: 600,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              transition: 'color 0.25s ease',
            }}
            onMouseOver={(e) => ((e.currentTarget as HTMLElement).style.color = '#2457FF')}
            onMouseOut={(e) => ((e.currentTarget as HTMLElement).style.color = '#F3F3EF')}
          >
            <Mail size={22} color="#2457FF" />
            <span>hello@stark.digital</span>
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
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#2457FF',
                boxShadow: '0 0 10px #2457FF',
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
