import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState<string>('');
  const [isHovered, setIsHovered] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show custom cursor on fine pointer devices (desktop)
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorAttr = target.closest('[data-cursor]')?.getAttribute('data-cursor');
      if (cursorAttr) {
        setCursorText(cursorAttr);
        setIsHovered(true);
      } else {
        setCursorText('');
        setIsHovered(false);
      }

      const isInteractive = target.closest('button, a, input, textarea, [role="button"], .interactive');
      setIsPointer(!!isInteractive);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="custom-cursor-wrapper"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 9999,
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: 'transform 0.08s cubic-bezier(0.2, 1, 0.3, 1)',
      }}
    >
      {/* Outer Circle or Pill */}
      <div
        style={{
          position: 'absolute',
          transform: 'translate(-50%, -50%)',
          width: cursorText ? 'auto' : isHovered || isPointer ? '48px' : '20px',
          height: cursorText ? 'auto' : isHovered || isPointer ? '48px' : '20px',
          padding: cursorText ? '8px 16px' : '0',
          borderRadius: '999px',
          backgroundColor: cursorText ? '#2457FF' : isPointer ? 'rgba(36, 87, 255, 0.15)' : 'transparent',
          border: cursorText ? 'none' : isPointer ? '1.5px solid #2457FF' : '1px solid rgba(17, 17, 17, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'width 0.25s ease, height 0.25s ease, background-color 0.25s ease, border 0.25s ease, padding 0.25s ease',
          whiteSpace: 'nowrap',
          boxShadow: cursorText ? '0 10px 25px rgba(36, 87, 255, 0.4)' : 'none',
        }}
      >
        {cursorText && (
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.65rem',
              letterSpacing: '0.1em',
              fontWeight: 600,
              color: '#ffffff',
              textTransform: 'uppercase',
            }}
          >
            {cursorText}
          </span>
        )}
      </div>

      {/* Inner precise dot */}
      {!cursorText && (
        <div
          style={{
            position: 'absolute',
            transform: 'translate(-50%, -50%)',
            width: isPointer ? '6px' : '4px',
            height: isPointer ? '6px' : '4px',
            borderRadius: '50%',
            backgroundColor: isPointer ? '#2457FF' : '#111111',
            transition: 'background-color 0.2s ease, width 0.2s ease, height 0.2s ease',
          }}
        />
      )}
    </div>
  );
};
