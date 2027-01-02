import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { FiTerminal, FiLayers, FiCompass, FiCode } from 'react-icons/fi';
import { TbBinaryTree } from 'react-icons/tb';
import { journeyData, journeyMeta } from '../../data/journey';

const EXPO = [0.16, 1, 0.3, 1];

const ICON_MAP = {
  code: FiTerminal,
  dsa: TbBinaryTree,
  web: FiLayers,
  next: FiCompass,
};

const POP_THEMES = [
  { bg: '#4ADE80', tagBg: '#FFD60A' },
  { bg: '#FF8A00', tagBg: '#38BDF8' },
  { bg: '#38BDF8', tagBg: '#FF5D8F' },
  { bg: '#A78BFA', tagBg: '#FFD60A' },
];

const DESKTOP_CURVE_PATH = [
  'M 420 14',
  'C 420 72, 165 48, 165 112',
  'C 165 156, 212 170, 280 170',
  'C 395 170, 355 288, 500 315',
  'C 645 342, 825 276, 868 358',
  'C 908 432, 810 480, 720 480',
  'C 605 480, 645 598, 500 625',
  'C 355 652, 175 586, 132 668',
  'C 92 742, 190 790, 280 790',
  'C 395 790, 355 908, 500 935',
  'C 645 962, 825 896, 868 978',
  'C 908 1052, 810 1100, 720 1100',
  'C 605 1100, 625 1185, 515 1230',
  'C 455 1255, 485 1280, 500 1296',
].join(' ');

const DESKTOP_NODE_POSITIONS = [
  { cxPct: 28, cyPct: 13.08, side: 'left' },
  { cxPct: 72, cyPct: 36.92, side: 'right' },
  { cxPct: 28, cyPct: 60.77, side: 'left' },
  { cxPct: 72, cyPct: 84.62, side: 'right' },
];

function ComicMedallion({ item, index, isActive, onToggle }) {
  const theme = POP_THEMES[index % POP_THEMES.length];
  const Icon = ICON_MAP[item.iconKey] || FiCode;
  const isCurrent = item.status === 'current';

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.07, rotate: index % 2 === 0 ? -4 : 4 }}
      whileTap={{ scale: 0.96 }}
      aria-label={`Toggle details for ${item.year}: ${item.title}`}
      className="group relative flex flex-col items-center justify-center cursor-pointer focus:outline-none"
    >
      <div
        className={`relative w-[112px] h-[112px] sm:w-[132px] sm:h-[132px] rounded-full border-[4px] border-[#111111] flex items-center justify-center transition-all duration-150 ${
          isActive
            ? 'shadow-[8px_8px_0px_#111111] -translate-x-0.5 -translate-y-0.5'
            : 'shadow-[5px_5px_0px_#111111]'
        }`}
        style={{ backgroundColor: theme.bg }}
      >
        <Icon className="w-11 h-11 sm:w-12 sm:h-12 text-[#111111] stroke-[2.2]" aria-hidden="true" />
        {isCurrent && (
          <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-[#FF5D8F] border-[2.5px] border-[#111111] font-mono text-[9px] font-black uppercase text-[#111111] shadow-[2px_2px_0px_#111111]">
            NOW
          </span>
        )}
      </div>

      {/* Crisp horizontal pill label (never clips!) */}
      <span className="mt-3 px-3 py-1 rounded-full bg-[#111111] text-[#FFF8E7] font-mono text-[10px] font-black uppercase tracking-[0.14em] border-2 border-[#111111] whitespace-nowrap">
        {item.arcLabel}
      </span>
    </motion.button>
  );
}

function ComicStageCopy({ item, index, align = 'left', isActive }) {
  const theme = POP_THEMES[index % POP_THEMES.length];

  return (
    <div
      className={`bg-[#FFF8E7] border-[3.5px] border-[#111111] rounded-[20px] p-5 sm:p-6 shadow-[6px_6px_0px_#111111] space-y-3 ${
        align === 'right' ? 'md:text-right' : 'text-left'
      }`}
    >
      <div className={`flex flex-wrap items-center gap-2.5 ${align === 'right' ? 'md:justify-end' : ''}`}>
        <span
          className="leading-none uppercase text-[#111111]"
          style={{ fontFamily: "'Anton', Impact, sans-serif", fontSize: 'clamp(2.2rem, 4vw, 3.2rem)' }}
        >
          {item.year}
        </span>
        <span
          className="px-2.5 py-0.5 rounded-full border-[2.5px] border-[#111111] font-mono text-[10px] font-black uppercase tracking-[0.14em] text-[#111111] shadow-[2px_2px_0px_#111111]"
          style={{ backgroundColor: theme.tagBg }}
        >
          {item.statusLabel}
        </span>
      </div>

      <h3 className="font-display uppercase text-xl sm:text-2xl tracking-[0.01em] text-[#111111] leading-tight">
        {item.title}
      </h3>

      <p className="font-body font-medium text-sm leading-relaxed text-[#111111]/85">
        {item.summary}
      </p>

      <div className={`flex flex-wrap gap-1.5 pt-1 ${align === 'right' ? 'md:justify-end' : ''}`}>
        {item.focus.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-0.5 rounded-md border-2 border-[#111111] bg-white font-mono text-[10px] font-bold uppercase text-[#111111] shadow-[2px_2px_0px_#111111]"
          >
            {tag}
          </span>
        ))}
      </div>

      {isActive && item.highlights?.length > 0 && (
        <ul className="mt-2 pt-3 border-t-[2.5px] border-dashed border-[#111111]/35 space-y-1.5 text-xs font-medium text-[#111111]">
          {item.highlights.map((h) => (
            <li key={h} className={`flex items-start gap-2 ${align === 'right' ? 'md:flex-row-reverse' : ''}`}>
              <span
                className="w-2.5 h-2.5 rounded-sm border-2 border-[#111111] mt-1 shrink-0"
                style={{ backgroundColor: theme.bg }}
                aria-hidden="true"
              />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Journey() {
  const trackRef = useRef(null);
  const [expandedYear, setExpandedYear] = useState('2026');

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 72%', 'end 68%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 22,
    restDelta: 0.001,
  });

  const pathLength = useTransform(smoothProgress, [0, 1], [0.04, 1]);

  return (
    <section id="journey" className="relative w-full border-b-[4px] border-[#111111]">
      <div className="relative w-full overflow-hidden comic-halftone py-20 md:py-28 px-5 sm:px-8 md:px-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <span className="inline-block mb-3 px-3.5 py-1 rounded-full bg-[#FFD60A] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] font-mono text-[11px] font-black uppercase tracking-[0.2em] text-[#111111]">
            {journeyMeta.eyebrow}
          </span>

          <motion.h2
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EXPO }}
            className="comic-stroke-title uppercase mb-4"
            style={{ fontSize: 'clamp(3rem, 7vw, 5.8rem)' }}
          >
            <span style={{ color: '#FFFDF5' }}>{journeyMeta.headingLead}</span>{' '}
            <span style={{ color: '#FACC15' }}>{journeyMeta.headingAccent}</span>{' '}
            <span style={{ color: '#38BDF8' }}>{journeyMeta.headingEnd}</span>
          </motion.h2>

          <p className="font-body font-semibold text-sm sm:text-base text-[#111111] bg-[#FFF8E7] border-[3px] border-[#111111] rounded-xl px-5 py-3 shadow-[4px_4px_0px_#111111] inline-block">
            {journeyMeta.subtitle}
          </p>
        </div>

        {/* Desktop Winding S-Curve */}
        <div ref={trackRef} className="hidden md:block relative w-full max-w-[1000px] mx-auto aspect-[1000/1300]">
          <svg
            viewBox="0 0 1000 1300"
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            aria-hidden="true"
          >
            <path
              d={DESKTOP_CURVE_PATH}
              fill="none"
              stroke="rgba(17,17,17,0.16)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="12 16"
            />
            <motion.path
              d={DESKTOP_CURVE_PATH}
              fill="none"
              stroke="#111111"
              strokeWidth="14"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength }}
            />
            <motion.path
              d={DESKTOP_CURVE_PATH}
              fill="none"
              stroke="#FFD60A"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ pathLength }}
            />
          </svg>

          {journeyData.slice(0, 4).map((item, idx) => {
            const pos = DESKTOP_NODE_POSITIONS[idx];
            const isLeft = pos.side === 'left';
            const isActive = expandedYear === item.year;

            return (
              <div key={item.year}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.78 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: EXPO }}
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${pos.cxPct}%`, top: `${pos.cyPct}%` }}
                >
                  <ComicMedallion
                    item={item}
                    index={idx}
                    isActive={isActive}
                    onToggle={() => setExpandedYear((prev) => (prev === item.year ? null : item.year))}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: isLeft ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, delay: 0.06, ease: EXPO }}
                  className="absolute z-20 -translate-y-1/2 w-[48%]"
                  style={{
                    top: `${pos.cyPct}%`,
                    ...(isLeft ? { left: '44%' } : { right: '44%' }),
                  }}
                >
                  <ComicStageCopy
                    item={item}
                    index={idx}
                    align={isLeft ? 'left' : 'right'}
                    isActive={isActive}
                  />
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="md:hidden relative space-y-10">
          {journeyData.map((item, idx) => {
            const isActive = expandedYear === item.year;
            return (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: EXPO }}
                className="flex flex-col items-start gap-4"
              >
                <ComicMedallion
                  item={item}
                  index={idx}
                  isActive={isActive}
                  onToggle={() => setExpandedYear((prev) => (prev === item.year ? null : item.year))}
                />
                <div className="w-full">
                  <ComicStageCopy item={item} index={idx} align="left" isActive={isActive} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
