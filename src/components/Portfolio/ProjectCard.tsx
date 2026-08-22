import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { Project } from '../../data/projects';
import { M4XViewer } from './M4XViewer';
import { sound } from '../../utils/sound';

interface ProjectCardProps {
  project: Project;
  onInquireProject?: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onInquireProject,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Gradient accents based on category
  const getCategoryGradient = (cat: string) => {
    switch (cat) {
      case '3D / WEBGL':
        return 'linear-gradient(135deg, #181c2b 0%, #0d111a 100%)';
      case 'THƯƠNG MẠI ĐIỆN TỬ':
        return 'linear-gradient(135deg, #241c2b 0%, #110d1a 100%)';
      case 'SẢN PHẨM SỐ':
        return 'linear-gradient(135deg, #122129 0%, #091319 100%)';
      case 'THIẾT KẾ WEB':
        return 'linear-gradient(135deg, #202022 0%, #111113 100%)';
      default:
        return 'linear-gradient(135deg, #1d1b26 0%, #0e0d14 100%)';
    }
  };

  const getAccentColor = (cat: string) => {
    switch (cat) {
      case '3D / WEBGL':
        return '#315CFF';
      case 'THƯƠNG MẠI ĐIỆN TỬ':
        return '#D946EF';
      case 'SẢN PHẨM SỐ':
        return '#06B6D4';
      case 'THIẾT KẾ WEB':
        return '#10B981';
      default:
        return '#F59E0B';
    }
  };

  const accentColor = getAccentColor(project.categoryTag);

  const handleInquire = () => {
    sound.playClick();
    if (onInquireProject) {
      onInquireProject(project);
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        border: isHovered ? `1px solid ${accentColor}` : '1px solid rgba(20, 20, 22, 0.09)',
        overflow: 'hidden',
        boxShadow: isHovered
          ? '0 18px 40px rgba(0, 0, 0, 0.08)'
          : '0 4px 16px rgba(0, 0, 0, 0.02)',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease',
        transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
      }}
    >
      {/* 1. Window Frame Bar (Mac-OS browser style) */}
      <div
        style={{
          padding: '10px 16px',
          backgroundColor: '#F7F7F5',
          borderBottom: '1px solid rgba(20, 20, 22, 0.06)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        {/* Mac OS Window Dots */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#FF5F56', display: 'inline-block' }} />
          <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#FFBD2E', display: 'inline-block' }} />
          <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: '#27C93F', display: 'inline-block' }} />
        </div>

        {/* Fake URL bar */}
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.675rem',
            color: '#77777A',
            backgroundColor: '#FFFFFF',
            padding: '2px 10px',
            borderRadius: '100px',
            border: '1px solid rgba(20, 20, 22, 0.06)',
            maxWidth: '180px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          stark.digital/{project.id}
        </div>

        {/* Category Tag */}
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.625rem',
            fontWeight: 700,
            color: accentColor,
            backgroundColor: `${accentColor}12`,
            padding: '3px 8px',
            borderRadius: '100px',
            border: `1px solid ${accentColor}25`,
            whiteSpace: 'nowrap',
          }}
        >
          {project.categoryTag}
        </span>
      </div>

      {/* 2. Interactive Preview Window Area */}
      <div
        style={{
          height: '240px',
          backgroundColor: '#111113',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {project.hasInteractive3D && project.model3DType === 'm4x' ? (
          <div style={{ width: '100%', height: '100%' }}>
            <M4XViewer />
          </div>
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              background: getCategoryGradient(project.categoryTag),
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              padding: '1.5rem',
            }}
          >
            {/* Ambient Graphic Accent */}
            <motion.div
              animate={{
                scale: isHovered ? 1.08 : 1,
                rotate: isHovered ? 5 : 0,
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: '110px',
                height: '110px',
                borderRadius: project.categoryTag === 'THƯƠNG MẠI ĐIỆN TỬ' ? '50%' : '18px',
                border: `1px solid ${accentColor}40`,
                backgroundColor: `${accentColor}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 12px 30px ${accentColor}20`,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.5rem',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: '-0.02em',
                }}
              >
                {project.number}
              </span>
            </motion.div>

            {/* Quick Badge at bottom of preview */}
            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                left: '14px',
                right: '14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                color: 'rgba(255, 255, 255, 0.65)',
              }}
            >
              <span>{project.client}</span>
              <span style={{ color: accentColor, fontWeight: 700 }}>
                {project.metrics.value}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 3. Card Content Information */}
      <div
        style={{
          padding: '1.25rem 1.25rem 1.15rem',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'space-between',
          gap: '1rem',
        }}
      >
        <div>
          {/* Header line: Title */}
          <div style={{ marginBottom: '0.5rem' }}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.15rem',
                fontWeight: 700,
                color: '#141416',
                letterSpacing: '-0.01em',
                lineHeight: 1.3,
                margin: 0,
              }}
            >
              {project.title}
            </h3>
          </div>

          {/* Short Description */}
          <p
            style={{
              fontSize: '0.85rem',
              lineHeight: 1.55,
              color: '#555558',
              margin: '0 0 0.85rem 0',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {project.description}
          </p>

          {/* Technology Badges */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.625rem',
                  padding: '3px 8px',
                  borderRadius: '6px',
                  backgroundColor: '#F3F3EF',
                  color: '#444448',
                  fontWeight: 500,
                }}
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.625rem',
                  padding: '3px 6px',
                  borderRadius: '6px',
                  backgroundColor: '#F3F3EF',
                  color: '#888888',
                }}
              >
                +{project.tags.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* 4. Action Row Footer: Direct Conversion Button */}
        <div
          style={{
            paddingTop: '0.85rem',
            borderTop: '1px solid rgba(20, 20, 22, 0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
          }}
        >
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#888888' }}>
            {project.year} • {project.categoryTag}
          </div>

          <button
            onClick={handleInquire}
            className="interactive"
            style={{
              background: isHovered ? '#141416' : '#F3F3EF',
              border: '1px solid rgba(20, 20, 22, 0.08)',
              borderRadius: '100px',
              padding: '7px 16px',
              fontSize: '0.785rem',
              fontWeight: 700,
              fontFamily: 'var(--font-body)',
              color: isHovered ? '#FFFFFF' : '#141416',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.25s ease',
            }}
          >
            <Sparkles size={12} color={isHovered ? '#FFD700' : 'var(--color-accent)'} />
            <span>Tư vấn mẫu này</span>
            <ArrowUpRight size={13} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
