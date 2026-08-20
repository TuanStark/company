import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { sound } from '../../utils/sound';

interface SoundToggleProps {
  isDarkTheme?: boolean;
}

export const SoundToggle: React.FC<SoundToggleProps> = ({ isDarkTheme }) => {
  const [muted, setMuted] = useState(sound.getMuted());

  const handleToggle = () => {
    const isNowMuted = sound.toggleMute();
    setMuted(isNowMuted);
  };

  return (
    <button
      onClick={handleToggle}
      className="interactive"
      aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
      style={{
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        color: isDarkTheme ? '#F3F3EF' : '#111111',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.7rem',
        letterSpacing: '0.08em',
        padding: '6px 10px',
        borderRadius: '20px',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      data-cursor={muted ? 'BẬT ÂM' : 'TẮT ÂM'}
    >
      {muted ? <VolumeX size={14} opacity={0.6} /> : <Volume2 size={14} color="#2457FF" />}
      <span style={{ opacity: muted ? 0.6 : 1 }}>{muted ? 'TẮT ÂM' : 'BẬT ÂM'}</span>
    </button>
  );
};
