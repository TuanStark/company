import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { techSolutionsData, techStackMatrix, solutionComparisons, TechSolution } from '../../data/techSolutions';
import { sound } from '../../utils/sound';

export const TechSolutions: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'solutions' | 'matrix' | 'comparison'>('solutions');
  const [selectedSolution, setSelectedSolution] = useState<TechSolution>(techSolutionsData[0]);

  return (
    <section
      id="solutions"
      style={{
        paddingTop: 'clamp(6rem, 12vh, 9rem)',
        paddingBottom: 'clamp(6rem, 12vh, 9rem)',
        backgroundColor: '#F3F3EF',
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
            marginBottom: 'clamp(3rem, 5vw, 4.5rem)',
            borderBottom: '1px solid rgba(17, 17, 17, 0.08)',
            paddingBottom: '2rem',
          }}
        >
          <div>
            <span className="section-tag">03 — GIẢI PHÁP & CÔNG NGHỆ</span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.3rem, 5vw, 4.2rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 0.96,
                color: '#111111',
                textTransform: 'uppercase',
              }}
            >
              GIẢI PHÁP ĐỘT PHÁ &
              <br />
              <span style={{ color: '#2457FF' }}>HỆ CÔNG NGHỆ TIÊN PHONG.</span>
            </h2>
          </div>

          {/* View Mode Tabs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {[
              { id: 'solutions', label: 'GIẢI PHÁP CỐT LÕI' },
              { id: 'matrix', label: 'HỆ CÔNG NGHỆ' },
              { id: 'comparison', label: 'SO SÁNH HIỆU QUẢ' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  sound.playClick();
                  setActiveTab(tab.id as 'solutions' | 'matrix' | 'comparison');
                }}
                className="interactive"
                data-cursor="CHỌN XEM"
                style={{
                  padding: '8px 18px',
                  borderRadius: '100px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.725rem',
                  letterSpacing: '0.06em',
                  cursor: 'pointer',
                  border: activeTab === tab.id ? '1px solid #111111' : '1px solid rgba(17, 17, 17, 0.1)',
                  backgroundColor: activeTab === tab.id ? '#111111' : 'transparent',
                  color: activeTab === tab.id ? '#F3F3EF' : '#555555',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Solutions Interactive Deck */}
        {activeTab === 'solutions' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'clamp(2rem, 4vw, 3.5rem)',
              alignItems: 'start',
            }}
          >
            {/* Solutions List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {techSolutionsData.map((sol) => {
                const isSelected = selectedSolution.id === sol.id;
                return (
                  <motion.div
                    key={sol.id}
                    onClick={() => {
                      sound.playClick();
                      setSelectedSolution(sol);
                    }}
                    onMouseEnter={() => sound.playHover()}
                    className="interactive"
                    data-cursor="XEM GIẢI PHÁP"
                    style={{
                      padding: '1.75rem',
                      borderRadius: '18px',
                      backgroundColor: isSelected ? '#111111' : '#FFFFFF',
                      color: isSelected ? '#F3F3EF' : '#111111',
                      border: isSelected ? '1px solid #111111' : '1px solid rgba(17, 17, 17, 0.08)',
                      cursor: 'pointer',
                      boxShadow: isSelected
                        ? '0 20px 40px rgba(0, 0, 0, 0.12)'
                        : '0 4px 15px rgba(0, 0, 0, 0.02)',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          color: isSelected ? '#2457FF' : '#2457FF',
                          fontWeight: 700,
                          letterSpacing: '0.08em',
                        }}
                      >
                        {sol.number} // {sol.badge}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: isSelected ? '#FFFFFF' : '#888888',
                        }}
                      >
                        {sol.metricNumber}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.3rem',
                        fontWeight: 700,
                        lineHeight: 1.25,
                        marginBottom: '0.5rem',
                      }}
                    >
                      {sol.title}
                    </h3>

                    <p
                      style={{
                        color: isSelected ? '#AAAAAA' : '#666666',
                        fontSize: '0.875rem',
                        lineHeight: 1.55,
                      }}
                    >
                      {sol.summary}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Sticky Solution Deep-Dive Card */}
            <div
              style={{
                position: 'sticky',
                top: '120px',
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                padding: 'clamp(2rem, 3.5vw, 3rem)',
                border: '1px solid rgba(17, 17, 17, 0.08)',
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.04)',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSolution.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Badge & Big Metric */}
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
                        CHI TIẾT GIẢI PHÁP // {selectedSolution.badge}
                      </span>
                      <h4
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.75rem',
                          fontWeight: 800,
                          color: '#111111',
                          marginTop: '4px',
                          lineHeight: 1.15,
                        }}
                      >
                        {selectedSolution.title}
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
                        {selectedSolution.metricNumber}
                      </p>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#888888', marginTop: '2px' }}>
                        {selectedSolution.metricLabel}
                      </p>
                    </div>
                  </div>

                  {/* Highlight Benefit Box */}
                  <div
                    style={{
                      padding: '1.25rem',
                      backgroundColor: 'rgba(36, 87, 255, 0.06)',
                      borderRadius: '14px',
                      borderLeft: '4px solid #2457FF',
                      marginBottom: '1.75rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                      <Sparkles size={14} color="#2457FF" />
                      <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#2457FF' }}>
                        LỢI ÍCH ĐỘT PHÁ CHO DOANH NGHIỆP
                      </strong>
                    </div>
                    <p style={{ color: '#222222', fontSize: '0.9rem', lineHeight: 1.5, fontWeight: 500 }}>
                      {selectedSolution.highlightBenefit}
                    </p>
                  </div>

                  {/* Specific Capabilities */}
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
                      NĂNG LỰC THỰC THI ĐẶC QUYỀN
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {selectedSolution.capabilities.map((cap, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.875rem', color: '#444444' }}>
                          <CheckCircle2 size={16} color="#2457FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span style={{ lineHeight: 1.5 }}>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies tags */}
                  <div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        color: '#888888',
                        textTransform: 'uppercase',
                        display: 'block',
                        marginBottom: '0.5rem',
                      }}
                    >
                      CÔNG NGHỆ ĐƯỢC ỨNG DỤNG
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {selectedSolution.techUsed.map((t) => (
                        <span
                          key={t}
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.7rem',
                            padding: '4px 12px',
                            backgroundColor: '#F3F3EF',
                            borderRadius: '100px',
                            color: '#333333',
                            border: '1px solid rgba(17, 17, 17, 0.06)',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Tab 2: Tech Matrix View */}
        {activeTab === 'matrix' && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem',
            }}
          >
            {techStackMatrix.map((cat, idx) => (
              <motion.div
                key={cat.categoryName}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '20px',
                  padding: '2rem',
                  border: '1px solid rgba(17, 17, 17, 0.08)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.725rem',
                      color: '#2457FF',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      display: 'block',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {cat.categoryName}
                  </span>
                  <p style={{ color: '#777777', fontSize: '0.85rem', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                    {cat.description}
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {cat.technologies.map((t) => (
                      <div
                        key={t.name}
                        style={{
                          padding: '1rem',
                          backgroundColor: '#F3F3EF',
                          borderRadius: '12px',
                          border: '1px solid rgba(17, 17, 17, 0.06)',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                          <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: '#111111' }}>
                            {t.name}
                          </h4>
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.6rem',
                              padding: '2px 8px',
                              borderRadius: '100px',
                              backgroundColor: '#FFFFFF',
                              color: '#2457FF',
                              fontWeight: 600,
                            }}
                          >
                            {t.tag}
                          </span>
                        </div>
                        <p style={{ color: '#666666', fontSize: '0.8125rem', lineHeight: 1.45 }}>
                          {t.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Tab 3: Comparison View */}
        {activeTab === 'comparison' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              border: '1px solid rgba(17, 17, 17, 0.08)',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.04)',
            }}
          >
            {/* Table Header */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.2fr 1.4fr 1.8fr',
                padding: '1.5rem 2rem',
                backgroundColor: '#111111',
                color: '#F3F3EF',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                fontWeight: 600,
              }}
            >
              <span>TIÊU CHÍ KỸ THUẬT</span>
              <span style={{ color: '#888888' }}>WEBSITE TRUYỀN THỐNG / TEMPLATE</span>
              <span style={{ color: '#2457FF' }}>GIẢI PHÁP ĐỘC QUYỀN S.T.A.R.K</span>
            </div>

            {/* Table Rows */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {solutionComparisons.map((row, i) => (
                <div
                  key={row.feature}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1.2fr 1.4fr 1.8fr',
                    padding: '1.75rem 2rem',
                    borderBottom: i < solutionComparisons.length - 1 ? '1px solid rgba(17, 17, 17, 0.08)' : 'none',
                    backgroundColor: i % 2 === 0 ? '#FFFFFF' : '#FAFAF8',
                    alignItems: 'center',
                  }}
                >
                  <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: '#111111' }}>
                    {row.feature}
                  </strong>
                  <span style={{ color: '#777777', fontSize: '0.9rem', lineHeight: 1.5, paddingRight: '1rem' }}>
                    {row.standardWeb}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CheckCircle2 size={16} color="#2457FF" style={{ flexShrink: 0 }} />
                    <span style={{ color: '#111111', fontSize: '0.9rem', fontWeight: 600, lineHeight: 1.5 }}>
                      {row.starkSolution}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};
