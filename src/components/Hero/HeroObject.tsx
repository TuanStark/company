import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projectsData } from '../../data/projects';
import { sound } from '../../utils/sound';

interface ShowcaseSlide {
  id: string;
  label: string;
  title: string;
  meta: string;
  image: string;
}

const slides: ShowcaseSlide[] = [
  {
    id: 'studio',
    label: '01 · Studio',
    title: 'Thiết kế thủ công từ bản phác thảo đến mã nguồn',
    meta: 'S.T.A.R.K Atelier · TP.HCM',
    image: '/images/brand/hero-studio.jpg',
  },
  {
    id: projectsData[0]?.id || 'm4x',
    label: '02 · WebGL 3D',
    title: projectsData[0]?.title || 'M4X — Trải nghiệm đồ họa 3D',
    meta: projectsData[0]?.metrics.value ? `${projectsData[0].categoryTag} · ${projectsData[0].metrics.value}` : '3D / WebGL',
    image: projectsData[0]?.coverImage || '/images/brand/craft-detail.jpg',
  },
  {
    id: projectsData[1]?.id || 'aura',
    label: '03 · Thương hiệu',
    title: projectsData[1]?.title || 'Trải nghiệm thương hiệu & E-Commerce',
    meta: projectsData[1]?.categoryTag || 'Editorial Design',
    image: projectsData[1]?.coverImage || '/images/brand/team-workspace.jpg',
  },
];

export const HeroObject: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const isVisibleRef = React.useRef(true);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);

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
      mouseX.set(e.clientX / innerWidth - 0.5);
      mouseY.set(e.clientY / innerHeight - 0.5);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  const currentSlide = slides[activeIdx];

  const handleOpenWork = () => {
    sound.playClick();
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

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
      {/* Subtle Single-Tone Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          top: '18%',
          right: '8%',
          width: '560px',
          height: '560px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(49, 92, 255, 0.14) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle Architectural Grid */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '55vw',
          height: '100%',
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at 78% 50%, black 35%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 78% 50%, black 35%, transparent 78%)',
          pointerEvents: 'none',
        }}
      />

      {/* Interactive 3D Showcase Stage */}
      <div
        className="hero-object-stage"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '600px',
          marginRight: 'clamp(1.5rem, 5vw, 5rem)',
          perspective: '1200px',
          pointerEvents: 'auto',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
            backgroundColor: '#13151D',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '14px',
            padding: '12px',
            boxShadow: '0 30px 70px rgba(0, 0, 0, 0.55)',
          }}
        >
          {/* Top Switcher Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
              padding: '4px 6px 12px',
            }}
          >
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {slides.map((s, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={s.id}
                    onClick={() => {
                      sound.playClick();
                      setActiveIdx(idx);
                    }}
                    className="interactive"
                    style={{
                      background: isActive ? 'rgba(49, 92, 255, 0.16)' : 'transparent',
                      border: isActive
                        ? '1px solid rgba(49, 92, 255, 0.45)'
                        : '1px solid rgba(255, 255, 255, 0.08)',
                      color: isActive ? '#FFFFFF' : '#94A3B8',
                      borderRadius: '100px',
                      padding: '5px 12px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      fontWeight: 500,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleOpenWork}
              className="interactive"
              data-cursor="XEM DỰ ÁN"
              aria-label="Xem tất cả dự án"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#E2E8F0',
                borderRadius: '100px',
                width: '28px',
                height: '28px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <ArrowUpRight size={14} />
            </button>
          </div>

          {/* Visual Frame */}
          <div
            onClick={handleOpenWork}
            className="interactive"
            data-cursor="KHÁM PHÁ"
            style={{
              position: 'relative',
              aspectRatio: '16 / 10',
              borderRadius: '8px',
              overflow: 'hidden',
              backgroundColor: '#0A0B10',
              cursor: 'pointer',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSlide.id}
                src={currentSlide.image}
                alt={currentSlide.title}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </AnimatePresence>
          </div>

          {/* Bottom Caption */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              padding: '12px 6px 4px',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.84rem',
                fontWeight: 500,
                color: '#E2E8F0',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {currentSlide.title}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: '#64748B',
                flexShrink: 0,
              }}
            >
              {currentSlide.meta}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
