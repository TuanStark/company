import { useRef, useEffect, useState, useCallback } from 'react';
import {
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useMotionValue,
} from 'framer-motion';

// ─── Clip-path reveal for headings (left-to-right laser cut) ───
export function useClipReveal(options?: { threshold?: number; delay?: number }) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {
    
    amount: options?.threshold ?? 0.3,
  });

  const clipStyle = {
    clipPath: isInView ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
    transition: `clip-path 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${options?.delay ?? 0}s`,
  };

  return { ref, clipStyle, isInView };
}

// ─── Stagger children orchestration ───
export interface StaggerConfig {
  baseDelay?: number;
  staggerDelay?: number;
  duration?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
}

export function useStaggerItem(
  index: number,
  isParentInView: boolean,
  config?: StaggerConfig
) {
  const {
    baseDelay = 0.1,
    staggerDelay = 0.08,
    duration = 0.7,
    direction = 'up',
  } = config ?? {};

  const delay = baseDelay + index * staggerDelay;

  const transforms: Record<string, string> = {
    up: isParentInView ? 'translateY(0)' : 'translateY(40px)',
    left: isParentInView ? 'translateX(0)' : 'translateX(-40px)',
    right: isParentInView ? 'translateX(0)' : 'translateX(40px)',
    scale: isParentInView ? 'scale(1)' : 'scale(0.92)',
  };

  return {
    style: {
      opacity: isParentInView ? 1 : 0,
      transform: transforms[direction],
      transition: `opacity ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
    },
  };
}

// ─── Counter animation (count up from 0, resets on exit) ───
export function useCountUp(
  target: number,
  options?: { duration?: number; suffix?: string; isInView?: boolean }
) {
  const { duration = 2000, suffix = '', isInView: externalIsInView } = options ?? {};
  const ref = useRef<HTMLElement>(null);
  const internalIsInView = useInView(ref, { amount: 0.5 });
  const isVisible = externalIsInView ?? internalIsInView;
  const [value, setValue] = useState(0);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    if (isVisible) {
      // Animate in: count up from 0
      const startTime = performance.now();

      const animate = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(2, -10 * progress);
        setValue(Math.round(eased * target));

        if (progress < 1) {
          animFrameRef.current = requestAnimationFrame(animate);
        }
      };

      animFrameRef.current = requestAnimationFrame(animate);
    } else {
      // Reset when out of view
      cancelAnimationFrame(animFrameRef.current);
      setValue(0);
    }

    return () => cancelAnimationFrame(animFrameRef.current);
  }, [isVisible, target, duration]);

  return { ref, value: `${value}${suffix}` };
}

// ─── Parallax exit (fade + scale down when scrolling away) ───
export function useParallaxExit() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0.6]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0.97]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0, 30]);

  return { ref, parallaxStyle: { opacity, scale, y } };
}

// ─── Split text reveal (line by line) ───
export function useSplitTextReveal(options?: { threshold?: number }) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {
    
    amount: options?.threshold ?? 0.3,
  });

  const getLineStyle = (_index: number) => ({
    display: 'block' as const,
    overflow: 'hidden' as const,
  });

  const getLineInnerStyle = (index: number) => ({
    display: 'block' as const,
    transform: isInView ? 'translateY(0)' : 'translateY(110%)',
    transition: `transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.1 + index * 0.12}s`,
  });

  return { ref, isInView, getLineStyle, getLineInnerStyle };
}

// ─── Blur dissolve (for descriptions/body text) ───
export function useBlurDissolve(options?: { delay?: number; threshold?: number }) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {
    
    amount: options?.threshold ?? 0.3,
  });

  const style = {
    opacity: isInView ? 1 : 0,
    filter: isInView ? 'blur(0px)' : 'blur(8px)',
    transform: isInView ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${options?.delay ?? 0.2}s, filter 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${options?.delay ?? 0.2}s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${options?.delay ?? 0.2}s`,
  };

  return { ref, style, isInView };
}

// ─── Line grow animation (for dividers) ───
export function useLineGrow(options?: { delay?: number; threshold?: number }) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, {
    
    amount: options?.threshold ?? 0.1,
  });

  const style = {
    width: isInView ? '100%' : '0%',
    transition: `width 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${options?.delay ?? 0}s`,
  };

  return { ref, style, isInView };
}

// ─── 3D perspective entrance (for cards) ───
export function usePerspectiveEntrance(
  index: number,
  isInView: boolean,
  options?: { baseDelay?: number; staggerDelay?: number }
) {
  const { baseDelay = 0.15, staggerDelay = 0.1 } = options ?? {};
  const delay = baseDelay + index * staggerDelay;

  const style = {
    opacity: isInView ? 1 : 0,
    transform: isInView
      ? 'perspective(1000px) rotateY(0deg) translateZ(0)'
      : 'perspective(1000px) rotateY(6deg) translateZ(-30px)',
    transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
  };

  return { style };
}

// ─── Magnetic hover effect for CTA buttons ───
export function useMagneticHover() {
  const ref = useRef<HTMLElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.15);
    y.set((e.clientY - centerY) * 0.15);
  }, [x, y]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return {
    ref,
    magneticStyle: { x: springX, y: springY },
    handlers: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
  };
}
