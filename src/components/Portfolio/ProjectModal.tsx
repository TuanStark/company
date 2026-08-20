import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, CheckCircle2, Sparkles, Terminal, Code2 } from 'lucide-react';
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
  if (!project) return null;

  const currentIndex = projectsData.findIndex((p) => p.id === project.id);
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(17, 17, 19, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          zIndex: 9980,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          padding: 'clamp(1rem, 3vw, 3rem)',
          overflowY: 'auto',
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            sound.playClick();
            onClose();
          }
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: '100%',
            maxWidth: '920px',
            backgroundColor: '#FFFFFF',
            borderRadius: '28px',
            border: '1px solid rgba(20, 20, 22, 0.08)',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.3)',
            overflow: 'hidden',
            margin: 'auto',
          }}
        >
          {/* Modal Header */}
          <div
            style={{
              padding: 'clamp(1.75rem, 3vw, 2.5rem)',
              borderBottom: '1px solid rgba(20, 20, 22, 0.08)',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '1rem',
              backgroundColor: '#F3F3EF',
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: '#2457FF',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  display: 'block',
                  marginBottom: '4px',
                }}
              >
                HỒ SƠ DỰ ÁN // {project.number} — {project.category}
              </span>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.8rem, 3.5vw, 2.75rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                  color: '#141416',
                }}
              >
                {project.title}
              </h2>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '6px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#777778' }}>
                <span>ĐỐI TÁC: {project.client}</span>
                <span>•</span>
                <span>NĂM THỰC HIỆN: {project.year}</span>
              </div>
            </div>

            <button
              onClick={() => {
                sound.playClick();
                onClose();
              }}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(20, 20, 22, 0.1)',
                color: '#141416',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.04)',
                transition: 'all 0.2s ease',
              }}
              className="interactive"
              data-cursor="ĐÓNG"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Body */}
          <div style={{ padding: 'clamp(1.75rem, 3.5vw, 3rem)' }}>
            
            {/* Executive Overview */}
            <div style={{ marginBottom: '2.5rem' }}>
              <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>
                TỔNG QUAN CHIẾN LƯỢC
              </h3>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.65, color: '#222226', fontWeight: 500 }}>
                {project.caseStudy.overview}
              </p>
            </div>

            {/* Challenge & Approach Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2.5rem',
              }}
            >
              <div
                style={{
                  padding: '1.5rem',
                  backgroundColor: '#F3F3EF',
                  borderRadius: '16px',
                  border: '1px solid rgba(20, 20, 22, 0.06)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
                  <Terminal size={16} color="#2457FF" />
                  <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#141416' }}>
                    THÁCH THỨC KỸ THUẬT & TRẢI NGHIỆM
                  </strong>
                </div>
                <p style={{ color: '#555558', fontSize: '0.875rem', lineHeight: 1.6, margin: 0 }}>
                  {project.caseStudy.challenge}
                </p>
              </div>

              <div
                style={{
                  padding: '1.5rem',
                  backgroundColor: '#F3F3EF',
                  borderRadius: '16px',
                  border: '1px solid rgba(20, 20, 22, 0.06)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
                  <Sparkles size={16} color="#2457FF" />
                  <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#141416' }}>
                    GIẢI PHÁP & PHƯƠNG PHÁP TIẾP CẬN
                  </strong>
                </div>
                <p style={{ color: '#555558', fontSize: '0.875rem', lineHeight: 1.6, margin: 0 }}>
                  {project.caseStudy.approach}
                </p>
              </div>
            </div>

            {/* Design & Interaction Highlights */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem',
                marginBottom: '2.5rem',
                paddingTop: '2rem',
                borderTop: '1px solid rgba(20, 20, 22, 0.08)',
              }}
            >
              <div>
                <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                  ĐIỂM NHẤN THIẾT KẾ & THỊ GIÁC
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {project.caseStudy.designHighlights.map((dh, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.875rem', color: '#333336' }}>
                      <CheckCircle2 size={15} color="#2457FF" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{dh}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                  BIÊN ĐẠO CHUYỂN ĐỘNG & TƯƠNG TÁC
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {project.caseStudy.interactionHighlights.map((ih, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.875rem', color: '#333336' }}>
                      <CheckCircle2 size={15} color="#2457FF" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{ih}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Technical Stack & Measured Outcomes */}
            <div
              style={{
                backgroundColor: '#141416',
                color: '#F3F3EF',
                borderRadius: '20px',
                padding: '1.75rem',
                marginBottom: '2rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
                <Code2 size={18} color="#2457FF" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#AAAAAA' }}>
                  KIẾN TRÚC CÔNG NGHỆ ÁP DỤNG
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '1.5rem' }}>
                {project.caseStudy.technicalStack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      padding: '5px 12px',
                      borderRadius: '100px',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      color: '#F3F3EF',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#2457FF', display: 'block', marginBottom: '0.5rem' }}>
                KẾT QUẢ ĐO LƯỜNG ĐƯỢC:
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {project.caseStudy.outcomes.map((out, idx) => (
                  <div key={idx} style={{ fontSize: '0.85rem', color: '#DDDDDD', display: 'flex', gap: '8px' }}>
                    <span style={{ color: '#2457FF' }}>→</span>
                    <span>{out}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonial if present */}
            {project.caseStudy.testimonial && (
              <div
                style={{
                  borderLeft: '3px solid #2457FF',
                  paddingLeft: '1.5rem',
                  marginTop: '1.5rem',
                  marginBottom: '2rem',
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
          </div>

          {/* Modal Footer: Next Project Jump */}
          <div
            style={{
              padding: '1.25rem 2.5rem',
              backgroundColor: '#F3F3EF',
              borderTop: '1px solid rgba(20, 20, 22, 0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888' }}>
              DỰ ÁN TIẾP THEO TRONG DANH SÁCH:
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
                fontSize: '0.875rem',
                fontWeight: 700,
                color: '#141416',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
              onMouseOver={(e) => ((e.currentTarget as HTMLElement).style.color = '#2457FF')}
              onMouseOut={(e) => ((e.currentTarget as HTMLElement).style.color = '#141416')}
            >
              <span>{nextProject.title}</span>
              <ArrowRight size={16} color="#2457FF" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
