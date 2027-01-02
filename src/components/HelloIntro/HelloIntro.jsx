/**
 * HelloIntro.jsx — Apple MacBook "hello" Startup Intro
 *
 * Alternate intro alongside GoogleIntro (never deletes GoogleIntro).
 * Switch between them using `INTRO_MODE` in `src/App.jsx`.
 *
 * Timeline (~2.7s total, click or press Esc/Enter/Space to skip):
 *   0.00s – 0.18s  Warm mesh gradient ready on frame 0
 *   0.18s – 1.88s  Cursive "hello" writes on left-to-right with soft glow
 *   2.30s – 2.68s  Smoothly dissolves directly into the live portfolio Hero
 */
import { useEffect, useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';

const GREETING = {
  text: 'hello',
  fontFamily: "'Sacramento', 'Alex Brush', cursive",
  fontSize: 'clamp(5.25rem, 16vw, 11.5rem)',
  fontWeight: 400,
  letterSpacing: '0.01em',
  durationMs: 2300,
};

const APPLE_EASE = [0.22, 1, 0.36, 1];

export default function HelloIntro({ onExitStart, onComplete }) {
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);
  const exitingRef = useRef(false);
  const exitTimerRef = useRef(null);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete?.();
  }, [onComplete]);

  const triggerExit = useCallback(() => {
    if (exitingRef.current || completedRef.current) return;
    exitingRef.current = true;
    setExiting(true);
    onExitStart?.();
    exitTimerRef.current = window.setTimeout(finish, 380);
  }, [finish, onExitStart]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    };
  }, []);

  // Write "hello", hold briefly, then smoothly dissolve into the portfolio
  useEffect(() => {
    if (exiting) return;
    const timer = window.setTimeout(triggerExit, GREETING.durationMs);
    return () => window.clearTimeout(timer);
  }, [exiting, triggerExit]);

  // Allow keyboard skip with Esc / Enter / Space
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerExit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerExit]);

  return (
    <motion.div
      key="hello-macbook-intro"
      initial={{ opacity: 1, scale: 1 }}
      animate={
        exiting
          ? { opacity: 0, scale: 1.03 }
          : { opacity: 1, scale: 1 }
      }
      transition={{ duration: exiting ? 0.38 : 0, ease: APPLE_EASE }}
      onClick={triggerExit}
      role="button"
      tabIndex={0}
      aria-label="Skip hello startup intro"
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden select-none ${
        exiting ? 'pointer-events-none' : 'cursor-pointer'
      }`}
      style={{
        backgroundColor: '#120721',
        willChange: 'transform, opacity',
      }}
    >
      {/* ── ANIMATED MACBOOK MESH GRADIENT (Purple → Crimson → Orange → Magenta) ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Base warm diagonal gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, #1b0b3b 0%, #5b1450 28%, #b92d1c 56%, #7e1fd6 82%, #1d2887 100%)',
          }}
        />

        {/* Fiery orange-crimson center bloom (right behind "hello") */}
        <motion.div
          animate={{
            x: ['-6%', '5%', '-6%'],
            y: ['-5%', '6%', '-5%'],
            scale: [1, 1.12, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '8%',
            left: '14%',
            width: '72vw',
            height: '72vh',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(249,115,22,0.88) 0%, rgba(220,38,38,0.68) 42%, transparent 72%)',
            filter: 'blur(90px)',
          }}
        />

        {/* Deep violet-indigo upper-left / top anchor */}
        <motion.div
          animate={{
            x: ['4%', '-6%', '4%'],
            y: ['0%', '8%', '0%'],
            scale: [1.05, 0.96, 1.05],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: '-22%',
            left: '-14%',
            width: '68vw',
            height: '68vh',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(67,20,120,0.95) 0%, rgba(79,70,229,0.52) 48%, transparent 75%)',
            filter: 'blur(95px)',
          }}
        />

        {/* Vibrant magenta-purple lower-right bloom */}
        <motion.div
          animate={{
            x: ['6%', '-5%', '6%'],
            y: ['4%', '-6%', '4%'],
            scale: [1, 1.14, 1],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            bottom: '-18%',
            right: '-12%',
            width: '74vw',
            height: '74vh',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(217,70,239,0.82) 0%, rgba(126,34,206,0.62) 45%, transparent 74%)',
            filter: 'blur(95px)',
          }}
        />

        {/* Royal blue lower-right corner depth */}
        <motion.div
          animate={{
            x: ['-4%', '5%', '-4%'],
            y: ['5%', '-4%', '5%'],
          }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            bottom: '-24%',
            left: '24%',
            width: '60vw',
            height: '58vh',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(36,71,255,0.68) 0%, rgba(56,189,248,0.22) 50%, transparent 74%)',
            filter: 'blur(100px)',
          }}
        />

        {/* Warm golden highlight right behind script */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 46% 36% at 50% 50%, rgba(251,146,60,0.30) 0%, transparent 72%)',
          }}
        />

        {/* Soft edge vignette for authentic glass-display depth */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at center, transparent 48%, rgba(10,4,22,0.42) 100%)',
          }}
        />
      </div>

      {/* ── CENTER GREETING ("hello" only) ── */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{
            opacity: 1,
            clipPath: 'inset(0% 100% 0% 0%)',
            scale: 0.96,
            y: 8,
          }}
          animate={
            exiting
              ? { opacity: 0, clipPath: 'inset(0% 0% 0% 0%)', scale: 1.04, y: -10 }
              : { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1, y: 0 }
          }
          transition={
            exiting
              ? { duration: 0.28, ease: APPLE_EASE }
              : {
                  clipPath: { duration: 1.7, delay: 0.18, ease: [0.35, 0, 0.25, 1] },
                  scale: { duration: 1.35, delay: 0.18, ease: APPLE_EASE },
                  y: { duration: 1.15, delay: 0.18, ease: APPLE_EASE },
                }
          }
          className="text-center leading-none"
          style={{
            fontFamily: GREETING.fontFamily,
            fontSize: GREETING.fontSize,
            fontWeight: GREETING.fontWeight,
            letterSpacing: GREETING.letterSpacing,
            color: '#ffffff',
            textShadow:
              '0 0 28px rgba(255,255,255,0.42), 0 8px 34px rgba(18,7,33,0.38)',
            padding: '0.18em 0.35em',
          }}
        >
          {GREETING.text}
        </motion.div>
      </div>

      {/* ── DISCREET BOTTOM SKIP HINT ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={exiting ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
        transition={{ duration: exiting ? 0.18 : 0.6, delay: exiting ? 0 : 0.65, ease: APPLE_EASE }}
        className="pointer-events-none absolute bottom-8 sm:bottom-10 z-10 flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white/85 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em]"
      >
        <span>Tap to enter</span>
      </motion.div>
    </motion.div>
  );
}
