import { useEffect, useRef, useState } from 'react';
import {
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

const COLUMN_PARALLAX_OFFSETS = [8, 20, 12];
const DESKTOP_INTERACTIVE_QUERY = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';

/**
 * Provides scroll-driven depth parallax and 3D pointer tilt on desktop only.
 * Mobile and tablet viewports (under 1024px or touch pointers) get zero parallax or hover tilt.
 */
export function useCardParallax({
  index = 0,
  mediaRange = 18,
  contentRange = 0,
  tiltMax = 4,
  enableColumnStagger = false,
} = {}) {
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [isDesktopInteractive, setIsDesktopInteractive] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(DESKTOP_INTERACTIVE_QUERY).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_INTERACTIVE_QUERY);
    const sync = () => setIsDesktopInteractive(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const enableParallax = isDesktopInteractive && !prefersReduced;
  const enableHover = isDesktopInteractive;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const colOffset = enableColumnStagger
    ? COLUMN_PARALLAX_OFFSETS[index % COLUMN_PARALLAX_OFFSETS.length]
    : 0;

  const rawCardY = useTransform(scrollYProgress, [0, 1], [colOffset, -colOffset]);
  const rawMediaY = useTransform(scrollYProgress, [0, 1], [-mediaRange, mediaRange]);
  const rawContentY = useTransform(scrollYProgress, [0, 1], [contentRange, -contentRange]);
  const rawScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.985, 1, 0.99]);

  const cardY = useSpring(rawCardY, { stiffness: 160, damping: 26, mass: 0.4 });
  const mediaY = useSpring(rawMediaY, { stiffness: 160, damping: 26, mass: 0.4 });
  const contentY = useSpring(rawContentY, { stiffness: 160, damping: 26, mass: 0.4 });

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [tiltMax, -tiltMax]), {
    stiffness: 260,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-tiltMax, tiltMax]), {
    stiffness: 260,
    damping: 24,
  });
  const mediaShiftX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 240,
    damping: 24,
  });
  const mediaShiftY = useSpring(useTransform(pointerY, [-0.5, 0.5], [-10, 10]), {
    stiffness: 240,
    damping: 24,
  });

  const handleMouseMove = (e) => {
    if (!enableParallax || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return {
    cardRef,
    prefersReduced: !enableParallax,
    enableParallax,
    enableHover,
    cardY,
    cardScale: rawScale,
    mediaY,
    contentY,
    rotateX,
    rotateY,
    mediaShiftX,
    mediaShiftY,
    handleMouseMove,
    handleMouseLeave,
  };
}
