import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { MenuOverlay } from './MenuOverlay';
import { sound } from '../../utils/sound';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sectionIds = ['hero', 'services', 'work', 'investment', 'process', 'studio', 'faq', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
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
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'services', label: 'DỊCH VỤ' },
    { id: 'work', label: 'DỰ ÁN' },
    { id: 'investment', label: 'BẢNG GIÁ' },
    { id: 'process', label: 'QUY TRÌNH' },
    { id: 'studio', label: 'VỀ STUDIO' },
    { id: 'faq', label: 'HỎI ĐÁP' },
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
          paddingTop: isScrolled ? '10px' : '16px',
          paddingBottom: isScrolled ? '10px' : '16px',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="stark-container">
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: isScrolled
                ? 'clamp(7px, 1.5vw, 9px) clamp(12px, 2.5vw, 20px)'
                : 'clamp(8px, 2vw, 11px) clamp(14px, 3vw, 24px)',
              borderRadius: '100px',
              backgroundColor: isScrolled
                ? 'rgba(244, 243, 239, 0.94)'
                : 'rgba(244, 243, 239, 0.82)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: isScrolled
                ? '1px solid rgba(20, 20, 22, 0.12)'
                : '1px solid rgba(20, 20, 22, 0.07)',
              boxShadow: isScrolled
                ? '0 10px 32px rgba(0, 0, 0, 0.07)'
                : '0 4px 14px rgba(0, 0, 0, 0.03)',
              transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Logo */}
            <button
              onClick={() => scrollToSection('hero')}
              className="interactive"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#1A1A1A',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                minHeight: '36px',
              }}
            >
              <img
                src="/logo-thumb.png"
                alt="S.T.A.R.K Digital Studio Logo"
                width={28}
                height={28}
                loading="eager"
                decoding="async"
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '6px',
                  objectFit: 'cover',
                  display: 'block',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12)',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.05rem, 3.5vw, 1.25rem)',
                  letterSpacing: '0.01em',
                  whiteSpace: 'nowrap',
                }}
              >
                S.T.A.R.K<span style={{ color: 'var(--color-accent)' }}>®</span>
              </span>
            </button>

            {/* Desktop Nav Links (Like Ximitech full navigation layout) */}
            <div className="desktop-nav-links" style={{ display: 'none', alignItems: 'center', gap: '1.25rem' }}>
              <style>{`
                @media (min-width: 992px) {
                  .desktop-nav-links { display: flex !important; }
                }
              `}</style>
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="interactive"
                    style={{
                      background: isActive ? 'rgba(49, 92, 255, 0.08)' : 'none',
                      border: 'none',
                      borderRadius: '100px',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.785rem',
                      letterSpacing: '0.04em',
                      fontWeight: isActive ? 700 : 600,
                      color: isActive ? 'var(--color-accent)' : '#222225',
                      opacity: isActive ? 1 : 0.85,
                      transition: 'all 0.2s ease',
                      padding: '6px 12px',
                    }}
                    onMouseOver={(e) => {
                      (e.currentTarget as HTMLElement).style.opacity = '1';
                      (e.currentTarget as HTMLElement).style.color = 'var(--color-accent)';
                    }}
                    onMouseOut={(e) => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.opacity = '0.85';
                        (e.currentTarget as HTMLElement).style.color = '#222225';
                      }
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Right Actions: Quick Zalo consultation + Primary CTA */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {/* Quick Contact / Zalo Consultation link */}
              <a
                href="https://zalo.me/0845663357"
                target="_blank"
                rel="noreferrer"
                className="desktop-contact-btn interactive"
                data-cursor="NHẮN ZALO"
                style={{
                  display: 'none',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: '#444448',
                  textDecoration: 'none',
                  padding: '7px 12px',
                  borderRadius: '100px',
                  border: '1px solid rgba(20, 20, 22, 0.08)',
                  transition: 'all 0.25s ease',
                }}
              >
                <style>{`
                  @media (min-width: 1200px) {
                    .desktop-contact-btn { display: inline-flex !important; }
                  }
                  .desktop-contact-btn:hover {
                    border-color: var(--color-accent) !important;
                    color: var(--color-accent) !important;
                  }
                `}</style>
                <MessageCircle size={13} color="var(--color-accent)" />
                <span>TƯ VẤN ZALO</span>
              </a>

              {/* Main CTA Button — Direct Zalo consultation */}
              <a
                href="https://zalo.me/0845663357"
                target="_blank"
                rel="noreferrer"
                className="desktop-cta-btn interactive"
                data-cursor="NHẮN ZALO"
                style={{
                  background: '#1A1A1A',
                  color: '#F4F3EF',
                  border: 'none',
                  borderRadius: '100px',
                  padding: '8px 18px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  display: 'none',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  textDecoration: 'none',
                }}
              >
                <style>{`
                  @media (min-width: 640px) {
                    .desktop-cta-btn { display: inline-flex !important; }
                  }
                  .desktop-cta-btn:hover {
                    background: var(--color-accent) !important;
                    transform: translateY(-1px);
                    box-shadow: 0 6px 18px rgba(49, 92, 255, 0.35) !important;
                  }
                `}</style>
                <span>BÁO GIÁ & TƯ VẤN</span>
                <ArrowUpRight size={14} />
              </a>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => {
                  sound.playClick();
                  setIsMenuOpen(!isMenuOpen);
                }}
                className="interactive"
                aria-label="Menu"
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(20, 20, 22, 0.12)',
                  color: '#1A1A1A',
                  borderRadius: '100px',
                  padding: '7px 12px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  transition: 'all 0.25s ease',
                }}
              >
                {isMenuOpen ? <X size={15} /> : <Menu size={15} />}
                <span style={{ display: 'none' }} className="mobile-menu-text">MENU</span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      <MenuOverlay
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={scrollToSection}
      />
    </>
  );
};
