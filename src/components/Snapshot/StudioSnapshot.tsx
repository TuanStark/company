import React, { useRef, useState, useEffect } from 'react';
import { useInView } from 'framer-motion';
import { useCountUp } from '../../hooks/useScrollReveal';

export const StudioSnapshot: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.4 });

  const counter1 = useCountUp(10, { suffix: '+', isInView });
  const counter2 = useCountUp(8, { suffix: '', isInView });
  const counter3 = useCountUp(4, { suffix: '', isInView });

  const metrics = [
    { ref: counter1, value: counter1.value, label: 'DỰ ÁN TRÌNH DIỄN' },
    { ref: counter2, value: counter2.value, label: 'LĨNH VỰC NĂNG LỰC' },
    { ref: counter3, value: counter3.value, label: 'NHÓM GIẢI PHÁP' },
  ];

  // Typewriter effect for tagline (unique to Snapshot)
  const tagline = 'THIẾT KẾ × CÔNG NGHỆ × TRẢI NGHIỆM';
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    if (!isInView) {
      setTypedText('');
      setShowCursor(false);
      return;
    }
    setShowCursor(true);
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setTypedText(tagline.slice(0, i));
      if (i >= tagline.length) clearInterval(timer);
    }, 40);
    return () => clearInterval(timer);
  }, [isInView]);

  return (
    <section
      id="snapshot"
      ref={sectionRef}
      style={{
        paddingTop: 'clamp(3.5rem, 7vh, 5rem)',
        paddingBottom: 'clamp(3.5rem, 7vh, 5rem)',
        backgroundColor: 'var(--color-bg-alt)',
        borderTop: '1px solid var(--color-border)',
      }}
    >
      <div className="stark-container">
        {/* Metrics Row — Counter animation */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 'clamp(1.5rem, 4vw, 4rem)',
            maxWidth: '820px',
            margin: '0 auto 2.5rem auto',
          }}
        >
          {metrics.map((m, idx) => (
            <div
              key={m.label}
              style={{
                textAlign: 'center',
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.9)',
                transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + idx * 0.12}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + idx * 0.12}s`,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                  color: 'var(--color-text-main)',
                  marginBottom: '0.5rem',
                }}
              >
                {m.value === '0' || m.value === '0+' ? (
                  <span style={{ visibility: 'hidden' }}>00</span>
                ) : (
                  m.value.padStart(2, '0')
                )}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.12em',
                  color: 'var(--color-text-muted)',
                  fontWeight: 600,
                }}
              >
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Tagline — Center-out clip reveal */}
        <div
          style={{
            textAlign: 'center',
            paddingTop: '2rem',
          }}
        >
          {/* Animated divider line */}
          <div
            style={{
              height: '1px',
              backgroundColor: 'var(--color-border)',
              marginBottom: '2rem',
              width: isInView ? '100%' : '0%',
              marginLeft: 'auto',
              marginRight: 'auto',
              transition: 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.3s',
            }}
          />
          <span
            className={showCursor ? 'typewriter-cursor' : ''}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)',
              fontWeight: 600,
              letterSpacing: '0.2em',
              color: 'var(--color-text-muted)',
              textTransform: 'uppercase',
            }}
          >
            {typedText}
          </span>
        </div>
      </div>
    </section>
  );
};
