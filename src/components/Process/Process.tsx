import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { processStepsData, ProcessStep } from '../../data/processSteps';
import { sound } from '../../utils/sound';
import { CheckCircle2, UserCheck, Sparkles, Clock } from 'lucide-react';

export const Process: React.FC = () => {
  const [activeStep, setActiveStep] = useState<ProcessStep>(processStepsData[0]);

  return (
    <section
      id="process"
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
            <span className="section-tag">08 — QUY TRÌNH HỢP TÁC // 6 GIAI ĐOẠN CHUẨN MỰC</span>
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
              TỪ Ý TƯỞNG ĐẦU TIÊN
              <br />
              <span style={{ color: '#2457FF' }}>ĐẾN TRẢI NGHIỆM HOÀN MỸ.</span>
            </h2>
          </div>

          <div style={{ maxWidth: '440px' }}>
            <p style={{ color: '#444448', fontSize: '1rem', lineHeight: 1.6, fontWeight: 500, margin: 0 }}>
              Một quy trình làm việc minh bạch, chặt chẽ và không phát sinh rủi ro. Khách hàng luôn nắm rõ tiến độ, chất lượng và thời điểm ra mắt ở từng giai đoạn.
            </p>
          </div>
        </div>

        {/* 6-Stage Interactive Stepper Navigation Ribbon */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '8px',
            marginBottom: '3rem',
          }}
        >
          {processStepsData.map((step) => {
            const isSelected = activeStep.number === step.number;
            return (
              <button
                key={step.number}
                onClick={() => {
                  sound.playClick();
                  setActiveStep(step);
                }}
                className="interactive"
                data-cursor="BƯỚC"
                style={{
                  padding: '1rem 1.25rem',
                  borderRadius: '16px',
                  backgroundColor: isSelected ? '#141416' : '#FFFFFF',
                  color: isSelected ? '#F3F3EF' : '#141416',
                  border: isSelected ? '1px solid #141416' : '1px solid rgba(20, 20, 22, 0.08)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  boxShadow: isSelected ? '0 8px 25px rgba(0,0,0,0.1)' : '0 2px 6px rgba(0,0,0,0.02)',
                  transition: 'all 0.25s ease',
                }}
                onMouseOver={(e) => {
                  if (!isSelected) {
                    (e.currentTarget as HTMLElement).style.borderColor = '#2457FF';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                  }
                }}
                onMouseOut={(e) => {
                  if (!isSelected) {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(20, 20, 22, 0.08)';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  }
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: isSelected ? '#2457FF' : '#888888',
                      fontWeight: 700,
                    }}
                  >
                    {step.number}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      color: isSelected ? '#B0B0B5' : '#888888',
                    }}
                  >
                    {step.duration}
                  </span>
                </div>

                <strong
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    marginTop: '2px',
                  }}
                >
                  {step.name}
                </strong>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detailed Breakdown Viewport */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.number}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
              border: '1px solid rgba(20, 20, 22, 0.08)',
              boxShadow: '0 20px 45px rgba(0,0,0,0.03)',
            }}
          >
            {/* Header of Active Step */}
            <div
              style={{
                borderBottom: '1px solid rgba(20, 20, 22, 0.08)',
                paddingBottom: '1.75rem',
                marginBottom: '2rem',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '1.5rem',
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: '#2457FF',
                    fontWeight: 700,
                  }}
                >
                  GIAI ĐOẠN // {activeStep.number} — {activeStep.name}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
                    fontWeight: 800,
                    color: '#141416',
                    marginTop: '6px',
                    marginBottom: '0.75rem',
                  }}
                >
                  {activeStep.headline}
                </h3>
                <p style={{ color: '#555558', fontSize: '1rem', lineHeight: 1.6, maxWidth: '780px', margin: 0 }}>
                  {activeStep.description}
                </p>
              </div>

              <div
                style={{
                  padding: '8px 16px',
                  borderRadius: '100px',
                  backgroundColor: '#F3F3EF',
                  border: '1px solid rgba(20, 20, 22, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: '#141416',
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                <Clock size={14} color="#2457FF" />
                <span>THỜI LƯỢNG: {activeStep.duration}</span>
              </div>
            </div>

            {/* Activities & Deliverables Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem',
                marginBottom: '2.5rem',
              }}
            >
              {/* Key Activities */}
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: '#888888',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '1rem',
                  }}
                >
                  HOẠT ĐỘNG CHÍNH CỦA STUDIO
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {activeStep.activities.map((act, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.875rem', color: '#333336' }}>
                      <CheckCircle2 size={16} color="#2457FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tangible Deliverables */}
              <div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: '#888888',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '1rem',
                  }}
                >
                  HẠNG MỤC BÀN GIAO CỤ THỂ
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {activeStep.deliverables.map((del, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.875rem', color: '#333336' }}>
                      <Sparkles size={16} color="#2457FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Client Role & Measurable Outcome Footer Cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.25rem',
                borderTop: '1px solid rgba(20, 20, 22, 0.08)',
                paddingTop: '1.75rem',
              }}
            >
              <div
                style={{
                  padding: '1.25rem 1.5rem',
                  backgroundColor: '#F3F3EF',
                  borderRadius: '16px',
                  border: '1px solid rgba(20, 20, 22, 0.06)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <UserCheck size={15} color="#2457FF" />
                  <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#141416' }}>
                    VAI TRÒ PHỐI HỢP CỦA KHÁCH HÀNG:
                  </strong>
                </div>
                <p style={{ color: '#555558', fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>
                  {activeStep.clientRole}
                </p>
              </div>

              <div
                style={{
                  padding: '1.25rem 1.5rem',
                  backgroundColor: 'rgba(36, 87, 255, 0.05)',
                  borderRadius: '16px',
                  border: '1px solid rgba(36, 87, 255, 0.15)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <Sparkles size={15} color="#2457FF" />
                  <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#2457FF' }}>
                    KẾT QUẢ ĐẠT ĐƯỢC SAU GIAI ĐOẠN NÀY:
                  </strong>
                </div>
                <p style={{ color: '#141416', fontSize: '0.85rem', lineHeight: 1.5, margin: 0, fontWeight: 500 }}>
                  {activeStep.outcome}
                </p>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
