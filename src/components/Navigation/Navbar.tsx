import React, { useState, useEffect } from 'react';
import { Menu, ArrowUpRight, ChevronDown } from 'lucide-react';
import { MenuOverlay } from './MenuOverlay';
import { sound } from '../../utils/sound';

interface NavbarProps {
  onOpenInquiry?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = [
        'hero',
        'positioning',
        'snapshot',
        'work',
        'services',
        'why-us',
        'capabilities',
        'process',
        'tech-stack',
        'studio',
        'lab',
        'contact'
      ];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 250 && rect.bottom >= 250) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    sound.playClick();
    setHoveredNav(null);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isDarkSection = activeSection === 'contact' || activeSection === 'why-us';

  // Useful navigation items with fast sub-links
  const navItems = [
    {
      id: 'work',
      label: 'DỰ ÁN',
      subLinks: [
        { id: 'work', label: 'Tất Cả 10 Tác Phẩm' },
        { id: 'snapshot', label: 'Bằng Chứng Năng Lực' },
      ],
    },
    {
      id: 'services',
      label: 'DỊCH VỤ & NĂNG LỰC',
      subLinks: [
        { id: 'services', label: '8 Dịch Vụ Cốt Lõi' },
        { id: 'capabilities', label: 'Bản Đồ Năng Lực' },
        { id: 'why-us', label: 'Sự Khác Biệt S.T.A.R.K' },
      ],
    },
    {
      id: 'process',
      label: 'QUY TRÌNH & CÔNG NGHỆ',
      subLinks: [
        { id: 'process', label: 'Quy Trình 6 Giai Đoạn' },
        { id: 'tech-stack', label: 'Tầng Công Nghệ Thực Thi' },
      ],
    },
    {
      id: 'studio',
      label: 'STUDIO',
      subLinks: [
        { id: 'studio', label: 'Về Atelier & Triết Lý' },
        { id: 'positioning', label: 'Tuyên Ngôn Định Vị' },
      ],
    },
    {
      id: 'lab',
      label: 'PHÒNG LAB',
    },
  ];

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 900,
          paddingTop: isScrolled ? '12px' : '20px',
          paddingBottom: isScrolled ? '12px' : '20px',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="stark-container">
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: isScrolled ? '10px 22px' : '14px 28px',
              borderRadius: '100px',
              backgroundColor: isDarkSection
                ? 'rgba(23, 23, 23, 0.94)'
                : isScrolled
                  ? 'rgba(243, 243, 239, 0.94)'
                  : 'rgba(243, 243, 239, 0.8)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: isDarkSection
                ? '1px solid rgba(243, 243, 239, 0.12)'
                : '1px solid rgba(20, 20, 22, 0.08)',
              boxShadow: isScrolled
                ? '0 12px 30px rgba(0, 0, 0, 0.06)'
                : '0 4px 15px rgba(0, 0, 0, 0.02)',
              transition: 'all 0.4s ease',
            }}
          >
            {/* Brand Logo */}
            <button
              onClick={() => scrollToSection('hero')}
              className="interactive"
              data-cursor="TRANG CHỦ"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: isDarkSection ? '#F3F3EF' : '#141416',
                textDecoration: 'none',
                padding: 0,
              }}
            >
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
            </button>

            {/* Desktop Navigation Links with Quick Sub-link Dropdowns */}
            <div
              style={{
                display: 'none',
                alignItems: 'center',
                gap: '1.75rem',
              }}
              className="desktop-nav-links"
            >
              <style>{`
                @media (min-width: 960px) {
                  .desktop-nav-links { display: flex !important; }
                }
              `}</style>
              {navItems.map((item) => {
                const isActive = activeSection === item.id || (item.subLinks && item.subLinks.some(s => s.id === activeSection));
                const isHovered = hoveredNav === item.id;

                return (
                  <div
                    key={item.id}
                    style={{ position: 'relative' }}
                    onMouseEnter={() => {
                      sound.playHover();
                      setHoveredNav(item.id);
                    }}
                    onMouseLeave={() => setHoveredNav(null)}
                  >
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="interactive"
                      data-cursor="XEM"
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.8125rem',
                        letterSpacing: '0.04em',
                        fontWeight: isActive ? 700 : 600,
                        color: isDarkSection
                          ? isActive ? '#2457FF' : '#F3F3EF'
                          : isActive ? '#2457FF' : '#141416',
                        opacity: isActive ? 1 : 0.85,
                        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '6px 0',
                      }}
                    >
                      <span>{item.label}</span>
                      {item.subLinks && (
                        <ChevronDown size={13} style={{ opacity: 0.6, transform: isHovered ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }} />
                      )}
                    </button>

                    {/* Dropdown Menu for Useful Sub-links */}
                    {item.subLinks && isHovered && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '100%',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          paddingTop: '10px',
                          zIndex: 950,
                          minWidth: '200px',
                        }}
                      >
                        <div
                          style={{
                            backgroundColor: isDarkSection ? '#18181B' : '#FFFFFF',
                            borderRadius: '14px',
                            padding: '8px',
                            border: isDarkSection ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(20, 20, 22, 0.08)',
                            boxShadow: '0 12px 30px rgba(0, 0, 0, 0.12)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '4px',
                          }}
                        >
                          {item.subLinks.map((sub) => (
                            <button
                              key={sub.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                scrollToSection(sub.id);
                              }}
                              className="interactive"
                              data-cursor="CHUYỂN ĐẾN"
                              style={{
                                background: 'transparent',
                                border: 'none',
                                textAlign: 'left',
                                padding: '8px 12px',
                                borderRadius: '8px',
                                fontFamily: 'var(--font-body)',
                                fontSize: '0.8rem',
                                fontWeight: activeSection === sub.id ? 700 : 500,
                                color: isDarkSection
                                  ? activeSection === sub.id ? '#2457FF' : '#E8E8E3'
                                  : activeSection === sub.id ? '#2457FF' : '#2A2A2E',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                              }}
                              onMouseOver={(e) => {
                                (e.currentTarget as HTMLElement).style.backgroundColor = isDarkSection ? 'rgba(255, 255, 255, 0.06)' : '#F3F3EF';
                                (e.currentTarget as HTMLElement).style.color = '#2457FF';
                              }}
                              onMouseOut={(e) => {
                                (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                                (e.currentTarget as HTMLElement).style.color = isDarkSection
                                  ? activeSection === sub.id ? '#2457FF' : '#E8E8E3'
                                  : activeSection === sub.id ? '#2457FF' : '#2A2A2E';
                              }}
                            >
                              {sub.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Nav Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <button
                onClick={() => {
                  sound.playClick();
                  if (onOpenInquiry) onOpenInquiry();
                  else scrollToSection('contact');
                }}
                className="desktop-inquiry-btn interactive"
                data-cursor="LIÊN HỆ"
                style={{
                  background: isDarkSection ? '#F3F3EF' : '#141416',
                  color: isDarkSection ? '#141416' : '#F3F3EF',
                  border: 'none',
                  borderRadius: '100px',
                  padding: '9px 22px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'none',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <style>{`
                  @media (min-width: 640px) {
                    .desktop-inquiry-btn { display: inline-flex !important; }
                  }
                `}</style>
                <span>LIÊN HỆ DỰ ÁN</span>
                <ArrowUpRight size={14} />
              </button>

              {/* Fullscreen Menu Toggle */}
              <button
                onClick={() => {
                  sound.playClick();
                  setIsMenuOpen(true);
                }}
                className="interactive"
                data-cursor="MỤC LỤC"
                aria-label="Mở mục lục điều hướng"
                style={{
                  background: 'transparent',
                  border: isDarkSection
                    ? '1px solid rgba(243, 243, 239, 0.2)'
                    : '1px solid rgba(20, 20, 22, 0.15)',
                  color: isDarkSection ? '#F3F3EF' : '#141416',
                  borderRadius: '100px',
                  padding: '8px 16px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  transition: 'all 0.25s ease',
                }}
                onMouseOver={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = '#2457FF';
                  (e.currentTarget as HTMLElement).style.color = '#2457FF';
                }}
                onMouseOut={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = isDarkSection
                    ? 'rgba(243, 243, 239, 0.2)'
                    : 'rgba(20, 20, 22, 0.15)';
                  (e.currentTarget as HTMLElement).style.color = isDarkSection ? '#F3F3EF' : '#141416';
                }}
              >
                <Menu size={15} />
                <span>MỤC LỤC</span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Fullscreen Menu Modal with All 12 Sections */}
      <MenuOverlay
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={scrollToSection}
      />
    </>
  );
};
