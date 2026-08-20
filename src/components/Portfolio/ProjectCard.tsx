import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '../../data/projects';
import { M4XViewer } from './M4XViewer';
import { sound } from '../../utils/sound';

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenCaseStudy }) => {
  const isReversed = project.editorialLayout === 'split-right';
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '24px',
        border: '1px solid rgba(20, 20, 22, 0.08)',
        overflow: 'hidden',
        boxShadow: '0 12px 35px rgba(0, 0, 0, 0.02)',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          alignItems: 'stretch',
        }}
      >
        {/* Visual Media Column (Left or Right based on layout) */}
        <div
          style={{
            order: isReversed ? 2 : 1,
            backgroundColor: '#141416',
            minHeight: '440px',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {project.hasInteractive3D && project.model3DType === 'm4x' ? (
            <div style={{ width: '100%', height: '100%', minHeight: '440px' }}>
              <M4XViewer />
            </div>
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                minHeight: '440px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '3rem 2rem',
                background: 'linear-gradient(135deg, #18181B 0%, #0E0E10 100%)',
                position: 'relative',
              }}
            >
              {/* Dynamic Abstract Geometric Canvas Texture */}
              <motion.div
                animate={{
                  rotate: isHovered ? 45 : 0,
                  scale: isHovered ? 1.05 : 1,
                }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  width: '220px',
                  height: '220px',
                  borderRadius: project.categoryTag === 'THƯƠNG MẠI ĐIỆN TỬ' ? '50%' : '20px',
                  border: '1px solid rgba(243, 243, 239, 0.15)',
                  backgroundColor: 'rgba(36, 87, 255, 0.04)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '3.5rem',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    color: '#F3F3EF',
                    opacity: 0.9,
                  }}
                >
                  {project.number}
                </span>
              </motion.div>

              {/* Watermark Logo in Visual Frame */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '20px',
                  left: '24px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: 'rgba(243, 243, 239, 0.4)',
                  letterSpacing: '0.1em',
                }}
              >
                S.T.A.R.K // TÁC PHẨM #{project.number}
              </div>
            </div>
          )}

          {/* Category Tag Badge */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              left: '20px',
              padding: '6px 14px',
              borderRadius: '100px',
              backgroundColor: 'rgba(20, 20, 22, 0.75)',
              backdropFilter: 'blur(10px)',
              color: '#F3F3EF',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.675rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            {project.categoryTag}
          </div>
        </div>

        {/* Editorial Information Column */}
        <div
          style={{
            order: isReversed ? 1 : 2,
            padding: 'clamp(2rem, 4vw, 3.5rem)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '2rem',
          }}
        >
          <div>
            {/* Top Meta Line */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: '1rem',
                borderBottom: '1px solid rgba(20, 20, 22, 0.06)',
                paddingBottom: '0.75rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: '#2457FF',
                  fontWeight: 700,
                }}
              >
                {project.number} // {project.category}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: '#888888',
                }}
              >
                {project.client} — {project.year}
              </span>
            </div>

            {/* Project Title */}
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                color: '#141416',
                marginBottom: '1rem',
              }}
            >
              {project.title}
            </h3>

            {/* Description */}
            <p
              style={{
                fontSize: '0.95rem',
                lineHeight: 1.65,
                color: '#555558',
                marginBottom: '1.75rem',
              }}
            >
              {project.description}
            </p>

            {/* Metric Callout Card */}
            <div
              style={{
                backgroundColor: '#F3F3EF',
                borderRadius: '14px',
                padding: '1rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                border: '1px solid rgba(20, 20, 22, 0.06)',
                marginBottom: '1.75rem',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.725rem', color: '#666668', fontWeight: 600 }}>
                {project.metrics.label}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  color: '#2457FF',
                  lineHeight: 1,
                }}
              >
                {project.metrics.value}
              </span>
            </div>

            {/* Tech Tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.675rem',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    backgroundColor: '#F3F3EF',
                    color: '#444448',
                    fontWeight: 500,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div
            style={{
              paddingTop: '1.25rem',
              borderTop: '1px solid rgba(20, 20, 22, 0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <button
              onClick={() => {
                sound.playClick();
                onOpenCaseStudy(project);
              }}
              className="btn-primary interactive"
              data-cursor="HỒ SƠ"
              style={{
                padding: '12px 24px',
                fontSize: '0.8125rem',
              }}
            >
              <span>XEM HỒ SƠ NGHIÊN CỨU DỰ ÁN</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
