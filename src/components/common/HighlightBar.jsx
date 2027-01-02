import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiExternalLink, FiZap } from 'react-icons/fi';

const EXPO = [0.16, 1, 0.3, 1];

/**
 * Shared reusable item-card list used inside Hackathons and BeyondCode dropdowns.
 */
export function HighlightItemList({ items, accentColor = '#FFD60A' }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div
          key={item.title}
          className="p-4 sm:p-5 rounded-xl border-[3px] border-[#111111] bg-white shadow-[4px_4px_0px_#111111] space-y-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5">
            <div>
              <div className="flex items-center gap-2">
                <FiZap className="w-4 h-4 shrink-0 text-[#111111]" />
                <h3 className="font-display uppercase text-base sm:text-lg leading-snug text-[#111111]">
                  {item.title}
                </h3>
              </div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider mt-0.5 text-[#111111]/70">
                {item.subtitle}
              </p>
            </div>
            <span
              className="font-mono text-[11px] font-black uppercase px-2.5 py-1 rounded-full border-2 border-[#111111] shrink-0 self-start text-[#111111]"
              style={{ backgroundColor: accentColor }}
            >
              {item.period}
            </span>
          </div>

          <p className="font-body font-medium text-xs sm:text-sm leading-relaxed text-[#111111]/85">
            {item.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border-2 border-[#111111] bg-[#FFF8E7] text-[#111111]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {item.links?.length > 0 && (
              <div className="flex items-center gap-2">
                {item.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] font-black uppercase tracking-wider border-2 border-[#111111] bg-[#FFD60A] text-[#111111] shadow-[2px_2px_0px_#111111] no-underline hover:bg-[#FF5D8F] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                  >
                    <span>{link.label}</span>
                    <FiExternalLink className="w-3 h-3 stroke-[2.5]" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Edge-anchored alternating Neo-Brutalist dropdown bars on vibrant sky-blue (#52A0FF).
 */
export default function HighlightBar({
  id,
  title,
  eyebrow,
  summary,
  align = 'left',
  barBg = '#FFD60A',
  textColor = '#111111',
  btnVariant = 'light',
  delay = 0,
  spacingClass = 'py-4 sm:py-5 md:py-6',
  children,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const isLeft = align === 'left';
  const isLightBtn = btnVariant === 'light';

  return (
    <section
      id={id}
      className={`relative z-20 w-full ${spacingClass} bg-[#52A0FF] overflow-hidden`}
    >
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay, ease: EXPO }}
        className={`w-[90%] sm:w-[80%] md:w-[74%] border-y-[3.5px] border-[#111111] overflow-hidden ${
          isLeft
            ? 'mr-auto border-r-[3.5px] border-l-0 shadow-[6px_6px_0px_#111111]'
            : 'ml-auto border-l-[3.5px] border-r-0 shadow-[-6px_6px_0px_#111111]'
        }`}
      >
        {/* Edge-Anchored Bar Header */}
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-controls={`panel-${id}`}
          className="group w-full text-left cursor-pointer select-none px-6 sm:px-10 md:px-14 py-5 sm:py-6 md:py-7 flex items-center justify-between gap-4"
          style={{ backgroundColor: barBg, color: textColor }}
        >
          <h2
            className="font-display italic font-black uppercase tracking-[0.03em] leading-[1.08] whitespace-nowrap overflow-visible pr-3 sm:pr-5 py-0.5 transition-transform duration-200 group-hover:translate-x-1"
            style={{ fontSize: 'clamp(1.15rem, 3.2vw, 2.35rem)' }}
          >
            {title}
          </h2>

          <span
            className={`shrink-0 inline-flex items-center justify-center px-5 sm:px-7 py-2 sm:py-2.5 font-mono text-[11px] sm:text-xs font-black uppercase tracking-[0.14em] border-[3px] transition-all duration-120 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-active:translate-x-[3px] group-active:translate-y-[3px] group-active:shadow-none ${
              isLightBtn
                ? 'bg-white text-[#111111] border-[#111111] shadow-[4px_4px_0px_#111111]'
                : 'bg-[#111111] border-[#111111] shadow-[4px_4px_0px_#FFF8E7]'
            }`}
            style={!isLightBtn ? { color: barBg } : undefined}
          >
            {isOpen ? 'CLOSE' : 'OPEN'}
          </span>
        </button>

        {/* Expandable Panel Content */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={`panel-${id}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.34, ease: EXPO }}
              className="overflow-hidden"
            >
              <div className="border-t-[3.5px] border-[#111111] px-5 sm:px-8 md:px-10 py-6 sm:py-8 space-y-5 comic-halftone text-[#111111]">
                {eyebrow && (
                  <span className="inline-block px-3 py-0.5 rounded-full border-2 border-[#111111] bg-[#111111] text-[#FFD60A] font-mono text-[10px] font-black uppercase tracking-[0.18em]">
                    {eyebrow}
                  </span>
                )}

                {summary && (
                  <p className="font-body font-semibold text-sm sm:text-[15px] leading-relaxed max-w-3xl bg-[#FFF8E7] border-[3px] border-[#111111] rounded-xl px-4 py-3 shadow-[3px_3px_0px_#111111]">
                    {summary}
                  </p>
                )}

                {typeof children === 'function' ? children(true) : children}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
