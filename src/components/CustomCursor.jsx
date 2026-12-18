import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function getCursorContext(target) {
  if (!target || !(target instanceof Element)) {
    return { label: '', accent: false, isInput: false };
  }

  if (target.closest('input, textarea, select')) {
    return { label: '', accent: false, isInput: true };
  }

  const labeledEl = target.closest('[data-cursor-label]');
  const explicitLabel = labeledEl?.getAttribute('data-cursor-label');
  const isInteractive = !!target.closest(
    'a, button, [role="button"], [data-cursor="card"], [data-cursor="view"]'
  );

  if (explicitLabel) {
    return { label: explicitLabel, accent: isInteractive, isInput: false };
  }

  if (target.closest('[data-cursor="card"]')) {
    return { label: 'View Project', accent: true, isInput: false };
  }
  if (target.closest('[data-cursor="view"]')) {
    return { label: 'Inspect Poster', accent: true, isInput: false };
  }
  if (target.closest('a, button, [role="button"]')) {
    return { label: 'Open ↗', accent: true, isInput: false };
  }

  return { label: '', accent: false, isInput: false };
}

const DESKTOP_CURSOR_QUERY = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';

export default function CustomCursor() {
  const [isDesktopPointer, setIsDesktopPointer] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(DESKTOP_CURSOR_QUERY).matches : false
  );
  const [cursorCtx, setCursorCtx] = useState({
    label: '',
    accent: false,
    isInput: false,
  });
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 750, damping: 42, mass: 0.22 });
  const springY = useSpring(mouseY, { stiffness: 750, damping: 42, mass: 0.22 });

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_CURSOR_QUERY);
    const update = () => {
      setIsDesktopPointer(mq.matches);
      if (!mq.matches) {
        setIsVisible(false);
        setIsPressed(false);
      }
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isDesktopPointer) return;

    const syncFromTarget = (target) => {
      const next = getCursorContext(target);
      setCursorCtx((prev) =>
        prev.label === next.label &&
        prev.accent === next.accent &&
        prev.isInput === next.isInput
          ? prev
          : next
      );
    };

    const moveCursor = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
      syncFromTarget(e.target);
    };

    const handleMouseOver = (e) => syncFromTarget(e.target);
    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeaveDoc = () => {
      setIsVisible(false);
      setIsPressed(false);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeaveDoc);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeaveDoc);
    };
  }, [mouseX, mouseY, isVisible, isDesktopPointer]);

  if (!isDesktopPointer) return null;

  const showCursor = isVisible && !cursorCtx.isInput;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[9999] hidden lg:block print:hidden"
      style={{
        x: springX,
        y: springY,
        opacity: showCursor ? 1 : 0,
        transformOrigin: 'top left',
      }}
      animate={{ scale: isPressed ? 0.92 : 1 }}
      transition={{ duration: 0.1 }}
    >
      {/* Figma pointer arrow anchored at top-left (0,0) */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block drop-shadow-[0_2px_4px_rgba(0,0,0,0.28)]"
      >
        <path
          d="M2.5 2L8.2 17.5L10.7 11.1L17.1 8.6L2.5 2Z"
          fill="#181818"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>

      {/* Figma cursor-chat / area label pill (shown only on specific labeled/interactive targets) */}
      {cursorCtx.label && (
        <motion.div
          layout
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 520, damping: 34 }}
          style={{
            backgroundColor: cursorCtx.accent ? '#ff0000' : '#313131',
            borderRadius: '3px 18px 18px 18px',
            boxShadow: cursorCtx.accent
              ? '0 8px 22px rgba(255, 0, 0, 0.28)'
              : '0 8px 22px rgba(0, 0, 0, 0.18)',
            fontFamily: 'var(--font-satoshi)',
          }}
          className="ml-[14px] -mt-[3px] px-3.5 py-1.5 w-max max-w-[240px]"
        >
          <span className="block text-[12px] font-medium text-white leading-tight whitespace-nowrap truncate">
            {cursorCtx.label}
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}
