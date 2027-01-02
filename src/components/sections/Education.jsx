import { motion } from 'framer-motion';
import { FiAward, FiBookOpen, FiCheckCircle, FiMapPin } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';
import { educationSection, educationTimeline } from '../../data/education';

const EXPO = [0.16, 1, 0.3, 1];

const CARD_THEMES = [
  { floaterBg: '#FFD60A', Icon: FaGraduationCap, bg: '#2DD4BF', scoreBg: '#FFD60A' },
  { floaterBg: '#38BDF8', Icon: FiBookOpen, bg: '#FF5D8F', scoreBg: '#FFF8E7' },
  { floaterBg: '#FF5D8F', Icon: FiAward, bg: '#4ADE80', scoreBg: '#FFF8E7' },
];

function parseScore(firstAchievement = '') {
  const raw = String(firstAchievement).trim();
  const cgpaMatch = raw.match(/^([\d.]+)\s*(CGPA)$/i);
  if (cgpaMatch) return { value: cgpaMatch[1], unit: 'CGPA' };
  const pctMatch = raw.match(/^([\d.]+%)(?:\s+Percentage)?$/i);
  if (pctMatch) return { value: pctMatch[1], unit: 'Score' };
  return { value: raw, unit: 'Highlight' };
}

export default function Education() {
  const entries = [...educationTimeline].reverse();

  return (
    <section
      id={educationSection.id || 'education'}
      className="relative z-20 w-full bg-[#52A0FF] px-5 sm:px-8 md:px-10 pt-10 sm:pt-14 pb-12 sm:pb-16"
    >
      <div className="max-w-5xl mx-auto space-y-8 sm:space-y-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EXPO }}
          className="text-center"
        >
          <h2
            className="comic-stroke-title uppercase"
            style={{ fontSize: 'clamp(3rem, 7.5vw, 5.8rem)' }}
          >
            EDUCATION
          </h2>
        </motion.div>

        {/* Always-Visible Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-7 sm:gap-y-11 pt-4">
          {entries.map((item, idx) => {
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            const Icon = theme.Icon;
            const isFeatured = idx === 0;
            const [firstAch, ...otherAchs] = item.achievements ?? [];
            const score = firstAch ? parseScore(firstAch) : null;

            return (
              <motion.article
                key={item.degree || idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: EXPO }}
                className={`group relative transition-transform duration-150 hover:-translate-y-1 ${
                  isFeatured ? 'md:col-span-2' : ''
                }`}
              >
                {/* Top-Right Tilted Year Floater (black stamp with white ink border) */}
                <span className="absolute -top-4 -right-2 sm:-right-3 z-20 -rotate-[3deg] inline-flex items-center px-3.5 py-1.5 rounded-lg bg-[#111111] text-[#FFF8E7] border-[2.5px] border-[#FFF8E7] shadow-[3px_3px_0px_#111111] font-mono font-black text-xs sm:text-[13px] tracking-[0.06em] leading-none whitespace-nowrap select-none">
                  {item.period}
                </span>

                {/* Inner Card Panel */}
                <div className="rounded-[22px] border-[3.5px] border-[#111111] bg-[#FFF8E7] shadow-[6px_6px_0px_#111111] group-hover:shadow-[8px_8px_0px_#111111] overflow-hidden flex flex-col justify-between h-full transition-shadow duration-150">
                  <div
                    className="px-5 py-3 border-b-[3px] border-[#111111] flex flex-wrap items-center gap-2.5"
                    style={{ backgroundColor: theme.bg }}
                  >
                    {item.floater && (
                      <span
                        className="inline-flex items-center justify-center min-w-[42px] px-2.5 py-1 rounded-lg border-[2.5px] border-[#111111] shadow-[2px_2px_0px_#111111] font-display uppercase text-sm sm:text-base leading-none tracking-[0.04em] text-[#111111] select-none"
                        style={{ backgroundColor: theme.floaterBg }}
                      >
                        {item.floater}
                      </span>
                    )}
                    {item.tier && (
                      <span className="font-mono text-[10px] font-black uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full bg-[#FFF8E7] border-2 border-[#111111] text-[#111111]">
                        {item.tier}
                      </span>
                    )}
                    {item.isPursuing && (
                      <span className="font-mono text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#111111] text-[#FFD60A]">
                        Pursuing
                      </span>
                    )}
                  </div>

                  <div className="p-5 sm:p-6 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-start gap-4 min-w-0">
                        <div
                          className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center shrink-0 text-[#111111]"
                          style={{ backgroundColor: theme.bg }}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <div className="min-w-0 space-y-1">
                          <h3
                            className={`font-display uppercase leading-tight text-[#111111] ${
                              isFeatured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                            }`}
                          >
                            {item.degree}
                          </h3>
                          <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#111111]/75">
                            <FiMapPin className="w-3 h-3 shrink-0" />
                            <span>{item.institution}</span>
                          </p>
                        </div>
                      </div>

                      {score && (
                        <div
                          className="self-start sm:self-center shrink-0 rounded-2xl border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] px-4 py-2 text-center min-w-[96px]"
                          style={{ backgroundColor: theme.scoreBg }}
                        >
                          <div className="font-display text-2xl sm:text-3xl leading-none text-[#111111]">
                            {score.value}
                          </div>
                          <div className="font-mono text-[9px] font-black uppercase tracking-[0.18em] text-[#111111] mt-1">
                            {score.unit}
                          </div>
                        </div>
                      )}
                    </div>

                    {otherAchs.length > 0 && (
                      <div className="pt-3 border-t-[2.5px] border-dashed border-[#111111]/35 flex flex-wrap gap-2">
                        {otherAchs.map((ach, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-[#111111] bg-white font-mono text-[11px] font-bold text-[#111111]"
                          >
                            <FiCheckCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{ach}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
