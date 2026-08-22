import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useInView, motion, AnimatePresence } from 'framer-motion';
import {
  Layout,
  Sparkles,
  Code2,
  Rocket,
  Check,
  ChevronRight,
} from 'lucide-react';
import { sound } from '../../utils/sound';

interface DomainItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ComponentType<{ size?: number | string; color?: string; style?: React.CSSProperties }>;
  services: string[];
  tools: string[];
  accent: string;
}

const domainsData: DomainItem[] = [
  {
    id: 'design',
    index: '01',
    title: 'THIẾT KẾ & HỆ THỐNG',
    subtitle: 'UX/UI & Brand Systems',
    description: 'Ngôn ngữ thị giác độc bản, cấu trúc thông tin khoa học và design system mở rộng — nền tảng cho mọi sản phẩm số xuất sắc.',
    icon: Layout,
    accent: '#315CFF',
    services: [
      'UX Research & User Journey Mapping',
      'UI Visual Design độc bản',
      'Design System & Component Kit',
      'Art Direction & Typography System',
    ],
    tools: ['Figma', 'Spline 3D', 'Design Tokens', 'Storybook'],
  },
  {
    id: 'experience',
    index: '02',
    title: 'TRẢI NGHIỆM & MOTION',
    subtitle: 'Interaction & 3D WebGL',
    description: 'Biến từng điểm chạm và không gian 3D thành trải nghiệm điện ảnh sống động, tạo ấn tượng khó quên cho người dùng.',
    icon: Sparkles,
    accent: '#8B5CF6',
    services: [
      'Motion Design & Transitions',
      'Micro-Interactions & Haptic Feedback',
      'Kinetic Scroll Experience',
      '3D / WebGL & Realtime Shaders',
    ],
    tools: ['Three.js', 'React Three Fiber', 'GLSL', 'GSAP'],
  },
  {
    id: 'development',
    index: '03',
    title: 'KỸ NGHỆ PHÁT TRIỂN',
    subtitle: 'Frontend & Technical SEO',
    description: 'Kỹ thuật hóa mã nguồn chuẩn mực, tải trang dưới 1 giây và tối ưu Google SEO — hiệu năng đo đếm được.',
    icon: Code2,
    accent: '#06B6D4',
    services: [
      'Modern React & Next.js 15',
      'Tối ưu hiệu năng (Lighthouse 95+)',
      'Tích hợp APIs & Realtime Data',
      'Technical SEO & Schema Markup',
    ],
    tools: ['React 19', 'Next.js 15', 'TypeScript', 'Vercel'],
  },
  {
    id: 'products',
    index: '04',
    title: 'SẢN PHẨM SỐ & SCALE',
    subtitle: 'E-Commerce & Platforms',
    description: 'Hiện thực hóa mô hình kinh doanh số phức tạp với trải nghiệm chuyển đổi mượt mà và khả năng mở rộng không giới hạn.',
    icon: Rocket,
    accent: '#10B981',
    services: [
      'Headless E-Commerce cao cấp',
      'SaaS & Data Analytics Dashboard',
      'Hệ thống Booking & Quản trị',
      'Cổng thông tin Portal số',
    ],
    tools: ['Shopify Plus', 'Stripe', 'Supabase', 'PostgreSQL'],
  },
];

export const CapabilitiesSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [headingRevealed, setHeadingRevealed] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Scroll-triggered visibility — consistent with other sections
  const isInView = useInView(sectionRef, { amount: 0.12 });
  const isPanelInView = useInView(panelRef, { amount: 0.15 });

  // Gradient fill sweep heading — observe intersection
  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeadingRevealed(true);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const activeDomain = domainsData[activeTab];

  const handleTabClick = useCallback((idx: number) => {
    sound.playClick();
    setActiveTab(idx);
  }, []);

  const handleTabHover = useCallback(() => {
    sound.playHover();
  }, []);

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="dot-grid-bg"
      style={{
        paddingTop: 'var(--section-py)',
        paddingBottom: 'var(--section-py)',
        backgroundColor: 'var(--color-dark)',
        color: '#F4F3EF',
        borderTop: '1px solid var(--color-border-dark)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="stark-container" style={{ position: 'relative', zIndex: 1 }}>

        {/* ═══ Section Header: Gradient Fill Sweep ═══ */}
        <div
          style={{
            marginBottom: 'clamp(3rem, 5vw, 4.5rem)',
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-accent)',
                boxShadow: '0 0 10px var(--color-accent)',
              }}
            />
            <span className="section-tag" style={{ margin: 0, fontSize: '0.72rem' }}>
              NĂNG LỰC CỐT LÕI • 04 KHỐI CHUYÊN MÔN
            </span>
          </div>

          <h2
            ref={headingRef}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.05,
              textTransform: 'uppercase',
              margin: 0,
              display: 'inline-block',
              backgroundImage: headingRevealed
                ? 'linear-gradient(90deg, #F4F3EF 0%, var(--color-accent) 50%, #8B5CF6 100%)'
                : 'linear-gradient(90deg, #F4F3EF 0%, #F4F3EF 100%)',
              backgroundSize: headingRevealed ? '100% 100%' : '200% 100%',
              backgroundPosition: headingRevealed ? '0% 0%' : '100% 0%',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              transition: 'background-image 1.2s cubic-bezier(0.16, 1, 0.3, 1), background-position 1.4s cubic-bezier(0.16, 1, 0.3, 1), background-size 1.4s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            TỪ Ý TƯỞNG<br />ĐẾN SẢN PHẨM HOÀN CHỈNH.
          </h2>

          <p
            style={{
              maxWidth: '480px',
              color: '#94A3B8',
              fontSize: '0.875rem',
              lineHeight: 1.6,
              marginTop: '1rem',
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(15px)',
              filter: isInView ? 'blur(0px)' : 'blur(4px)',
              transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.15s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.15s, filter 0.6s ease 0.15s',
            }}
          >
            Kiểm soát toàn diện chuỗi giá trị số — kết hợp tư duy thiết kế mỹ thuật với kỹ nghệ lập trình hiện đại.
          </p>
        </div>

        {/* ═══ Tabbed Panel Interface: 30/70 Asymmetric Split ═══ */}
        <div
          ref={panelRef}
          className="capabilities-panel"
          style={{
            display: 'grid',
            gridTemplateColumns: 'clamp(220px, 30%, 340px) 1fr',
            gap: 0,
            minHeight: '480px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '10px',
            overflow: 'hidden',
            backgroundColor: 'rgba(18, 18, 20, 0.6)',
            opacity: isPanelInView ? 1 : 0,
            transform: isPanelInView ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.97)',
            transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.1s',
          }}
        >
          {/* ── Left: Tab Navigation ── */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              borderRight: '1px solid rgba(255, 255, 255, 0.06)',
              backgroundColor: 'rgba(14, 14, 16, 0.8)',
              position: 'relative',
            }}
          >
            {domainsData.map((domain, idx) => {
              const isActive = activeTab === idx;
              const IconComp = domain.icon;

              return (
                <button
                  key={domain.id}
                  onClick={() => handleTabClick(idx)}
                  onMouseEnter={handleTabHover}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: 'clamp(1rem, 1.4vw, 1.35rem) clamp(1rem, 1.5vw, 1.5rem)',
                    border: 'none',
                    borderRadius: 0,
                    cursor: 'pointer',
                    position: 'relative',
                    textAlign: 'left',
                    width: '100%',
                    backgroundColor: isActive ? 'rgba(255, 255, 255, 0.04)' : 'transparent',
                    borderBottom: idx < domainsData.length - 1 ? '1px solid rgba(255, 255, 255, 0.04)' : 'none',
                    transition: 'background-color 0.3s ease',
                    // Scroll-triggered stagger entrance
                    opacity: isPanelInView ? 1 : 0,
                    transform: isPanelInView ? 'translateX(0)' : 'translateX(-30px)',
                    transitionProperty: 'background-color, opacity, transform',
                    transitionDuration: '0.3s, 0.5s, 0.5s',
                    transitionTimingFunction: 'ease, cubic-bezier(0.16, 1, 0.3, 1), cubic-bezier(0.16, 1, 0.3, 1)',
                    transitionDelay: `0s, ${0.15 + idx * 0.07}s, ${0.15 + idx * 0.07}s`,
                  }}
                >
                  {/* Active accent bar — 4px left edge */}
                  <motion.div
                    initial={false}
                    animate={{
                      scaleY: isActive ? 1 : 0,
                      opacity: isActive ? 1 : 0,
                    }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: '10%',
                      bottom: '10%',
                      width: '4px',
                      backgroundColor: domain.accent,
                      borderRadius: '0 2px 2px 0',
                      transformOrigin: 'center',
                      boxShadow: isActive ? `0 0 12px ${domain.accent}66` : 'none',
                    }}
                  />

                  {/* Tab icon */}
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '6px',
                      backgroundColor: isActive ? `${domain.accent}18` : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${isActive ? `${domain.accent}40` : 'rgba(255,255,255,0.06)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.3s ease',
                      flexShrink: 0,
                    }}
                  >
                    <IconComp
                      size={16}
                      color={isActive ? domain.accent : '#64748B'}
                      style={{ transition: 'color 0.3s ease' }}
                    />
                  </div>

                  {/* Tab text */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.62rem',
                        color: isActive ? domain.accent : '#475569',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        marginBottom: '2px',
                        transition: 'color 0.3s ease',
                      }}
                    >
                      {domain.index}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(0.7rem, 0.85vw, 0.82rem)',
                        fontWeight: 700,
                        letterSpacing: '-0.01em',
                        color: isActive ? '#F4F3EF' : '#94A3B8',
                        transition: 'color 0.3s ease',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {domain.title}
                    </div>
                  </div>

                  {/* Active chevron */}
                  <ChevronRight
                    size={14}
                    color={isActive ? domain.accent : 'transparent'}
                    style={{
                      transition: 'color 0.3s ease, transform 0.3s ease',
                      transform: isActive ? 'translateX(0)' : 'translateX(-4px)',
                      flexShrink: 0,
                    }}
                  />
                </button>
              );
            })}

            {/* Bottom status bar */}
            <div
              style={{
                marginTop: 'auto',
                padding: 'clamp(0.75rem, 1vw, 1rem) clamp(1rem, 1.5vw, 1.5rem)',
                borderTop: '1px solid rgba(255,255,255,0.04)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span
                style={{
                  width: '5px',
                  height: '5px',
                  borderRadius: '50%',
                  backgroundColor: '#10B981',
                  boxShadow: '0 0 6px #10B981',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.58rem',
                  color: '#475569',
                  letterSpacing: '0.06em',
                }}
              >
                4 DOMAINS ACTIVE
              </span>
            </div>
          </div>

          {/* ── Right: Content Panel ── */}
          <div
            style={{
              padding: 'clamp(1.5rem, 2.5vw, 2.5rem)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={{ opacity: 0, x: 30, filter: 'blur(6px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: -20, filter: 'blur(4px)' }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}
              >
                {/* Panel Header */}
                <div style={{ marginBottom: 'clamp(1.5rem, 2vw, 2rem)' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      marginBottom: '0.5rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.65rem',
                        color: activeDomain.accent,
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        padding: '3px 8px',
                        borderRadius: '4px',
                        backgroundColor: `${activeDomain.accent}12`,
                        border: `1px solid ${activeDomain.accent}30`,
                      }}
                    >
                      {activeDomain.subtitle}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.3rem, 2vw, 1.8rem)',
                      fontWeight: 800,
                      letterSpacing: '-0.02em',
                      color: '#F4F3EF',
                      lineHeight: 1.15,
                      marginBottom: '0.75rem',
                    }}
                  >
                    {activeDomain.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.875rem',
                      color: '#94A3B8',
                      lineHeight: 1.6,
                      maxWidth: '560px',
                    }}
                  >
                    {activeDomain.description}
                  </p>
                </div>

                {/* Divider with accent */}
                <div
                  style={{
                    height: '1px',
                    background: `linear-gradient(90deg, ${activeDomain.accent}40, rgba(255,255,255,0.06) 60%, transparent)`,
                    marginBottom: 'clamp(1.25rem, 1.8vw, 1.75rem)',
                  }}
                />

                {/* Service Items — Stagger from top */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0',
                    flex: 1,
                  }}
                >
                  {activeDomain.services.map((service, sIdx) => (
                    <motion.div
                      key={`${activeDomain.id}-${sIdx}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.08 + sIdx * 0.06,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: 'clamp(0.65rem, 0.9vw, 0.85rem) 0',
                        borderBottom: sIdx < activeDomain.services.length - 1
                          ? '1px solid rgba(255, 255, 255, 0.04)'
                          : 'none',
                      }}
                    >
                      <div
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '4px',
                          backgroundColor: `${activeDomain.accent}15`,
                          border: `1px solid ${activeDomain.accent}30`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Check size={12} color={activeDomain.accent} />
                      </div>

                      <span
                        style={{
                          fontSize: '0.875rem',
                          color: '#E2E8F0',
                          fontWeight: 500,
                          lineHeight: 1.4,
                        }}
                      >
                        {service}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Bottom: Tools & Tech Stack */}
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: 'clamp(1.25rem, 1.8vw, 1.75rem)',
                    borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.6rem',
                      color: '#475569',
                      letterSpacing: '0.1em',
                      fontWeight: 700,
                      marginBottom: '8px',
                      display: 'block',
                    }}
                  >
                    TECH STACK
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {activeDomain.tools.map((tool, tIdx) => (
                      <motion.span
                        key={`${activeDomain.id}-tool-${tIdx}`}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          delay: 0.2 + tIdx * 0.05,
                          duration: 0.35,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.68rem',
                          padding: '4px 10px',
                          borderRadius: '4px',
                          backgroundColor: `${activeDomain.accent}08`,
                          border: `1px solid ${activeDomain.accent}20`,
                          color: activeDomain.accent,
                          fontWeight: 600,
                          letterSpacing: '0.02em',
                        }}
                      >
                        {tool}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ═══ Mobile Responsive Styles ═══ */}
      <style>{`
        @media (max-width: 768px) {
          .capabilities-panel {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          
          .capabilities-panel > div:first-child {
            border-right: none !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.06);
            flex-direction: row !important;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }

          .capabilities-panel > div:first-child::-webkit-scrollbar {
            display: none;
          }

          .capabilities-panel > div:first-child > button {
            flex-shrink: 0 !important;
            border-bottom: none !important;
            border-right: 1px solid rgba(255, 255, 255, 0.04) !important;
            min-width: 160px;
          }

          .capabilities-panel > div:first-child > div:last-child {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
};
