import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  FaJava,
  FaCode,
  FaTerminal,
  FaBrain,
} from 'react-icons/fa';
import { SiReact, SiSpringboot, SiPython } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { FiCode, FiTerminal, FiDatabase, FiGitBranch, FiLayers } from 'react-icons/fi';
import { TbApi } from 'react-icons/tb';
import { personalData } from '../../data/personal';
import HeroTerminal from '../common/HeroTerminal';

const SPRING_POP = { type: 'spring', stiffness: 320, damping: 20 };

const HERO_ROLES = personalData.heroRoles?.length
  ? personalData.heroRoles
  : [personalData.role];

const LONGEST_HERO_ROLE = HERO_ROLES.reduce(
  (longest, role) => (role.length > longest.length ? role : longest),
  HERO_ROLES[0]
);

/* Comic halftone dot pattern */
const halftoneBg = {
  backgroundColor: '#FFF8E7',
  backgroundImage:
    'radial-gradient(#111111 1.35px, transparent 1.35px), radial-gradient(rgba(255, 214, 10, 0.35) 1.35px, #FFF8E7 1.35px)',
  backgroundSize: '26px 26px',
  backgroundPosition: '0 0, 13px 13px',
};

/* Die-cut comic sticker icon */
function ComicStickerIcon({
  Icon,
  bgColor = '#FFD60A',
  iconColor = '#111111',
  className = '',
  sizeClass = 'w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20',
  iconClass = 'w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10',
  rotate = 0,
  delay = 0.2,
  entered,
  floatAmp = 8,
  floatDur = 4.5,
  label,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotate: rotate - 18 }}
      animate={
        entered
          ? { opacity: 1, scale: 1, rotate }
          : { opacity: 0, scale: 0.5, rotate: rotate - 18 }
      }
      transition={{ ...SPRING_POP, delay }}
      className={`select-none absolute ${className}`}
    >
      <motion.div
        animate={{ y: [0, -floatAmp, 0] }}
        transition={{ duration: floatDur, repeat: Infinity, ease: 'easeInOut', delay }}
        whileHover={{ scale: 1.12, rotate: rotate * -0.4 }}
        className="group relative cursor-default"
      >
        <div
          className={`${sizeClass} rounded-2xl border-[3.5px] border-[#111111] flex items-center justify-center shadow-[5px_5px_0px_#111111] transition-transform duration-150 group-hover:shadow-[8px_8px_0px_#111111]`}
          style={{ backgroundColor: bgColor }}
        >
          <Icon className={iconClass} style={{ color: iconColor }} aria-hidden="true" />
        </div>
        {label && (
          <span className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded bg-[#111111] text-[#FFF8E7] font-mono text-[9px] font-bold uppercase tracking-wider border-2 border-[#111111]">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}

/* Comic starburst / action badge */
function ComicBurst({ text = 'VOL. 01', className = '', rotate = -10, bg = '#FF5D8F' }) {
  return (
    <div
      className={`pointer-events-none select-none px-3.5 py-1.5 rounded-full border-[3px] border-[#111111] font-mono text-[11px] font-black uppercase tracking-widest text-[#111111] shadow-[4px_4px_0px_#111111] ${className}`}
      style={{ backgroundColor: bg, transform: `rotate(${rotate}deg)` }}
    >
      {text}
    </div>
  );
}

export default function Hero({ introComplete = false }) {
  const sectionRef = useRef(null);
  const entered = introComplete;
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % HERO_ROLES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  const scrollToAbout = () => {
    const target = document.getElementById('about');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden"
    >
      {/* ── FULL-BLEED COMIC CANVAS ── */}
      <div
        className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center pt-16"
        style={halftoneBg}
      >
        {/* Top-left subtle Ben-Day corner wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#FFD60A]/40 blur-[2px] border-[3px] border-[#111111]/15"
        />
        {/* Bottom-right subtle Ben-Day corner wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#00E5FF]/35 blur-[2px] border-[3px] border-[#111111]/15"
        />

        {/* Diagonal comic speed-line accent behind center */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-44 sm:h-56 bg-[#FF5D8F]/12 -rotate-3 border-y-[3px] border-dashed border-[#111111]/20"
        />

        {/* ── FLOATING DIE-CUT TECH STICKERS ── */}
        {/* Top-left: Python */}
        <ComicStickerIcon
          Icon={SiPython}
          bgColor="#FFD60A"
          iconColor="#111111"
          className="top-[14%] left-[12%] sm:left-[24%] z-[5]"
          sizeClass="w-12 h-12 sm:w-16 sm:h-16"
          iconClass="w-6 h-6 sm:w-8 sm:h-8"
          rotate={-10}
          delay={0.22}
          entered={entered}
          floatAmp={7}
          floatDur={4.8}
          label="PYTHON"
        />

        {/* Top-left edge: Terminal */}
        <ComicStickerIcon
          Icon={FaTerminal}
          bgColor="#00E5FF"
          iconColor="#111111"
          className="top-[24%] left-[4%] sm:left-[7%] z-[5] hidden sm:block"
          sizeClass="w-12 h-12 md:w-14 md:h-14"
          iconClass="w-6 h-6 md:w-7 md:h-7"
          rotate={8}
          delay={0.3}
          entered={entered}
          floatAmp={6}
          floatDur={5.1}
        />

        {/* Top-right giant cropped sticker: Java */}
        <ComicStickerIcon
          Icon={FaJava}
          bgColor="#FF8A00"
          iconColor="#111111"
          className="top-[14%] right-[3%] sm:top-[14%] sm:right-[5%] z-[5]"
          sizeClass="w-16 h-16 sm:w-24 sm:h-24 md:w-28 md:h-28"
          iconClass="w-9 h-9 sm:w-14 sm:h-14 md:w-16 md:h-16"
          rotate={14}
          delay={0.18}
          entered={entered}
          floatAmp={10}
          floatDur={5.6}
          label="JAVA"
        />

        {/* Top-right mid: VS Code */}
        <ComicStickerIcon
          Icon={VscVscode}
          bgColor="#A78BFA"
          iconColor="#111111"
          className="top-[22%] right-[20%] z-[5] hidden md:block"
          sizeClass="w-12 h-12 lg:w-14 lg:h-14"
          iconClass="w-6 h-6 lg:w-7 lg:h-7"
          rotate={-7}
          delay={0.34}
          entered={entered}
          floatAmp={7}
          floatDur={4.9}
        />

        {/* Bottom-left: React */}
        <ComicStickerIcon
          Icon={SiReact}
          bgColor="#38BDF8"
          iconColor="#111111"
          className="bottom-[10%] left-[4%] sm:bottom-[12%] sm:left-[6%] z-[5]"
          sizeClass="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24"
          iconClass="w-9 h-9 sm:w-11 sm:h-11 md:w-13 md:h-13"
          rotate={-11}
          delay={0.28}
          entered={entered}
          floatAmp={9}
          floatDur={5.4}
          label="REACT"
        />

        {/* Bottom-left mid: Code */}
        <ComicStickerIcon
          Icon={FaCode}
          bgColor="#FF5D8F"
          iconColor="#111111"
          className="bottom-[20%] left-[19%] z-[5] hidden md:block"
          sizeClass="w-12 h-12 lg:w-14 lg:h-14"
          iconClass="w-6 h-6 lg:w-7 lg:h-7"
          rotate={9}
          delay={0.4}
          entered={entered}
          floatAmp={6}
          floatDur={5.2}
        />

        {/* Bottom-right: Spring Boot */}
        <ComicStickerIcon
          Icon={SiSpringboot}
          bgColor="#4ADE80"
          iconColor="#111111"
          className="bottom-[10%] right-[4%] sm:right-[7%] z-[5]"
          sizeClass="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24"
          iconClass="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12"
          rotate={-6}
          delay={0.36}
          entered={entered}
          floatAmp={8}
          floatDur={5.0}
          label="SPRING"
        />

        {/* Bottom-right mid: AI Brain */}
        <ComicStickerIcon
          Icon={FaBrain}
          bgColor="#F472B6"
          iconColor="#111111"
          className="bottom-[16%] right-[22%] z-[5] hidden md:block"
          sizeClass="w-13 h-13 lg:w-15 lg:h-15"
          iconClass="w-6 h-6 lg:w-8 lg:h-8"
          rotate={10}
          delay={0.44}
          entered={entered}
          floatAmp={7}
          floatDur={4.7}
          label="AI / ML"
        />

        {/* Decorative comic action pill */}
        <ComicBurst
          text="OPEN TO WORK"
          bg="#4ADE80"
          rotate={6}
          className="hidden sm:block absolute top-[38%] right-[4%] z-[6]"
        />

        {/* ── CENTERPIECE: COMIC "PORTFOLIO" + CAPTION RIBBON ── */}
        <motion.div
          style={{ y: titleY, scale: titleScale }}
          className="relative z-10 w-full max-w-[1260px] px-4 sm:px-8 flex flex-col items-center justify-center"
        >
          {/* Massive comic-stroked PORTFOLIO */}
          <div className="relative inline-flex flex-col items-center justify-center">
            <motion.span
              initial={{ opacity: 0, x: -14, y: 10 }}
              animate={
                entered
                  ? { opacity: 1, x: 0, y: 0 }
                  : { opacity: 0, x: -14, y: 10 }
              }
              transition={{ ...SPRING_POP, delay: 0.08 }}
              className="self-start -ml-0.5 sm:-ml-2 md:-ml-4 mb-1 sm:mb-2 leading-none whitespace-nowrap select-none uppercase text-[#111111] tracking-[0.04em]"
              style={{
                fontFamily: "'Anton', Impact, sans-serif",
                fontSize: 'clamp(1.7rem, 3.6vw, 3rem)',
              }}
            >
              {personalData.shortName}&apos;s
            </motion.span>

            <h1
              className="uppercase text-center whitespace-nowrap leading-[0.86] text-[#FFF8E7] select-none"
              style={{
                fontFamily: "'Anton', Impact, sans-serif",
                fontWeight: 400,
                fontSize: 'clamp(4.1rem, 18.5vw, 17.5rem)',
                letterSpacing: '-0.01em',
                WebkitTextStroke: '4px #111111',
                paintOrder: 'stroke fill',
                filter: 'drop-shadow(9px 9px 0px #111111)',
              }}
            >
              {'PORTFOLIO'.split('').map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 55, scale: 0.88 }}
                  animate={
                    entered
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0, y: 55, scale: 0.88 }
                  }
                  transition={{ ...SPRING_POP, delay: 0.04 + i * 0.035 }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </h1>

            {/* High-contrast comic caption ribbon with fixed size & rotating roles */}
            <motion.div
              initial={{ opacity: 0, scale: 0.82, rotate: -6, y: 20 }}
              animate={
                entered
                  ? { opacity: 1, scale: 1, rotate: -2.5, y: 0 }
                  : { opacity: 0, scale: 0.82, rotate: -6, y: 20 }
              }
              transition={{ ...SPRING_POP, delay: 0.42 }}
              className="relative -mt-4 sm:-mt-8 md:-mt-12 z-20 max-w-[92vw] overflow-hidden px-5 sm:px-9 py-2 sm:py-3 rounded-xl bg-[#FFD60A] border-[4px] border-[#111111] shadow-[7px_7px_0px_#111111] grid items-center justify-items-center"
            >
              {/* Invisible sizer locks the yellow box to the longest role width/height */}
              <span
                aria-hidden="true"
                className="col-start-1 row-start-1 invisible select-none pointer-events-none whitespace-nowrap uppercase font-black tracking-[0.05em] text-center"
                style={{
                  fontFamily: "'Anton', Impact, sans-serif",
                  fontSize: 'clamp(1.05rem, 3.2vw, 2.55rem)',
                  lineHeight: 1.08,
                }}
              >
                {LONGEST_HERO_ROLE}
              </span>

              <AnimatePresence mode="wait">
                <motion.span
                  key={HERO_ROLES[roleIdx]}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="col-start-1 row-start-1 block whitespace-nowrap uppercase font-black tracking-[0.05em] text-[#111111] text-center"
                  style={{
                    fontFamily: "'Anton', Impact, sans-serif",
                    fontSize: 'clamp(1.05rem, 3.2vw, 2.55rem)',
                    lineHeight: 1.08,
                  }}
                >
                  {HERO_ROLES[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>

        {/* ── TILTED NEO-BRUTALIST DEV TOOLBAR STRIP ── */}
        <motion.div
          initial={{ opacity: 0, y: 36, rotate: 6 }}
          animate={entered ? { opacity: 1, y: 0, rotate: 4 } : { opacity: 0, y: 36, rotate: 6 }}
          transition={{ ...SPRING_POP, delay: 0.55 }}
          aria-hidden="true"
          className="pointer-events-none hidden lg:flex items-center gap-4 px-5 py-2.5 rounded-xl border-[3px] border-[#111111] bg-[#FFF8E7] shadow-[5px_5px_0px_#111111] absolute bottom-8 left-1/4 -translate-x-1/2 z-[4]"
        >
          <FiCode className="w-5 h-5 text-[#111111]" />
          <FiTerminal className="w-5 h-5 text-[#111111]" />
          <FiDatabase className="w-5 h-5 text-[#111111]" />
          <TbApi className="w-5 h-5 text-[#111111]" />
          <FiGitBranch className="w-5 h-5 text-[#111111]" />
          <FiLayers className="w-5 h-5 text-[#111111]" />
        </motion.div>

        {/* ── BOTTOM CONTROLS: Neo-Brutalist Scroll Button + Terminal Pill ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ ...SPRING_POP, delay: 0.62 }}
          className="absolute bottom-6 sm:bottom-8 inset-x-0 z-20 flex flex-wrap items-center justify-center gap-4 px-4"
        >
          <button
            type="button"
            onClick={scrollToAbout}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border-[3px] border-[#111111] bg-[#FF5D8F] font-mono text-xs font-black uppercase tracking-[0.18em] text-[#111111] shadow-[4px_4px_0px_#111111] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#111111] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all cursor-pointer"
          >
            <span>Scroll Down</span>
            <span aria-hidden="true">↓</span>
          </button>

          <HeroTerminal />
        </motion.div>
      </div>
    </section>
  );
}