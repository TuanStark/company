import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Sparkles, Terminal, Code2, ArrowUpRight } from 'lucide-react';
import { Project, projectsData } from '../../data/projects';
import { sound } from '../../utils/sound';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onNextProject: (nextId: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onNextProject,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Lock body scroll and handle ESC key
  useEffect(() => {
    if (project) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          sound.playClick();
          onClose();
        }
      };

      window.addEventListener('keydown', handleKeyDown);

      // Reset scroll position to top when project changes
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
      }

      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = projectsData.findIndex((p) => p.id === project.id);
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        data-lenis-prevent="true"
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(8, 8, 10, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          zIndex: 9999,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 'clamp(8px, 1.5vh, 24px) clamp(8px, 2vw, 20px)',
          overflow: 'hidden',
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            sound.playClick();
            onClose();
          }
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          data-lenis-prevent="true"
          style={{
            width: '100%',
            maxWidth: '920px',
            maxHeight: '94dvh',
            height: '100%',
            backgroundColor: '#FFFFFF',
            borderRadius: 'clamp(14px, 2vw, 24px)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 30px 90px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(0,0,0,0.06)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            position: 'relative',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Custom Scrollbar Styles for the Modal */}
          <style>{`
            .project-modal-scroll {
              scrollbar-width: thin;
              scrollbar-color: rgba(20, 20, 24, 0.25) transparent;
            }
            .project-modal-scroll::-webkit-scrollbar {
              width: 7px;
            }
            .project-modal-scroll::-webkit-scrollbar-track {
              background: transparent;
            }
            .project-modal-scroll::-webkit-scrollbar-thumb {
              background-color: rgba(20, 20, 24, 0.22);
              border-radius: 10px;
            }
            .project-modal-scroll::-webkit-scrollbar-thumb:hover {
              background-color: var(--color-accent, #315CFF);
            }
          `}</style>

          {/* 1. STICKY TOP HEADER */}
          <div
            style={{
              padding: 'clamp(1rem, 2.5vw, 1.75rem) clamp(1.25rem, 3vw, 2.25rem)',
              borderBottom: '1px solid rgba(20, 20, 22, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              backgroundColor: '#F7F7F4',
              flexShrink: 0,
              zIndex: 10,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.685rem',
                    color: 'var(--color-accent)',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                  }}
                >
                  HỒ SƠ DỰ ÁN // {project.number} — {project.categoryTag}
                </span>
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.25rem, 2.4vw, 1.85rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                  color: '#141416',
                  margin: 0,
                }}
              >
                {project.title}
              </h2>
            </div>

            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(20, 20, 22, 0.12)',
                color: '#141416',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
                transition: 'all 0.2s ease',
              }}
              className="interactive"
              data-cursor="ĐÓNG"
            >
              <X size={18} />
            </button>
          </div>

          {/* 2. SCROLLABLE INNER BODY */}
          <div
            ref={scrollContainerRef}
            className="project-modal-scroll"
            data-lenis-prevent="true"
            style={{
              flex: 1,
              overflowY: 'auto',
              WebkitOverflowScrolling: 'touch',
              backgroundColor: '#FFFFFF',
            }}
          >
            {/* Hero Cover Image Banner */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 'clamp(220px, 32vw, 360px)',
                backgroundColor: '#141416',
                overflow: 'hidden',
              }}
            >
              <img
                src={project.coverImage}
                alt={project.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(14, 14, 16, 0.85) 0%, rgba(14, 14, 16, 0.2) 50%, transparent 100%)',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '20px',
                  right: '20px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                  pointerEvents: 'none',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.725rem',
                    color: '#FFFFFF',
                    backgroundColor: 'rgba(0,0,0,0.65)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    padding: '5px 14px',
                    borderRadius: '100px',
                    border: '1px solid rgba(255,255,255,0.18)',
                  }}
                >
                  {project.brief}
                </span>

                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.725rem',
                    color: '#FFFFFF',
                    backgroundColor: 'var(--color-accent)',
                    fontWeight: 700,
                    padding: '5px 14px',
                    borderRadius: '100px',
                    boxShadow: '0 4px 12px rgba(49, 92, 255, 0.4)',
                  }}
                >
                  {project.metrics.label}: {project.metrics.value}
                </span>
              </div>
            </div>

            {/* Content Details */}
            <div style={{ padding: 'clamp(1.5rem, 3.5vw, 2.75rem)' }}>
              
              {/* Meta Info Pill Bar */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1.25rem',
                  paddingBottom: '1.5rem',
                  marginBottom: '2rem',
                  borderBottom: '1px solid rgba(20, 20, 22, 0.08)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.775rem',
                  color: '#666668',
                }}
              >
                <div>
                  <span style={{ color: '#999999' }}>ĐỐI TÁC: </span>
                  <strong style={{ color: '#141416' }}>{project.client}</strong>
                </div>
                <div>
                  <span style={{ color: '#999999' }}>NĂM: </span>
                  <strong style={{ color: '#141416' }}>{project.year}</strong>
                </div>
                <div>
                  <span style={{ color: '#999999' }}>LĨNH VỰC: </span>
                  <strong style={{ color: '#141416' }}>{project.category}</strong>
                </div>
              </div>

              {/* Executive Overview */}
              <div style={{ marginBottom: '2.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
                  TỔNG QUAN CHIẾN LƯỢC
                </h3>
                <p style={{ fontSize: '1.025rem', lineHeight: 1.7, color: '#222226', fontWeight: 500, margin: 0 }}>
                  {project.caseStudy.overview}
                </p>
              </div>

              {/* Challenge & Approach Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '1.25rem',
                  marginBottom: '2.5rem',
                }}
              >
                <div
                  style={{
                    padding: '1.5rem',
                    backgroundColor: '#F7F7F4',
                    borderRadius: '16px',
                    border: '1px solid rgba(20, 20, 22, 0.06)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
                    <Terminal size={16} color="var(--color-accent)" />
                    <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#141416' }}>
                      THÁCH THỨC KỸ THUẬT & TRẢI NGHIỆM
                    </strong>
                  </div>
                  <p style={{ color: '#555558', fontSize: '0.875rem', lineHeight: 1.65, margin: 0 }}>
                    {project.caseStudy.challenge}
                  </p>
                </div>

                <div
                  style={{
                    padding: '1.5rem',
                    backgroundColor: '#F7F7F4',
                    borderRadius: '16px',
                    border: '1px solid rgba(20, 20, 22, 0.06)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
                    <Sparkles size={16} color="var(--color-accent)" />
                    <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#141416' }}>
                      GIẢI PHÁP & PHƯƠNG PHÁP TIẾP CẬN
                    </strong>
                  </div>
                  <p style={{ color: '#555558', fontSize: '0.875rem', lineHeight: 1.65, margin: 0 }}>
                    {project.caseStudy.approach}
                  </p>
                </div>
              </div>

              {/* Design & Interaction Highlights */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '1.5rem',
                  marginBottom: '2.5rem',
                }}
              >
                <div>
                  <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
                    ĐIỂM NHẤN THIẾT KẾ THỊ GIÁC:
                  </h4>
                  <ul style={{ paddingLeft: '1.25rem', margin: 0, color: '#444448', fontSize: '0.875rem', lineHeight: 1.75 }}>
                    {project.caseStudy.designHighlights.map((item, idx) => (
                      <li key={idx} style={{ marginBottom: '6px' }}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
                    CHUYỂN ĐỘNG & TƯƠNG TÁC:
                  </h4>
                  <ul style={{ paddingLeft: '1.25rem', margin: 0, color: '#444448', fontSize: '0.875rem', lineHeight: 1.75 }}>
                    {project.caseStudy.interactionHighlights.map((item, idx) => (
                      <li key={idx} style={{ marginBottom: '6px' }}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tech Stack & Outcomes */}
              <div
                style={{
                  padding: '1.5rem',
                  backgroundColor: '#141416',
                  borderRadius: '16px',
                  color: '#FFFFFF',
                  marginBottom: '2rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                  <Code2 size={16} color="var(--color-accent)" />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888' }}>
                    CÔNG NGHỆ & NGĂN XẾP KỸ THUẬT:
                  </span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1.5rem' }}>
                  {project.caseStudy.technicalStack.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        padding: '4px 10px',
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        borderRadius: '100px',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#E0E0E0',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-accent)', display: 'block', marginBottom: '0.5rem' }}>
                  KẾT QUẢ ĐO LƯỜNG ĐƯỢC:
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {project.caseStudy.outcomes.map((out, idx) => (
                    <div key={idx} style={{ fontSize: '0.85rem', color: '#DDDDDD', display: 'flex', gap: '8px' }}>
                      <span style={{ color: 'var(--color-accent)' }}>→</span>
                      <span>{out}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonial if present */}
              {project.caseStudy.testimonial && (
                <div
                  style={{
                    borderLeft: '3px solid var(--color-accent)',
                    paddingLeft: '1.5rem',
                    marginBottom: '2.5rem',
                  }}
                >
                  <p style={{ fontStyle: 'italic', fontSize: '0.95rem', color: '#444448', lineHeight: 1.6, margin: '0 0 0.5rem 0' }}>
                    "{project.caseStudy.testimonial.quote}"
                  </p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#141416', fontWeight: 700, margin: 0 }}>
                    {project.caseStudy.testimonial.author} — <span style={{ color: '#777778', fontWeight: 400 }}>{project.caseStudy.testimonial.role}</span>
                  </p>
                </div>
              )}

              {/* Direct Zalo Consultation in Modal Body */}
              <div
                style={{
                  padding: '1.5rem',
                  backgroundColor: 'rgba(49, 92, 255, 0.05)',
                  borderRadius: '16px',
                  border: '1px solid rgba(49, 92, 255, 0.15)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <h4 style={{ margin: '0 0 4px 0', fontSize: '0.95rem', color: '#141416', fontWeight: 700 }}>
                    Bạn muốn phát triển dự án tương tự {project.client}?
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.825rem', color: '#666668' }}>
                    Nhắn Zalo trực tiếp để nhận tư vấn kỹ thuật và bảng báo giá chi tiết.
                  </p>
                </div>
                <a
                  href="https://zalo.me/0845663357"
                  target="_blank"
                  rel="noreferrer"
                  className="interactive"
                  data-cursor="NHẮN ZALO"
                  onClick={() => sound.playClick()}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: 'var(--color-accent)',
                    color: '#FFFFFF',
                    padding: '10px 22px',
                    borderRadius: '100px',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    boxShadow: '0 4px 14px rgba(49, 92, 255, 0.3)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span>NHẮN ZALO NGAY</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>

          {/* 3. STICKY BOTTOM FOOTER */}
          <div
            style={{
              padding: '1rem clamp(1.25rem, 3vw, 2.25rem)',
              backgroundColor: '#F7F7F4',
              borderTop: '1px solid rgba(20, 20, 22, 0.08)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
              flexShrink: 0,
              zIndex: 10,
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.725rem', color: '#888888' }}>
              DỰ ÁN TIẾP THEO:
            </span>

            <button
              onClick={() => onNextProject(nextProject.id)}
              className="interactive"
              data-cursor="TIẾP THEO"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                fontSize: '0.825rem',
                fontWeight: 700,
                color: '#141416',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
              onMouseOver={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--color-accent)')}
              onMouseOut={(e) => ((e.currentTarget as HTMLElement).style.color = '#141416')}
            >
              <span>{nextProject.title}</span>
              <ArrowRight size={15} color="var(--color-accent)" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
