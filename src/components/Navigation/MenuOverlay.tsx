import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { sound } from '../../utils/sound';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

const navLinks = [
  { id: 'work', label: 'DỰ ÁN', subtitle: 'Những gì chúng tôi đã tạo ra', count: '01' },
  { id: 'services', label: 'DỊCH VỤ', subtitle: 'Chúng tôi có thể giúp bạn những gì', count: '02' },
  { id: 'capabilities', label: 'NĂNG LỰC', subtitle: 'Từ ý tưởng đến sản phẩm hoàn chỉnh', count: '03' },
  { id: 'investment', label: 'MỨC ĐẦU TƯ', subtitle: 'Mỗi dự án đều có một quy mô khác nhau', count: '04' },
  { id: 'faq', label: 'CÂU HỎI THƯỜNG GẶP', subtitle: 'Những thắc mắc phổ biến', count: '05' },
  { id: 'studio', label: 'VỀ STUDIO', subtitle: 'Thiết kế với mục đích, công nghệ với lý do', count: '06' },
  { id: 'process', label: 'QUY TRÌNH', subtitle: 'Từ ý tưởng đến trải nghiệm hoàn chỉnh', count: '07' },
  { id: 'lab', label: 'PHÒNG LAB', subtitle: 'Nơi chúng tôi thử những điều mới', count: '08' },
  { id: 'contact', label: 'BẮT ĐẦU DỰ ÁN', subtitle: 'Liên hệ và khởi động dự án', count: '09' },
];

export const MenuOverlay: React.FC<MenuOverlayProps> = ({ isOpen, onClose, onNavigate }) => {
  const [time, setTime] = useState({ vn: '', utc: '' });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const vnTime = new Intl.DateTimeFormat('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);

      const utcTime = new Intl.DateTimeFormat('vi-VN', {
        timeZone: 'UTC',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);

      setTime({ vn: vnTime, utc: utcTime });
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLinkClick = (id: string) => {
    sound.playClick();
    onNavigate(id);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#111113',
            color: '#F3F3EF',
            zIndex: 9990,
            display: 'flex',
            flexDirection: 'column',
            overflowY: 'auto',
          }}
        >
          {/* Menu Top Bar */}
          <div
            className="stark-container"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '2rem',
              paddingBottom: '2rem',
              borderBottom: '1px solid rgba(243, 243, 239, 0.1)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.25rem',
                  letterSpacing: '0.02em',
                }}
              >
                S.T.A.R.K<span style={{ color: '#2457FF' }}>®</span>
              </span>
              <span
                className="hide-on-mobile"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: '#888888',
                  borderLeft: '1px solid rgba(243, 243, 239, 0.15)',
                  paddingLeft: '1rem',
                  letterSpacing: '0.1em',
                }}
              >
                MỤC LỤC TRUY CẬP NHANH TOÀN BỘ TRANG
              </span>
            </div>

            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              style={{
                background: 'transparent',
                border: '1px solid rgba(243, 243, 239, 0.2)',
                color: '#F3F3EF',
                padding: '8px 20px',
                borderRadius: '100px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-body)',
                fontSize: '0.8125rem',
                fontWeight: 600,
                transition: 'all 0.3s ease',
              }}
              className="interactive"
              data-cursor="ĐÓNG"
            >
              <X size={16} />
              <span>ĐÓNG</span>
            </button>
          </div>

          {/* Menu Body */}
          <div
            className="stark-container"
            style={{
              flex: 1,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: 'clamp(2rem, 4vw, 4rem)',
              paddingTop: 'clamp(1.5rem, 3vw, 3rem)',
              paddingBottom: 'clamp(1.5rem, 3vw, 3rem)',
              alignItems: 'center',
            }}
          >
            {/* Primary Nav Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    onMouseEnter={() => sound.playHover()}
                    className="interactive"
                    data-cursor="XEM"
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#F3F3EF',
                      cursor: 'pointer',
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: '1.25rem',
                      width: '100%',
                      padding: '3px 0',
                      transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), color 0.3s ease',
                    }}
                    onMouseOver={(e) => {
                      (e.currentTarget as HTMLElement).style.color = '#2457FF';
                      (e.currentTarget as HTMLElement).style.transform = 'translateX(12px)';
                    }}
                    onMouseOut={(e) => {
                      (e.currentTarget as HTMLElement).style.color = '#F3F3EF';
                      (e.currentTarget as HTMLElement).style.transform = 'translateX(0)';
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: '#777777',
                        minWidth: '22px',
                      }}
                    >
                      {link.count}
                    </span>
                    <div>
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: 'clamp(1.4rem, 3.2vw, 2.2rem)',
                          fontWeight: 700,
                          letterSpacing: '-0.02em',
                          lineHeight: 1.15,
                          display: 'block',
                        }}
                      >
                        {link.label}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.8rem',
                          color: '#888888',
                          marginTop: '2px',
                          display: 'block',
                          fontWeight: 400,
                        }}
                      >
                        {link.subtitle}
                      </span>
                    </div>
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Right Meta Column */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '2.25rem',
                borderLeft: '1px solid rgba(243, 243, 239, 0.1)',
                paddingLeft: 'clamp(1rem, 4vw, 3rem)',
              }}
            >
              {/* Studio Positioning */}
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: '#888888',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '0.75rem',
                  }}
                >
                  TRẠNG THÁI STUDIO
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: '#2457FF',
                      boxShadow: '0 0 12px #2457FF',
                    }}
                  />
                  <span style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                    Đang Nhận Dự Án Tuyển Chọn Q3 / Q4 2026
                  </span>
                </div>
                <p style={{ color: '#999999', fontSize: '0.875rem', lineHeight: 1.6 }}>
                  S.T.A.R.K hợp nhất chiến lược số, nghệ thuật thị giác và kỹ thuật công nghệ để tạo ra những trải nghiệm số mang tầm vóc biểu tượng.
                </p>
              </div>

              {/* Time Clocks */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: '#888888',
                      letterSpacing: '0.08em',
                    }}
                  >
                    VIỆT NAM (ICT / GMT+7)
                  </span>
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.2rem',
                      fontWeight: 600,
                      marginTop: '4px',
                      color: '#F3F3EF',
                    }}
                  >
                    {time.vn || '12:00:00'}
                  </p>
                </div>
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: '#888888',
                      letterSpacing: '0.08em',
                    }}
                  >
                    GIỜ QUỐC TẾ (UTC)
                  </span>
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.2rem',
                      fontWeight: 600,
                      marginTop: '4px',
                      color: '#888888',
                    }}
                  >
                    {time.utc || '05:00:00'}
                  </p>
                </div>
              </div>

              {/* Direct Inquiries / Zalo Consultation */}
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: '#888888',
                    letterSpacing: '0.12em',
                    display: 'block',
                    marginBottom: '0.75rem',
                  }}
                >
                  TƯ VẤN TRỰC TIẾP QUA ZALO
                </span>
                <a
                  href="https://zalo.me/0845663357"
                  target="_blank"
                  rel="noreferrer"
                  className="interactive"
                  data-cursor="NHẮN ZALO"
                  style={{
                    color: '#F3F3EF',
                    fontSize: '1.15rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseOver={(e) => ((e.currentTarget as HTMLElement).style.color = '#2457FF')}
                  onMouseOut={(e) => ((e.currentTarget as HTMLElement).style.color = '#F3F3EF')}
                >
                  <MessageCircle size={20} color="#2457FF" />
                  <span>Nhắn Zalo: 0845.663.357</span>
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Footer of Menu */}
          <div
            className="stark-container"
            style={{
              paddingTop: '1.5rem',
              paddingBottom: '2rem',
              borderTop: '1px solid rgba(243, 243, 239, 0.1)',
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
            <span>© 2026 S.T.A.R.K DIGITAL STUDIO — BẢN QUYỀN ĐƯỢC BẢO LƯU</span>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>INSTAGRAM</a>
              <a href="https://behance.net" target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>BEHANCE</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>LINKEDIN</a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
