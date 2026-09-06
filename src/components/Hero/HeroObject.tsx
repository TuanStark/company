import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { 
  Sparkles, 
  Code2, 
  Layers, 
  Zap, 
  Monitor, 
  Globe, 
  TrendingUp, 
  CheckCircle2, 
  ArrowUpRight 
} from 'lucide-react';

export const HeroObject: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');

  const containerRef = React.useRef<HTMLDivElement>(null);
  const isVisibleRef = React.useRef(true);

  // Mouse tilt tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), springConfig);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisibleRef.current) return;
      if (window.matchMedia('(pointer: coarse)').matches) return;
      const { innerWidth, innerHeight } = window;
      mouseX.set((e.clientX / innerWidth) - 0.5);
      mouseY.set((e.clientY / innerHeight) - 0.5);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      className="hero-object-container"
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        zIndex: 1,
        pointerEvents: 'none',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
      }}
    >
      {/* 1. Ambient Background Glowing Auras */}
      <div
        style={{
          position: 'absolute',
          top: '15%',
          right: '5%',
          width: '650px',
          height: '650px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, rgba(37, 99, 235, 0.08) 45%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '25%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 65%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      {/* Blueprint Grid Lines on Right with Luminous Nodes */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '60vw',
          height: '100%',
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(ellipse at 80% 50%, black 40%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 80% 50%, black 40%, transparent 80%)',
          pointerEvents: 'none',
        }}
      />

      {/* 2. Interactive 3D Digital Web Studio Stage */}
      <div
        className="hero-object-stage"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '680px',
          height: '560px',
          marginRight: 'clamp(1rem, 4vw, 4rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          perspective: '1200px',
          pointerEvents: 'auto',
        }}
      >
        <motion.div
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Main Desktop Glass Browser Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              top: '40px',
              left: '20px',
              right: '40px',
              height: '420px',
              backgroundColor: 'rgba(18, 20, 29, 0.85)',
              backdropFilter: 'blur(25px)',
              WebkitBackdropFilter: 'blur(25px)',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              boxShadow: '0 30px 80px rgba(0, 0, 0, 0.5), 0 0 1px rgba(255, 255, 255, 0.2)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              transform: 'translateZ(0px)',
            }}
          >
            {/* Browser Top Window Bar */}
            <div
              style={{
                height: '42px',
                backgroundColor: 'rgba(12, 14, 20, 0.9)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 16px',
              }}
            >
              {/* Window Dots */}
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#FF5F56' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#27C93F' }} />
              </div>

              {/* URL Pill */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  padding: '4px 14px',
                  borderRadius: '100px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.675rem',
                  color: '#94A3B8',
                }}
              >
                <Globe size={11} color="#60A5FA" />
                <span>stark.digital/web-experience</span>
              </div>

              {/* View Switcher Tabs */}
              <div style={{ display: 'flex', gap: '4px' }}>
                <button
                  onClick={() => setActiveTab('preview')}
                  style={{
                    background: activeTab === 'preview' ? '#3B82F6' : 'rgba(255, 255, 255, 0.05)',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '4px 10px',
                    fontSize: '0.65rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Monitor size={10} />
                  <span>UI Preview</span>
                </button>
                <button
                  onClick={() => setActiveTab('code')}
                  style={{
                    background: activeTab === 'code' ? '#3B82F6' : 'rgba(255, 255, 255, 0.05)',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '4px 10px',
                    fontSize: '0.65rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Code2 size={10} />
                  <span>React Code</span>
                </button>
              </div>
            </div>

            {/* Browser Content Canvas */}
            <div style={{ flex: 1, padding: '16px', overflow: 'hidden', backgroundColor: 'rgba(15, 17, 24, 0.95)' }}>
              {activeTab === 'preview' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {/* Hero Mockup in Browser */}
                  <div
                    style={{
                      background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
                      borderRadius: '12px',
                      padding: '16px',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)',
                    }}
                  >
                    <div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: '#60A5FA', fontWeight: 700 }}>
                        BRAND ARCHITECTURE
                      </span>
                      <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 800, margin: '2px 0 4px', color: '#FFFFFF' }}>
                        Modern Digital Experience
                      </h4>
                      <p style={{ fontSize: '0.7rem', color: '#94A3B8', margin: 0 }}>
                        High-converting UI • 60 FPS Animation • Core Web Vitals 99
                      </p>
                    </div>
                    <div
                      style={{
                        padding: '6px 14px',
                        backgroundColor: '#3B82F6',
                        color: '#FFFFFF',
                        borderRadius: '100px',
                        fontSize: '0.675rem',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        whiteSpace: 'nowrap',
                        boxShadow: '0 0 15px rgba(59, 130, 246, 0.4)',
                      }}
                    >
                      <span>Explore</span>
                      <ArrowUpRight size={11} />
                    </div>
                  </div>

                  {/* 3 UI Component Cards */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                    <div
                      style={{
                        backgroundColor: 'rgba(30, 41, 59, 0.6)',
                        borderRadius: '10px',
                        padding: '10px',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      <div style={{ width: '22px', height: '22px', borderRadius: '6px', backgroundColor: 'rgba(59, 130, 246, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '6px' }}>
                        <Zap size={12} color="#60A5FA" />
                      </div>
                      <strong style={{ fontSize: '0.75rem', color: '#FFFFFF', display: 'block' }}>Speed 99+</strong>
                      <span style={{ fontSize: '0.625rem', color: '#94A3B8' }}>Tải dưới 1.2s</span>
                    </div>

                    <div
                      style={{
                        backgroundColor: 'rgba(30, 41, 59, 0.6)',
                        borderRadius: '10px',
                        padding: '10px',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      <div style={{ width: '22px', height: '22px', borderRadius: '6px', backgroundColor: 'rgba(217, 70, 239, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '6px' }}>
                        <Layers size={12} color="#D946EF" />
                      </div>
                      <strong style={{ fontSize: '0.75rem', color: '#FFFFFF', display: 'block' }}>Design System</strong>
                      <span style={{ fontSize: '0.625rem', color: '#94A3B8' }}>400+ Components</span>
                    </div>

                    <div
                      style={{
                        backgroundColor: 'rgba(30, 41, 59, 0.6)',
                        borderRadius: '10px',
                        padding: '10px',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      <div style={{ width: '22px', height: '22px', borderRadius: '6px', backgroundColor: 'rgba(16, 185, 129, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '6px' }}>
                        <TrendingUp size={12} color="#34D399" />
                      </div>
                      <strong style={{ fontSize: '0.75rem', color: '#FFFFFF', display: 'block' }}>Conversion</strong>
                      <span style={{ fontSize: '0.625rem', color: '#34D399', fontWeight: 600 }}>+87% Đơn Hàng</span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Syntax-Highlighted Code View */
                <div
                  style={{
                    backgroundColor: '#0B0D14',
                    borderRadius: '10px',
                    padding: '14px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.675rem',
                    color: '#F4F3EF',
                    height: '100%',
                    overflowY: 'auto',
                    lineHeight: 1.6,
                    border: '1px solid rgba(255, 255, 255, 0.06)',
                  }}
                >
                  <span style={{ color: '#64748B' }}>// S.T.A.R.K High-Performance Web Engine</span>
                  <br />
                  <span style={{ color: '#F472B6' }}>const</span> <span style={{ color: '#60A5FA' }}>StudioWebsite</span> = () =&gt; &#123;
                  <br />
                  &nbsp;&nbsp;<span style={{ color: '#F472B6' }}>return</span> (
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: '#38BDF8' }}>DigitalExperience</span>
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#FCD34D' }}>seoScore</span>=&#123;<span style={{ color: '#34D399' }}>100</span>&#125;
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#FCD34D' }}>framework</span>=<span style={{ color: '#A7F3D0' }}>&quot;Next.js 14&quot;</span>
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#FCD34D' }}>performance</span>=<span style={{ color: '#A7F3D0' }}>&quot;60 FPS&quot;</span>
                  <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;/&gt;
                  <br />
                  &nbsp;&nbsp;);
                  <br />
                  &#125;;
                </div>
              )}
            </div>
          </motion.div>

          {/* Floating Mobile Phone Preview (Parallax Layer +40px Z) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              bottom: '20px',
              right: '15px',
              width: '185px',
              height: '310px',
              backgroundColor: '#0F121C',
              borderRadius: '24px',
              border: '3px solid rgba(255, 255, 255, 0.15)',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              transform: 'translateZ(40px)',
            }}
          >
            {/* Dynamic Island Notch */}
            <div style={{ height: '18px', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#0A0C14' }}>
              <span style={{ width: '40px', height: '8px', backgroundColor: '#000000', borderRadius: '100px' }} />
            </div>

            {/* Mobile Screen Content */}
            <div style={{ flex: 1, padding: '10px', backgroundColor: '#131724', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div
                style={{
                  backgroundColor: '#3B82F6',
                  borderRadius: '8px',
                  padding: '8px',
                  color: '#FFFFFF',
                }}
              >
                <div style={{ fontSize: '0.625rem', fontWeight: 700 }}>Mobile Ready</div>
                <div style={{ fontSize: '0.5rem', opacity: 0.9 }}>100% Responsive</div>
              </div>

              <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '6px', padding: '6px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <div style={{ height: '6px', width: '60%', backgroundColor: 'rgba(255, 255, 255, 0.2)', borderRadius: '4px', marginBottom: '4px' }} />
                <div style={{ height: '4px', width: '90%', backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '4px' }} />
              </div>

              <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '6px', padding: '6px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <div style={{ height: '6px', width: '40%', backgroundColor: 'rgba(255, 255, 255, 0.2)', borderRadius: '4px', marginBottom: '4px' }} />
                <div style={{ height: '4px', width: '80%', backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '4px' }} />
              </div>

              <div
                style={{
                  marginTop: 'auto',
                  backgroundColor: '#3B82F6',
                  color: '#FFFFFF',
                  borderRadius: '100px',
                  padding: '6px',
                  textAlign: 'center',
                  fontSize: '0.55rem',
                  fontWeight: 700,
                  boxShadow: '0 0 12px rgba(59, 130, 246, 0.4)',
                }}
              >
                Tư Vấn Ngay
              </div>
            </div>
          </motion.div>

          {/* Floating Badge 1: Lighthouse 100 (Parallax Layer +60px Z) */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{
              position: 'absolute',
              top: '15px',
              left: '0px',
              backgroundColor: '#1E293B',
              borderRadius: '100px',
              padding: '6px 14px',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.4)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transform: 'translateZ(60px)',
            }}
          >
            <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 10px #10B981' }}>
              <CheckCircle2 size={13} color="#FFFFFF" />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.675rem', fontWeight: 800, color: '#FFFFFF' }}>
                LIGHTHOUSE 99+
              </div>
              <div style={{ fontSize: '0.55rem', color: '#34D399', fontWeight: 600 }}>Tải Trang Siêu Tốc</div>
            </div>
          </motion.div>

          {/* Floating Badge 2: Tech Tag (Parallax Layer +50px Z) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{
              position: 'absolute',
              bottom: '10px',
              left: '40px',
              backgroundColor: '#1E293B',
              color: '#FFFFFF',
              borderRadius: '100px',
              padding: '6px 14px',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.4)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transform: 'translateZ(50px)',
            }}
          >
            <Sparkles size={13} color="#FFD700" />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.675rem', fontWeight: 700, color: '#F8FAFC' }}>
              BẢO HÀNH 5 NĂM & TRỌN ĐỜI
            </span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
