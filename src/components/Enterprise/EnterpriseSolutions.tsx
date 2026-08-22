import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, ShieldCheck, Zap, Award, CheckCircle2, ArrowUpRight, ChevronRight, Sparkles } from 'lucide-react';
import { enterprisePillars, industrySolutionsData, EnterprisePillar } from '../../data/enterpriseSolutions';
import { sound } from '../../utils/sound';

interface EnterpriseSolutionsProps {
  onOpenInquiry?: () => void;
}

export const EnterpriseSolutions: React.FC<EnterpriseSolutionsProps> = ({ onOpenInquiry }) => {
  const [selectedPillar, setSelectedPillar] = useState<EnterprisePillar>(enterprisePillars[0]);
  const [activeIndustryIdx, setActiveIndustryIdx] = useState<number>(0);

  const getPillarIcon = (type: string) => {
    switch (type) {
      case 'branding':
        return <Award size={22} color="#2457FF" />;
      case 'growth':
        return <TrendingUp size={22} color="#2457FF" />;
      case 'tech':
        return <Zap size={22} color="#2457FF" />;
      case 'security':
        return <ShieldCheck size={22} color="#2457FF" />;
      default:
        return <Award size={22} color="#2457FF" />;
    }
  };

  return (
    <section
      id="enterprise"
      style={{
        paddingTop: 'clamp(6rem, 12vh, 9.5rem)',
        paddingBottom: 'clamp(6rem, 12vh, 9.5rem)',
        backgroundColor: '#FFFFFF',
        position: 'relative',
        borderTop: '1px solid rgba(17, 17, 17, 0.08)',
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
            marginBottom: 'clamp(3.5rem, 6vw, 5rem)',
            borderBottom: '1px solid rgba(17, 17, 17, 0.08)',
            paddingBottom: '2rem',
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.3rem, 5.2vw, 4.4rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 0.98,
                color: '#111111',
                textTransform: 'uppercase',
              }}
            >
              GIẢI PHÁP THỰC SỰ
              <br />
              <span style={{ color: '#2457FF' }}>TẠO NÊN DOANH THU & VỊ THẾ.</span>
            </h2>
          </div>

          <p
            style={{
              maxWidth: '460px',
              color: '#555555',
              fontSize: '1rem',
              lineHeight: 1.65,
              fontWeight: 400,
            }}
          >
            Một website đẹp chỉ là điểm khởi đầu. S.T.A.R.K kiến tạo các công cụ số thúc đẩy doanh số, rút ngắn chu kỳ bán hàng và định vị doanh nghiệp ở vị thế dẫn đầu tuyệt đối.
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'clamp(2rem, 4vw, 3.5rem)',
            alignItems: 'start',
            marginBottom: 'clamp(4rem, 8vw, 6.5rem)',
          }}
        >
          {/* Left Pillar Selector Tabs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {enterprisePillars.map((pillar) => {
              const isSelected = selectedPillar.id === pillar.id;
              return (
                <motion.div
                  key={pillar.id}
                  onClick={() => {
                    sound.playClick();
                    setSelectedPillar(pillar);
                  }}
                  onMouseEnter={() => sound.playHover()}
                  className="interactive"
                  data-cursor="XEM GIẢI PHÁP"
                  style={{
                    padding: '1.75rem',
                    borderRadius: '18px',
                    backgroundColor: isSelected ? '#111111' : '#F3F3EF',
                    color: isSelected ? '#F3F3EF' : '#111111',
                    border: isSelected ? '1px solid #111111' : '1px solid rgba(17, 17, 17, 0.06)',
                    cursor: 'pointer',
                    boxShadow: isSelected
                      ? '0 20px 40px rgba(0, 0, 0, 0.12)'
                      : '0 4px 15px rgba(0, 0, 0, 0.01)',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {getPillarIcon(pillar.iconType)}
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          color: '#2457FF',
                          fontWeight: 700,
                          letterSpacing: '0.08em',
                        }}
                      >
                        {pillar.number} // {pillar.badge}
                      </span>
                    </div>
                    
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.85rem',
                        fontWeight: 800,
                        color: isSelected ? '#FFFFFF' : '#2457FF',
                      }}
                    >
                      {pillar.metrics.value}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.35rem',
                      fontWeight: 700,
                      lineHeight: 1.25,
                      marginBottom: '0.5rem',
                    }}
                  >
                    {pillar.title}
                  </h3>

                  <p
                    style={{
                      color: isSelected ? '#AAAAAA' : '#666666',
                      fontSize: '0.875rem',
                      lineHeight: 1.55,
                    }}
                  >
                    {pillar.solution}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Right Pillar Deep Dive & ROI Impact Box */}
          <div
            style={{
              position: 'sticky',
              top: '120px',
              backgroundColor: '#F3F3EF',
              borderRadius: '24px',
              padding: 'clamp(2rem, 3.5vw, 3rem)',
              border: '1px solid rgba(17, 17, 17, 0.08)',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.03)',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPillar.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                {/* Header with KPI */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                  <div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: '#2457FF',
                        fontWeight: 700,
                      }}
                    >
                      CHI TIẾT GIẢI PHÁP // {selectedPillar.badge}
                    </span>
                    <h4
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.75rem',
                        fontWeight: 800,
                        color: '#111111',
                        marginTop: '4px',
                        lineHeight: 1.2,
                      }}
                    >
                      {selectedPillar.title}
                    </h4>
                  </div>

                  <div style={{ textAlign: 'right', flexShrink: 0, paddingLeft: '1rem' }}>
                    <p
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '2.5rem',
                        fontWeight: 800,
                        color: '#2457FF',
                        lineHeight: 1,
                      }}
                    >
                      {selectedPillar.metrics.value}
                    </p>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#777777', marginTop: '2px' }}>
                      {selectedPillar.metrics.label}
                    </p>
                  </div>
                </div>

                {/* Pain Point vs Solution comparison */}
                <div
                  style={{
                    backgroundColor: '#FFFFFF',
                    padding: '1.25rem',
                    borderRadius: '14px',
                    border: '1px solid rgba(17, 17, 17, 0.06)',
                    marginBottom: '1.25rem',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#E03131', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                    VẤN ĐỀ DOANH NGHIỆP THƯỜNG GẶP PHẢI:
                  </span>
                  <p style={{ color: '#666666', fontSize: '0.875rem', lineHeight: 1.5 }}>
                    {selectedPillar.painPoint}
                  </p>
                </div>

                {/* Business Impact Highlight */}
                <div
                  style={{
                    backgroundColor: '#FFFFFF',
                    padding: '1.25rem',
                    borderRadius: '14px',
                    borderLeft: '4px solid #2457FF',
                    border: '1px solid rgba(17, 17, 17, 0.06)',
                    marginBottom: '1.75rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <Sparkles size={14} color="#2457FF" />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#2457FF', fontWeight: 700 }}>
                      GIÁ TRỊ DOANH NGHIỆP NHẬN ĐƯỢC:
                    </span>
                  </div>
                  <p style={{ color: '#111111', fontSize: '0.9375rem', fontWeight: 600, lineHeight: 1.5 }}>
                    {selectedPillar.businessImpact}
                  </p>
                </div>

                {/* Specific Deliverables for Enterprises */}
                <div style={{ marginBottom: '2rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      color: '#888888',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '0.75rem',
                    }}
                  >
                    HẠNG MỤC THỰC THI & BÀN GIAO TIÊU CHUẨN
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {selectedPillar.deliverables.map((item, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.875rem', color: '#444444' }}>
                        <CheckCircle2 size={16} color="#2457FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span style={{ lineHeight: 1.45 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => {
                    sound.playClick();
                    if (onOpenInquiry) onOpenInquiry();
                    else window.open('https://zalo.me/0845663357', '_blank');
                  }}
                  className="btn-primary interactive"
                  data-cursor="NHẮN ZALO"
                  style={{ width: '100%' }}
                >
                  <span>NHẬN TƯ VẤN GIẢI PHÁP QUA ZALO</span>
                  <ArrowUpRight size={16} />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Industry Solutions / Các ngành chuyên biệt */}
        <div
          style={{
            backgroundColor: '#111111',
            borderRadius: '24px',
            padding: 'clamp(2rem, 5vw, 4rem)',
            color: '#F3F3EF',
          }}
        >
          <div style={{ marginBottom: '2.5rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#2457FF', letterSpacing: '0.12em', display: 'block', marginBottom: '0.5rem' }}>
              CHUYÊN MÔN HÓA THEO TỪNG NGÀNH HÀNG
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              Giải Pháp May Đo Riêng Cho Ngành Của Bạn.
            </h3>
          </div>

          {/* Industry Selector */}
          <div
            style={{
              display: 'flex',
              overflowX: 'auto',
              gap: '0.75rem',
              paddingBottom: '1rem',
              marginBottom: '2rem',
              borderBottom: '1px solid rgba(243, 243, 239, 0.1)',
            }}
            className="no-scrollbar"
          >
            {industrySolutionsData.map((ind, i) => (
              <button
                key={ind.industry}
                onClick={() => {
                  sound.playClick();
                  setActiveIndustryIdx(i);
                }}
                style={{
                  padding: '10px 18px',
                  borderRadius: '100px',
                  backgroundColor: activeIndustryIdx === i ? '#2457FF' : 'rgba(255, 255, 255, 0.06)',
                  color: '#F3F3EF',
                  border: 'none',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  letterSpacing: '0.06em',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease',
                }}
              >
                {ind.industry}
              </button>
            ))}
          </div>

          {/* Active Industry Content */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2.5rem',
              alignItems: 'center',
            }}
          >
            <div>
              <h4
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.75rem',
                  fontWeight: 700,
                  marginBottom: '1rem',
                }}
              >
                {industrySolutionsData[activeIndustryIdx].title}
              </h4>
              <p style={{ color: '#AAAAAA', fontSize: '1rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {industrySolutionsData[activeIndustryIdx].highlight}
              </p>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                borderRadius: '16px',
                padding: '1.75rem',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#888888', display: 'block', marginBottom: '1rem' }}>
                TÍNH NĂNG ĐỘC BẢN ĐÍNH KÈM:
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {industrySolutionsData[activeIndustryIdx].features.map((feat, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#F3F3EF' }}>
                    <ChevronRight size={16} color="#2457FF" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
