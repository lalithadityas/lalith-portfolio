import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import FadeIn from '../common/FadeIn';
import Magnetic from '../common/Magnetic';
import { aboutData } from '../../data/about';
import { personalData } from '../../data/personal';
import {
  FiFile, FiDownload, FiX, FiMinus, FiPlus, FiMail
} from 'react-icons/fi';
import { FaGithub, FaLinkedinIn, FaMediumM, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { motion, AnimatePresence } from 'framer-motion';

/* ─────────────────────────────────────────
   RESUME VIEWER (Portaled Comic Neo-Brutalist modal)
───────────────────────────────────────── */
const ResumeViewer = ({ isOpen, onClose }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const handleClose = useCallback(() => {
    setIsFullscreen(false);
    setZoomLevel(1);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          key="rv-root"
          role="dialog"
          aria-modal="true"
          aria-label="Resume viewer"
          className="fixed inset-0 z-[9999]"
        >
          <motion.div
            key="rv-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 z-[9998] bg-[#111111]/75 backdrop-blur-[2px]"
          />

          <motion.div
            key="rv-panel-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className={`fixed inset-0 z-[9999] flex items-center justify-center ${
              isFullscreen ? 'p-0' : 'p-3 sm:p-6'
            }`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full flex flex-col bg-[#FFF8E7] overflow-hidden ${
                isFullscreen
                  ? 'rounded-none border-0 h-dvh w-screen max-w-none shadow-none'
                  : 'rounded-[22px] border-[4px] border-[#111111] shadow-[10px_10px_0px_#111111]'
              }`}
              style={
                isFullscreen
                  ? undefined
                  : {
                      maxWidth: `min(96vw, ${Math.round(920 * zoomLevel)}px)`,
                      height: `min(${Math.round(90 * Math.max(0.55, zoomLevel))}dvh, ${Math.round(880 * zoomLevel)}px)`,
                    }
              }
            >
              {/* Header Bar */}
              <div className="relative flex items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#FFD60A] border-b-[4px] border-[#111111] shrink-0">
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close resume"
                    className="w-7 h-7 rounded-full bg-[#FF5D8F] border-[2.5px] border-[#111111] flex items-center justify-center text-[#111111] shadow-[2px_2px_0px_#111111] cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                  >
                    <FiX className="w-3.5 h-3.5 stroke-[3]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (isFullscreen) {
                        setIsFullscreen(false);
                        setZoomLevel(1);
                      } else {
                        setZoomLevel((prev) => Math.max(prev - 0.25, 0.5));
                      }
                    }}
                    aria-label="Zoom out"
                    className="w-7 h-7 rounded-full bg-[#FFF8E7] border-[2.5px] border-[#111111] flex items-center justify-center text-[#111111] shadow-[2px_2px_0px_#111111] cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                  >
                    <FiMinus className="w-3.5 h-3.5 stroke-[3]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (zoomLevel < 1 && !isFullscreen) {
                        setZoomLevel((prev) => Math.min(prev + 0.25, 1));
                      } else {
                        setIsFullscreen((prev) => !prev);
                        setZoomLevel(1);
                      }
                    }}
                    aria-label="Toggle fullscreen"
                    className="w-7 h-7 rounded-full bg-[#4ADE80] border-[2.5px] border-[#111111] flex items-center justify-center text-[#111111] shadow-[2px_2px_0px_#111111] cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                  >
                    <FiPlus className="w-3.5 h-3.5 stroke-[3]" />
                  </button>
                </div>

                <div className="flex items-center gap-2 font-mono text-xs sm:text-sm font-black uppercase tracking-wider text-[#111111] min-w-0">
                  <FiFile className="w-4 h-4 stroke-[2.5] shrink-0" />
                  <span className="truncate">Resume.pdf</span>
                </div>

                <a
                  href={aboutData.resumePath}
                  download="Resume.pdf"
                  title="Download"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111111] text-[#FFD60A] border-[2.5px] border-[#111111] font-mono text-[10px] font-black uppercase tracking-wider no-underline hover:bg-[#FF5D8F] hover:text-[#111111] transition-colors"
                >
                  <FiDownload className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span className="hidden sm:inline">Download</span>
                </a>
              </div>

              <div className="flex-1 min-h-0 bg-white overflow-hidden">
                <iframe
                  src={`${aboutData.resumePath}#toolbar=0&navpanes=0&view=FitH`}
                  title="Lalith Aditya Resume"
                  className="w-full h-full border-0 block"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

/* ─────────────────────────────────────────
   INLINE BIO HIGHLIGHTS (reads from src/data/about.js)
───────────────────────────────────────── */
function renderHighlightedBio(text, highlights = []) {
  if (!highlights.length) return text;
  const escaped = highlights.map((h) => h.phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(pattern);

  return parts.map((part, idx) => {
    const match = highlights.find((h) => h.phrase.toLowerCase() === part.toLowerCase());
    if (!match) return <span key={idx}>{part}</span>;
    return (
      <span
        key={idx}
        className="inline-block font-extrabold px-1.5 py-[1px] mx-0.5 rounded-[4px] border-[2px] border-[#111111] text-[#111111] shadow-[2px_2px_0px_#111111] leading-[1.35] align-baseline"
        style={{ backgroundColor: match.bg }}
      >
        {part}
      </span>
    );
  });
}

export default function About() {
  const [viewerOpen, setViewerOpen] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const roles = aboutData.rotatingRoles ?? [];

  useEffect(() => {
    if (roles.length <= 1) return undefined;
    const interval = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [roles.length]);

  const ABOUT_TEXT = aboutData.description;
  const nameParts = (personalData.displayName || 'LALITH ADITYA').split(' ');
  const activeRoleLines = roles[roleIdx] ?? [];

  return (
    <>
      <ResumeViewer isOpen={viewerOpen} onClose={() => setViewerOpen(false)} />

      <section id="about" className="relative w-full border-b-[4px] border-[#111111]">
        <div className="relative w-full min-h-[92vh] flex items-center justify-center overflow-hidden comic-halftone px-5 sm:px-8 md:px-10 py-24 sm:py-28">
          {/* Main Content */}
          <div className="relative z-10 flex flex-col items-center gap-12 sm:gap-14 w-full max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="flex flex-col items-center text-center"
            >
              <div className="relative flex flex-col items-center">
                <h2
                  className="comic-stroke-title uppercase"
                  style={{ fontSize: 'clamp(3.6rem, 9vw, 8.2rem)' }}
                >
                  ABOUT <span style={{ color: '#38BDF8' }}>ME.</span>
                </h2>
                <span className="relative -mt-3 sm:-mt-5 -rotate-2 inline-block px-5 sm:px-7 py-1.5 sm:py-2 rounded-2xl bg-[#FFD60A] border-[3.5px] border-[#111111] shadow-[5px_5px_0px_#111111] font-mono font-black text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.2em] text-[#111111]">
                  {aboutData.subheading}
                </span>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)_240px] items-center gap-8 xl:gap-12 w-full">
              {/* LEFT COLUMN: Identity block (all contents preserved) */}
              <FadeIn delay={0.08} x={-24} y={0} className="w-full max-w-[290px]">
                <div className="bg-[#FFF8E7] border-[3.5px] border-[#111111] rounded-[20px] p-5 sm:p-6 shadow-[6px_6px_0px_#111111] text-left">
                  <p
                    className="inline-block text-2xl sm:text-[1.95rem] leading-none mb-1.5 tracking-[0.06em] uppercase text-[#111111]"
                    style={{
                      fontFamily: "'Bangers', 'Anton', Impact, sans-serif",
                    }}
                  >
                    Hello, I&apos;m
                  </p>

                  <h3
                    className="uppercase text-[#111111]"
                    style={{
                      fontFamily: "'Anton', Impact, sans-serif",
                      fontSize: 'clamp(2.6rem, 4.4vw, 3.9rem)',
                      lineHeight: 0.94,
                      letterSpacing: '0.01em',
                    }}
                  >
                    {nameParts.map((word, idx) => (
                      <span key={idx} className="block">
                        {word}
                      </span>
                    ))}
                  </h3>

                  {/* 3-line Rotating Role Badges */}
                  <div className="mt-4 mb-4 min-h-[5.4rem] flex items-start">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={roleIdx}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.35 }}
                        className="flex flex-col items-start gap-1.5"
                      >
                        {activeRoleLines.map((line) => (
                          <span
                            key={line.text}
                            className="inline-block px-2.5 py-0.5 rounded-md border-[2.5px] border-[#111111] font-mono font-black text-[11px] uppercase tracking-[0.12em] text-[#111111] shadow-[2px_2px_0px_#111111]"
                            style={{ backgroundColor: line.bg }}
                          >
                            {line.text}
                          </span>
                        ))}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <p className="font-body font-medium text-xs leading-[1.85] text-[#111111] pt-3 border-t-[2.5px] border-dashed border-[#111111]/40">
                    {(aboutData.cardSummary ?? []).map((seg, i) =>
                      seg.highlight ? (
                        <span
                          key={i}
                          className="inline-block font-bold px-1 py-0 rounded-[3px] border-[1.5px] border-[#111111] leading-[1.35]"
                          style={{ backgroundColor: seg.highlight }}
                        >
                          {seg.text}
                        </span>
                      ) : (
                        <span key={i}>{seg.text}</span>
                      )
                    )}
                  </p>
                </div>
              </FadeIn>

              {/* CENTER COLUMN: About description inside crisp comic caption panel */}
              <div className="max-w-[660px] mx-auto w-full">
                <div className="bg-[#FFF8E7] border-[4px] border-[#111111] rounded-[22px] p-6 sm:p-8 shadow-[8px_8px_0px_#111111] relative">
                  <span className="inline-block absolute -top-3.5 left-6 px-3 py-0.5 rounded-full bg-[#38BDF8] border-[2.5px] border-[#111111] font-mono text-[10px] font-black uppercase tracking-widest text-[#111111] shadow-[2px_2px_0px_#111111]">
                    About
                  </span>
                  <p
                    className="font-body font-semibold leading-[1.95] text-[#111111] text-center"
                    style={{ fontSize: 'clamp(1rem, 1.5vw, 1.2rem)' }}
                  >
                    {renderHighlightedBio(ABOUT_TEXT, aboutData.bioHighlights)}
                  </p>
                </div>
              </div>

              {/* RIGHT COLUMN: Click-only Resume button & all socials */}
              <FadeIn delay={0.12} x={24} y={0} className="w-full lg:w-auto flex flex-col items-start lg:items-end gap-5">
                <motion.button
                  type="button"
                  onClick={() => setViewerOpen(true)}
                  whileHover={{ y: -2 }}
                  whileTap={{ x: 3, y: 3 }}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full border-[3.5px] border-[#111111] bg-[#38BDF8] text-[#111111] shadow-[5px_5px_0px_#111111] font-mono text-xs sm:text-sm font-black uppercase tracking-[0.14em] transition-all duration-120 hover:bg-[#FFF8E7] cursor-pointer"
                >
                  <FiFile className="w-4 h-4 stroke-[2.5]" />
                  <span>Resume</span>
                </motion.button>

                <div className="w-full lg:w-auto flex flex-row flex-wrap lg:flex-col items-center lg:items-end gap-2.5 pt-3 border-t-[3px] border-[#111111]/25">
                  {[
                    { label: 'GitHub', href: personalData.github, icon: FaGithub, external: true, bg: '#FFF8E7' },
                    { label: 'LinkedIn', href: personalData.linkedin, icon: FaLinkedinIn, external: true, bg: '#38BDF8' },
                    { label: 'Email', href: `mailto:${personalData.email}`, icon: FiMail, external: false, bg: '#FF5D8F' },
                    { label: 'Medium', href: personalData.medium, icon: FaMediumM, external: true, bg: '#4ADE80' },
                    { label: 'X (Twitter)', href: personalData.twitter, icon: FaXTwitter, external: true, bg: '#FFD60A' },
                    { label: 'Instagram', href: personalData.instagram, icon: FaInstagram, external: true, bg: '#A78BFA' },
                  ]
                    .filter((item) => Boolean(item.href))
                    .map((item) => {
                      const Icon = item.icon;
                      return (
                        <Magnetic key={item.label} strength={0.18}>
                          <a
                            href={item.href}
                            target={item.external ? '_blank' : undefined}
                            rel={item.external ? 'noreferrer' : undefined}
                            className="group inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FFF8E7] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] font-mono text-[11px] font-black uppercase tracking-[0.1em] text-[#111111] no-underline transition-all duration-120 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#111111] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                          >
                            <span>{item.label}</span>
                            <span
                              className="w-6 h-6 rounded-full border-2 border-[#111111] flex items-center justify-center"
                              style={{ backgroundColor: item.bg }}
                            >
                              <Icon className="w-3 h-3 text-[#111111]" />
                            </span>
                          </a>
                        </Magnetic>
                      );
                    })}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
