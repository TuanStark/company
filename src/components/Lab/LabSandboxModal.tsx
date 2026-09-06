import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { LabExperiment } from '../../data/labExperiments';
import { sound } from '../../utils/sound';

interface LabSandboxModalProps {
  experiment: LabExperiment | null;
  onClose: () => void;
}

export const LabSandboxModal: React.FC<LabSandboxModalProps> = ({ experiment, onClose }) => {
  const [speed, setSpeed] = useState(1);
  const [intensity, setIntensity] = useState(70);
  const [accent, setAccent] = useState('#2457FF');

  if (!experiment) return null;

  const triggerSoundBurst = () => {
    sound.playTone(440 * speed, 'sine', 0.2, 0.08);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(17, 17, 17, 0.88)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          zIndex: 9960,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 'clamp(1rem, 3vw, 2.5rem)',
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            sound.playClick();
            onClose();
          }
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: '100%',
            maxWidth: '1000px',
            maxHeight: '92dvh',
            backgroundColor: '#111111',
            borderRadius: 'clamp(14px, 2vw, 24px)',
            border: '1px solid rgba(243, 243, 239, 0.15)',
            color: '#F3F3EF',
            overflowY: 'auto',
            WebkitOverflowScrolling: 'touch',
            boxShadow: '0 30px 90px rgba(0, 0, 0, 0.5)',
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: 'clamp(1rem, 2vw, 1.75rem) clamp(1.25rem, 2.5vw, 2rem)',
              borderBottom: '1px solid rgba(243, 243, 239, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#2457FF', letterSpacing: '0.12em' }}>
                PHÒNG THÍ NGHIỆM SANDBOX // {experiment.category}
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.2rem, 2.5vw, 1.75rem)', fontWeight: 700, marginTop: '4px' }}>
                {experiment.title}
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
                backgroundColor: 'rgba(243, 243, 239, 0.1)',
                border: 'none',
                color: '#F3F3EF',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
              className="interactive"
              data-cursor="ĐÓNG"
            >
              <X size={18} />
            </button>
          </div>

          {/* Sandbox Stage */}
          <div
            style={{
              height: 'clamp(220px, 35vh, 380px)',
              width: '100%',
              backgroundColor: '#0A0A0C',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'crosshair',
            }}
            onClick={triggerSoundBurst}
          >
            {/* Interactive Grid Simulation Background */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `radial-gradient(circle at 50% 50%, ${accent}22 0%, transparent 70%)`,
              }}
            />

            <div style={{ textAlign: 'center', zIndex: 10 }}>
              <motion.div
                animate={{
                  scale: [1, 1.15 * (intensity / 50), 1],
                  rotate: [0, 180 * speed, 360 * speed],
                }}
                transition={{ repeat: Infinity, duration: 4 / speed, ease: 'linear' }}
                style={{
                  width: '120px',
                  height: '120px',
                  border: `2px solid ${accent}`,
                  borderRadius: experiment.type === 'chrome' ? '50%' : '16px',
                  margin: '0 auto 1.5rem auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 0 40px ${accent}44`,
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    backgroundColor: accent,
                    borderRadius: '50%',
                  }}
                />
              </motion.div>

              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                  color: '#888888',
                  letterSpacing: '0.08em',
                }}
              >
                NHẤN VÀO KHÔNG GIAN ĐỂ PHÁT XUNG ÂM THANH ĐIỀU HÒA
              </span>
            </div>
          </div>

          {/* Sandbox Parameters Control Deck */}
          <div
            style={{
              padding: '2rem',
              backgroundColor: '#171717',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2rem',
              borderTop: '1px solid rgba(243, 243, 239, 0.1)',
            }}
          >
            {/* Speed slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888' }}>
                  TỐC ĐỘ VẬN TỐC: {speed}x
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="3"
                step="0.1"
                value={speed}
                onChange={(e) => setSpeed(parseFloat(e.target.value))}
                style={{ width: '100%', accentColor: accent }}
              />
            </div>

            {/* Intensity slider */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888' }}>
                  BIÊN ĐỘ DAO ĐỘNG: {intensity}%
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                value={intensity}
                onChange={(e) => setIntensity(parseInt(e.target.value))}
                style={{ width: '100%', accentColor: accent }}
              />
            </div>

            {/* Color Switcher */}
            <div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#888888', display: 'block', marginBottom: '8px' }}>
                BẢNG MÀU QUANG PHỔ
              </span>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['#2457FF', '#6C7CFF', '#00F0FF', '#FF0055'].map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      sound.playClick();
                      setAccent(color);
                    }}
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: color,
                      border: accent === color ? '2px solid #FFFFFF' : 'none',
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
