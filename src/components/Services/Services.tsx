import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { servicesData, ServiceItem } from '../../data/services';
import { ServicePreviewCanvas } from './ServicePreviewCanvas';
import { sound } from '../../utils/sound';
import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';

export const Services: React.FC = () => {
  const [activeService, setActiveService] = useState<ServiceItem>(servicesData[0]);

  return (
    <section
      id="services"
      style={{
        paddingTop: 'clamp(5.5rem, 11vh, 8.5rem)',
        paddingBottom: 'clamp(5.5rem, 11vh, 8.5rem)',
        backgroundColor: '#F3F3EF',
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
            <span className="section-tag">05 — DỊCH VỤ CỐT LÕI // CHUYÊN MÔN THỰC THI</span>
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
              CHÚNG TÔI XÂY DỰNG GÌ
              <br />
              <span style={{ color: '#2457FF' }}>CHO DOANH NGHIỆP CỦA BẠN.</span>
            </h2>
          </div>

          <div style={{ maxWidth: '440px' }}>
            <p style={{ color: '#444448', fontSize: '1rem', lineHeight: 1.6, fontWeight: 500, margin: 0 }}>
              8 lĩnh vực chuyên môn được thiết kế nhằm giải quyết các bài toán thương mại trọng yếu, nâng tầm giá trị thương hiệu và tạo ra sự khác biệt rõ nét trên thị trường.
            </p>
          </div>
        </div>

        {/* 2-Column Split: Interactive Services List (Left) + Sticky Interactive Preview Deck (Right) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'clamp(2rem, 4vw, 3.5rem)',
            alignItems: 'start',
          }}
        >
          {/* Left Column: 8 Core Services List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {servicesData.map((service) => {
              const isSelected = activeService.id === service.id;
              return (
                <motion.div
                  key={service.id}
                  onClick={() => {
                    sound.playClick();
                    setActiveService(service);
                  }}
                  onMouseEnter={() => {
                    sound.playHover();
                    setActiveService(service);
                  }}
                  className="interactive"
                  data-cursor="CHỌN"
                  style={{
                    padding: '1.25rem 1.75rem',
                    borderRadius: '16px',
                    backgroundColor: isSelected ? '#141416' : '#FFFFFF',
                    color: isSelected ? '#F3F3EF' : '#141416',
                    border: isSelected ? '1px solid #141416' : '1px solid rgba(20, 20, 22, 0.08)',
                    cursor: 'pointer',
                    boxShadow: isSelected
                      ? '0 15px 35px rgba(0, 0, 0, 0.12)'
                      : '0 4px 12px rgba(0, 0, 0, 0.02)',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: isSelected ? '#2457FF' : '#888888',
                        fontWeight: 700,
                      }}
                    >
                      {service.number} // DỊCH VỤ CỐT LÕI
                    </span>
                    <ArrowUpRight size={16} color={isSelected ? '#2457FF' : '#888888'} />
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      letterSpacing: '-0.01em',
                      lineHeight: 1.25,
                      marginBottom: '0.35rem',
                    }}
                  >
                    {service.name}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.85rem',
                      lineHeight: 1.5,
                      color: isSelected ? '#B0B0B5' : '#666668',
                      margin: 0,
                    }}
                  >
                    {service.headline}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Sticky Live Simulation & Deliverables Deck */}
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
                key={activeService.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                {/* Header of Active Service */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: '#2457FF',
                      fontWeight: 700,
                    }}
                  >
                    CHI TIẾT CHUYÊN MÔN // {activeService.number}
                  </span>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.75rem',
                      fontWeight: 800,
                      color: '#141416',
                      marginTop: '4px',
                    }}
                  >
                    {activeService.name}
                  </h3>
                </div>

                {/* Interactive Simulation Viewport */}
                <div
                  style={{
                    height: '180px',
                    backgroundColor: '#141416',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    marginBottom: '1.75rem',
                    position: 'relative',
                    border: '1px solid rgba(20, 20, 22, 0.1)',
                  }}
                >
                  <ServicePreviewCanvas type={activeService.previewType} />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '10px',
                      right: '12px',
                      padding: '4px 10px',
                      backgroundColor: 'rgba(255, 255, 255, 0.15)',
                      backdropFilter: 'blur(8px)',
                      borderRadius: '100px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      color: '#F3F3EF',
                    }}
                  >
                    MÔ PHỎNG THỰC THI TRỰC TIẾP
                  </div>
                </div>

                {/* Business Challenge Box */}
                <div
                  style={{
                    backgroundColor: 'rgba(36, 87, 255, 0.05)',
                    padding: '1rem 1.25rem',
                    borderRadius: '14px',
                    borderLeft: '4px solid #2457FF',
                    marginBottom: '1.5rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <AlertCircle size={15} color="#2457FF" />
                    <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#2457FF' }}>
                      BÀI TOÁN KINH DOANH ĐƯỢC GIẢI QUYẾT:
                    </strong>
                  </div>
                  <p style={{ color: '#2A2A2E', fontSize: '0.875rem', lineHeight: 1.5, margin: 0, fontWeight: 500 }}>
                    {activeService.businessChallenge}
                  </p>
                </div>

                {/* Deliverables Checklist */}
                <div style={{ marginBottom: '1.75rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: '#888888',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '0.75rem',
                    }}
                  >
                    HẠNG MỤC BÀN GIAO CHUẨN MỰC
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {activeService.deliverables.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.85rem', color: '#333336' }}>
                        <CheckCircle2 size={15} color="#2457FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Related Featured Project Link */}
                <div
                  style={{
                    borderTop: '1px solid rgba(20, 20, 22, 0.08)',
                    paddingTop: '1.25rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#888888' }}>
                    DỰ ÁN ĐIỂN HÌNH ÁP DỤNG:
                  </span>
                  <button
                    onClick={() => {
                      sound.playClick();
                      const el = document.getElementById('work');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="interactive"
                    data-cursor="DỰ ÁN"
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      color: '#2457FF',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <span>{activeService.relatedProjectName}</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
};
