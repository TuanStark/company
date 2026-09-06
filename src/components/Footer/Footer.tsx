import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import { sound } from '../../utils/sound';

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(footerRef, { amount: 0.15 });

  const scrollTo = (id: string) => {
    sound.playClick();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      style={{
        backgroundColor: '#0D0D0F',
        color: '#F3F3EF',
        paddingTop: '4.5rem',
        paddingBottom: '3rem',
        borderTop: '1px solid rgba(243, 243, 239, 0.08)',
      }}
    >
      <div className="stark-container">
        
        {/* Top Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: 'clamp(2rem, 3.5vw, 3rem)',
            paddingBottom: '3.5rem',
            borderBottom: '1px solid rgba(243, 243, 239, 0.08)',
          }}
        >
          {/* Logo & Philosophy — stagger column 1 */}
          <div
            style={{
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '0.75rem',
              }}
            >
              <img
                src="/logo-thumb.png"
                alt="S.T.A.R.K Digital Studio Logo"
                width={36}
                height={36}
                loading="lazy"
                decoding="async"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  objectFit: 'cover',
                  display: 'block',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.02em',
                  display: 'block',
                }}
              >
                S.T.A.R.K<span style={{ color: 'var(--color-accent)' }}>®</span>
              </span>
            </div>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                color: '#888888',
                lineHeight: 1.65,
                maxWidth: '340px',
              }}
            >
              STUDIO THIẾT KẾ SỐ & LẬP TRÌNH SÁNG TẠO CAO CẤP.
              <br />
              CHẾ TÁC NHỮNG TRẢI NGHIỆM SỐ ĐẲNG CẤP VÀ KHÁC BIỆT CHO CÁC THƯƠNG HIỆU DẪN ĐẦU.
            </p>
          </div>

          {/* Directory Navigation Links — stagger column 2 */}
          <div
            style={{
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.25s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.25s',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: '#666666',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '1rem',
              }}
            >
              MỤC LỤC TRANG WEB
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {[
                { id: 'work', label: 'DỰ ÁN // 10 TÁC PHẨM ĐIỂN HÌNH' },
                { id: 'services', label: 'DỊCH VỤ // 8 LĨNH VỰC CỐT LÕI' },
                { id: 'capabilities', label: 'NĂNG LỰC // 4 TRỤ CỘT CHUYÊN MÔN' },
                { id: 'why-us', label: 'SỰ KHÁC BIỆT // THIẾT KẾ CÓ MỤC TIÊU' },
                { id: 'process', label: 'QUY TRÌNH // 6 GIAI ĐOẠN MINH BẠCH' },
                { id: 'tech-stack', label: 'CÔNG NGHỆ // KỸ THUẬT & ĐIỆN TOÁN BIÊN' },
                { id: 'studio', label: 'STUDIO // TRIẾT LÝ & ĐỘI NGŨ' },
                { id: 'lab', label: 'LAB // PHÒNG THỬ NGHIỆM SÁNG TẠO' },
                { id: 'contact', label: 'LIÊN HỆ // KHỞI ĐỘNG DỰ ÁN' },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="interactive"
                  data-cursor="XEM"
                  style={{
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8125rem',
                    color: '#94A3B8',
                    cursor: 'pointer',
                    transition: 'color 0.2s ease',
                    padding: 0,
                  }}
                  onMouseOver={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--color-accent)')}
                  onMouseOut={(e) => ((e.currentTarget as HTMLElement).style.color = '#94A3B8')}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social Presence — stagger column 3 */}
          <div
            style={{
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.4s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.4s',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: '#64748B',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '1rem',
              }}
            >
              KÊNH TRUYỀN THÔNG & LƯU TRỮ
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {[
                { label: 'ZALO: 0845.663.357 (24/7)', url: 'https://zalo.me/0845663357', isZalo: true },
                { label: 'INSTAGRAM', url: 'https://instagram.com' },
                { label: 'BEHANCE', url: 'https://behance.net' },
                { label: 'LINKEDIN', url: 'https://linkedin.com' },
                { label: 'GITHUB', url: 'https://github.com' },
                { label: 'AWWWARDS', url: 'https://awwwards.com' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="interactive"
                  data-cursor={s.isZalo ? 'NHẮN ZALO' : 'MỞ LIÊN KẾT'}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8125rem',
                    color: s.isZalo ? 'var(--color-accent)' : '#94A3B8',
                    fontWeight: s.isZalo ? 600 : 400,
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseOver={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--color-accent)')}
                  onMouseOut={(e) => ((e.currentTarget as HTMLElement).style.color = s.isZalo ? 'var(--color-accent)' : '#94A3B8')}
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Metadata */}
        <div
          style={{
            paddingTop: '2rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            fontFamily: 'var(--font-body)',
            fontSize: '0.8125rem',
            color: '#777777',
          }}
        >
          <span>© 2026 S.T.A.R.K DIGITAL STUDIO — BẢN QUYỀN ĐƯỢC BẢO LƯU</span>
          <span>THIẾT KẾ CÓ CHỦ ĐÍCH. CÔNG NGHỆ CÓ MỤC TIÊU.</span>
        </div>
      </div>
    </footer>
  );
};
