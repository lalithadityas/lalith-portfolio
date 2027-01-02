import { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  // Direct motion values (no spring lag) so the comic pointer tracks like a crisp native cursor
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (min-width: 768px)');
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isFinePointer) {
      document.documentElement.classList.remove('comic-cursor-enabled');
      return;
    }

    const shouldUseNative = (target) => {
      if (!(target instanceof Element)) return false;
      if (target.tagName === 'IFRAME') return true;
      if (target.closest('[role="dialog"]')) return true;
      if (target.matches('input, textarea, select, [contenteditable="true"]')) return true;
      return false;
    };

    const setCursorEnabled = (enabled) => {
      document.documentElement.classList.toggle('comic-cursor-enabled', enabled);
    };

    const handleMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const native = shouldUseNative(e.target);
      setIsVisible(!native);
      setCursorEnabled(!native);
    };

    const handleOver = (e) => {
      const target = e.target;
      const native = shouldUseNative(target);
      if (native) {
        setIsVisible(false);
        setIsHovered(false);
        setCursorEnabled(false);
        return;
      }
      setIsVisible(true);
      setCursorEnabled(true);

      const interactive =
        target instanceof Element &&
        Boolean(target.closest('a, button, [role="button"], label, summary'));
      setIsHovered(interactive);
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => {
      setIsVisible(false);
      setIsHovered(false);
      setIsPressed(false);
      setCursorEnabled(false);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      setCursorEnabled(false);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isFinePointer, x, y]);

  if (!isFinePointer || !isVisible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="fixed top-0 left-0 pointer-events-none z-[9997] hidden md:block"
    >
      <div
        className="relative"
        style={{
          transform: isPressed ? 'translate(-1px, 0px)' : 'translate(-3px, -2px)',
          transition: 'transform 60ms linear',
        }}
      >
        <svg
          width="30"
          height="34"
          viewBox="0 0 32 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block overflow-visible"
        >
          {/* Hard zero-blur ink offset shadow */}
          <path
            d="M4 3L28 16.5L16.2 19.6L11.8 31.5L4 3Z"
            fill="#111111"
            transform={isPressed ? 'translate(0.5 0.5)' : 'translate(2.5 2.5)'}
          />
          {/* Main comic arrow pointer (no circle, crisp fill swap on hover) */}
          <path
            d="M4 3L28 16.5L16.2 19.6L11.8 31.5L4 3Z"
            fill={isHovered ? '#00E5FF' : '#FFD60A'}
            stroke="#111111"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Crisp comic cel-highlight */}
          <path
            d="M8.5 9.2L18.5 14.9L13.3 16.3L8.5 9.2Z"
            fill="#FFF8E7"
            fillOpacity="0.9"
          />
        </svg>
      </div>
    </motion.div>
  );
}
