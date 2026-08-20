import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { techStackData, TechLayer } from '../../data/techStackData';
import { sound } from '../../utils/sound';
import { Layout, Server, Cloud, Cpu, Sparkles, Terminal, Compass, CheckCircle2 } from 'lucide-react';

export const TechStack: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<TechLayer>(techStackData[0]);

  const getLayerIcon = (id: string) => {
    switch (id) {
      case 'frontend':
        return <Layout size={20} color="#2457FF" />;
      case 'creative':
        return <Cpu size={20} color="#2457FF" />;
      case 'motion':
        return <Compass size={20} color="#2457FF" />;
      case 'backend':
        return <Server size={20} color="#2457FF" />;
      case 'performance':
        return <Cloud size={20} color="#2457FF" />;
      default:
        return <Terminal size={20} color="#2457FF" />;
    }
  };

  const techBadges = [
    'React 18',
    'Next.js 14',
    'TypeScript',
    'Three.js',
    'React Three Fiber',
    'GSAP ScrollTrigger',
    'Shader GLSL',
    'Headless Shopify',
    'Vercel Edge CDN',
  ];

  return (
    <section
      id="tech-stack"
      style={{
        paddingTop: 'clamp(5.5rem, 11vh, 8.5rem)',
        paddingBottom: 'clamp(5.5rem, 11vh, 8.5rem)',
        backgroundColor: '#E8E8E3',
        position: 'relative',
        borderTop: '1px solid rgba(20, 20, 22, 0.08)',
      }}
    >
      <div className="stark-container">
        
        {/* Section Header */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: 'clamp(3rem, 5vw, 4.5rem)',
            borderBottom: '1px solid rgba(20, 20, 22, 0.08)',
            paddingBottom: '2rem',
          }}
        >
          <div>
            <span className="section-tag">09 — CÔNG NGHỆ THỰC THI // NỀN TẢNG KỸ THUẬT</span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.3rem, 5vw, 4.4rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.02,
                color: '#141416',
                textTransform: 'uppercase',
              }}
            >
              CÔNG NGHỆ ĐẰNG SAU
              <br />
              <span style={{ color: '#2457FF' }}>TRẢI NGHIỆM ĐỈNH CAO.</span>
            </h2>
          </div>

          <div style={{ maxWidth: '460px' }}>
            <p style={{ color: '#444448', fontSize: '1rem', lineHeight: 1.6, fontWeight: 500, margin: 0 }}>
              Chúng tôi không phô diễn công nghệ như một bản lý lịch lập trình. Chúng tôi xem mã nguồn là khung xương kiến trúc vô hình nâng đỡ và kiến tạo nên những trải nghiệm số hoàn hảo.
            </p>
          </div>
        </div>

        {/* Interactive Layer Explorer */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'clamp(2rem, 4vw, 3.5rem)',
            alignItems: 'start',
            marginBottom: '3rem',
          }}
        >
          {/* Left Column: 5 Technology Outcome Categories */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {techStackData.map((layer) => {
              const isSelected = activeLayer.id === layer.id;
              return (
                <motion.div
                  key={layer.id}
                  onClick={() => {
                    sound.playClick();
                    setActiveLayer(layer);
                  }}
                  onMouseEnter={() => {
                    sound.playHover();
                    setActiveLayer(layer);
                  }}
                  className="interactive"
                  data-cursor="TẦNG CÔNG NGHỆ"
                  style={{
                    padding: '1.25rem 1.75rem',
                    borderRadius: '16px',
                    backgroundColor: isSelected ? '#111113' : '#FFFFFF',
                    color: isSelected ? '#F3F3EF' : '#141416',
                    border: isSelected ? '1px solid #111113' : '1px solid rgba(20, 20, 22, 0.06)',
                    cursor: 'pointer',
                    boxShadow: isSelected
                      ? '0 15px 35px rgba(0, 0, 0, 0.12)'
                      : '0 4px 12px rgba(0, 0, 0, 0.01)',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {getLayerIcon(layer.id)}
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.725rem',
                          color: '#2457FF',
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                        }}
                      >
                        {layer.number} // {layer.name}
                      </span>
                    </div>

                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        color: isSelected ? '#FFFFFF' : '#2457FF',
                      }}
                    >
                      {layer.metrics.value}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      lineHeight: 1.25,
                      marginBottom: '0.25rem',
                    }}
                  >
                    {layer.category}
                  </h3>

                  <p
                    style={{
                      color: isSelected ? '#AAAAAA' : '#666668',
                      fontSize: '0.825rem',
                      lineHeight: 1.45,
                      margin: 0,
                    }}
                  >
                    {layer.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Sticky Active Layer Breakdown Card */}
          <div
            style={{
              position: 'sticky',
              top: '100px',
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: 'clamp(2rem, 3.5vw, 3rem)',
              border: '1px solid rgba(20, 20, 22, 0.08)',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.03)',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLayer.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                {/* Layer Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                  <div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: '#2457FF',
                        fontWeight: 700,
                      }}
                    >
                      TRỌNG TÂM KỸ THUẬT // {activeLayer.name}
                    </span>
                    <h4
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: '#141416',
                        marginTop: '4px',
                        lineHeight: 1.2,
                      }}
                    >
                      {activeLayer.headline}
                    </h4>
                  </div>

                  <div style={{ textAlign: 'right', flexShrink: 0, paddingLeft: '1rem' }}>
                    <p
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '2.2rem',
                        fontWeight: 800,
                        color: '#2457FF',
                        lineHeight: 1,
                        margin: 0,
                      }}
                    >
                      {activeLayer.metrics.value}
                    </p>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#777778', marginTop: '2px' }}>
                      {activeLayer.metrics.label}
                    </p>
                  </div>
                </div>

                {/* Key Benefits Callout */}
                <div
                  style={{
                    backgroundColor: 'rgba(36, 87, 255, 0.05)',
                    padding: '1rem 1.25rem',
                    borderRadius: '12px',
                    borderLeft: '4px solid #2457FF',
                    border: '1px solid rgba(20, 20, 22, 0.06)',
                    marginBottom: '1.5rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <Sparkles size={15} color="#2457FF" />
                    <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#2457FF' }}>
                      GIÁ TRỊ THƯƠNG MẠI CHO KHÁCH HÀNG:
                    </strong>
                  </div>
                  <p style={{ color: '#222224', fontSize: '0.875rem', lineHeight: 1.45, fontWeight: 500, margin: 0 }}>
                    {activeLayer.keyBenefits}
                  </p>
                </div>

                {/* Core Technologies List */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: '#777778',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '0.6rem',
                    }}
                  >
                    CÔNG NGHỆ THỰC THI CHÍNH
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {activeLayer.technologies.map((t) => (
                      <div
                        key={t.name}
                        style={{
                          padding: '9px 14px',
                          backgroundColor: '#F3F3EF',
                          borderRadius: '10px',
                          border: '1px solid rgba(20, 20, 22, 0.06)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'baseline',
                          gap: '10px',
                        }}
                      >
                        <div>
                          <strong style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: '#141416' }}>
                            {t.name}
                          </strong>
                          <span style={{ display: 'block', fontSize: '0.75rem', color: '#666668', marginTop: '1px' }}>
                            {t.highlight}
                          </span>
                        </div>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.65rem',
                            padding: '2px 8px',
                            borderRadius: '100px',
                            backgroundColor: '#FFFFFF',
                            color: '#2457FF',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            border: '1px solid rgba(36, 87, 255, 0.15)',
                          }}
                        >
                          {t.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Specific Capabilities Checklist */}
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: '#777778',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '0.6rem',
                    }}
                  >
                    TIÊU CHUẨN ĐO LƯỜNG ĐƯỢC
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                    {activeLayer.capabilities.map((cap, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.825rem', color: '#444448' }}>
                        <CheckCircle2 size={14} color="#2457FF" style={{ flexShrink: 0 }} />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Subtly Exposed Technology Badges Ribbon */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            padding: '1.25rem 2rem',
            border: '1px solid rgba(20, 20, 22, 0.08)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: '#888888',
              letterSpacing: '0.08em',
              fontWeight: 600,
            }}
          >
            HỆ SINH THÁI CÔNG NGHỆ TÍCH HỢP:
          </span>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {techBadges.map((badge) => (
              <span
                key={badge}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  padding: '5px 12px',
                  borderRadius: '100px',
                  backgroundColor: '#F3F3EF',
                  border: '1px solid rgba(20, 20, 22, 0.08)',
                  color: '#222226',
                  fontWeight: 600,
                }}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
