import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight, Eye } from 'lucide-react';
import { Project } from '../../data/projects';
import { sound } from '../../utils/sound';

interface ProjectCardProps {
  project: Project;
  onInquireProject?: (project: Project) => void;
  onSelectProject?: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onInquireProject,
  onSelectProject,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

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

  const handleInquire = (e: React.MouseEvent) => {
    e.stopPropagation();
    sound.playClick();
    if (onInquireProject) {
      onInquireProject(project);
    } else {
      window.open('https://zalo.me/0845663357', '_blank');
    }
  };

  const handleCardClick = () => {
    if (onSelectProject) {
      sound.playClick();
      onSelectProject(project);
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
      onClick={handleCardClick}
      className="interactive"
      data-cursor={onSelectProject ? "XEM CHI TIẾT" : undefined}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '20px',
        border: isHovered ? `1px solid ${accentColor}` : '1px solid rgba(20, 20, 22, 0.09)',
        overflow: 'hidden',
        boxShadow: isHovered
          ? '0 20px 45px rgba(0, 0, 0, 0.09)'
          : '0 4px 16px rgba(0, 0, 0, 0.02)',
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease',
        transform: isHovered ? 'translateY(-5px)' : 'translateY(0)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        cursor: onSelectProject ? 'pointer' : 'default',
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

      {/* 2. Project Cover Image Preview Window */}
      <div
        style={{
          height: '240px',
          backgroundColor: '#111113',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Real Cover Image */}
        <motion.img
          src={project.coverImage}
          alt={project.title}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          animate={{
            scale: isHovered ? 1.07 : 1,
          }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            filter: imageLoaded ? 'none' : 'blur(8px)',
            transition: 'filter 0.3s ease',
          }}
        />

        {/* Dark Scrim Gradient for text legibility & premium tone */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(14, 14, 16, 0.9) 0%, rgba(14, 14, 16, 0.25) 50%, rgba(14, 14, 16, 0.4) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Top Badges */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            right: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.625rem',
              fontWeight: 700,
              color: '#FFFFFF',
              backgroundColor: 'rgba(15, 15, 18, 0.75)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              padding: '3px 9px',
              borderRadius: '100px',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              letterSpacing: '0.04em',
            }}
          >
            {project.number} // {project.year}
          </span>

          {project.hasInteractive3D && (
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.585rem',
                fontWeight: 800,
                color: '#FFD700',
                backgroundColor: 'rgba(0, 0, 0, 0.75)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                padding: '3px 8px',
                borderRadius: '100px',
                border: '1px solid rgba(255, 215, 0, 0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <Sparkles size={10} />
              <span>3D WEBGL</span>
            </span>
          )}
        </div>

        {/* Bottom Bar: Client Name & Key Metric */}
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
            fontSize: '0.7rem',
            color: 'rgba(255, 255, 255, 0.95)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        >
          <span style={{ fontWeight: 600, letterSpacing: '0.02em', textShadow: '0 2px 6px rgba(0,0,0,0.8)' }}>
            {project.client}
          </span>
          <span
            style={{
              color: '#FFFFFF',
              backgroundColor: accentColor,
              fontWeight: 800,
              fontSize: '0.675rem',
              padding: '2px 9px',
              borderRadius: '6px',
              boxShadow: `0 2px 10px ${accentColor}60`,
            }}
          >
            {project.metrics.value}
          </span>
        </div>

        {/* Hover Eye indicator on image */}
        {onSelectProject && (
          <motion.div
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 3,
              backgroundColor: 'rgba(20, 20, 24, 0.85)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              padding: '8px 16px',
              borderRadius: '100px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: '#FFFFFF',
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              fontWeight: 600,
              pointerEvents: 'none',
            }}
          >
            <Eye size={13} color="var(--color-accent)" />
            <span>Xem Case Study</span>
          </motion.div>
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
            data-cursor="NHẮN ZALO"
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
            <span>Tư vấn qua Zalo</span>
            <ArrowUpRight size={13} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
