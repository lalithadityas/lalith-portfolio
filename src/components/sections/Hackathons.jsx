import { FiExternalLink } from 'react-icons/fi';
import { FaTrophy, FaMedal } from 'react-icons/fa';
import HighlightBar from '../common/HighlightBar';
import { hackathonsSection, hackathonsData } from '../../data/hackathons';

export default function Hackathons() {
  return (
    <HighlightBar
      {...hackathonsSection}
      indexNumber="02"
      previewTags={['SIH 2026 · PS26044', 'Code4Change']}
      delay={0.04}
      spacingClass="py-3 sm:py-3.5"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {hackathonsData.map((item, idx) => {
          const Icon = item.badgeType === 'trophy' ? FaTrophy : FaMedal;
          const headerBg = idx === 0 ? '#38BDF8' : '#FF8A00';

          return (
            <article
              key={item.title}
              className="rounded-[20px] border-[3.5px] border-[#111111] bg-[#FFF8E7] shadow-[5px_5px_0px_#111111] overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-1 hover:shadow-[7px_7px_0px_#111111]"
            >
              <div>
                <div
                  className="h-10 px-4 flex items-center justify-between border-b-[3px] border-[#111111]"
                  style={{ backgroundColor: headerBg }}
                >
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-3 h-3 rounded-full bg-[#FF5D8F] border-2 border-[#111111]" />
                    <span className="w-3 h-3 rounded-full bg-[#FFD60A] border-2 border-[#111111]" />
                    <span className="w-3 h-3 rounded-full bg-[#4ADE80] border-2 border-[#111111]" />
                  </div>
                  <span className="font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[#111111]">
                    HACKATHON.EXE
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1.5">
                      <h3 className="font-display uppercase text-lg sm:text-xl leading-snug text-[#111111]">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#FFD60A] border-2 border-[#111111] text-[#111111]">
                          {item.badge}
                        </span>
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-white border-2 border-[#111111] text-[#111111]">
                          {item.period}
                        </span>
                      </div>
                    </div>

                    <span
                      className="w-11 h-11 rounded-xl border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center shrink-0 text-[#111111]"
                      style={{ backgroundColor: headerBg }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  </div>

                  <p className="font-body font-medium text-xs sm:text-sm leading-relaxed text-[#111111]/85 pt-3 border-t-[2.5px] border-dashed border-[#111111]/35">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-2 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded border-2 border-[#111111] bg-white text-[#111111]"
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
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] font-black uppercase tracking-wider border-2 border-[#111111] bg-[#FFD60A] text-[#111111] shadow-[2px_2px_0px_#111111] no-underline hover:bg-[#FF5D8F] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                      >
                        <span>{link.label}</span>
                        <FiExternalLink className="w-3 h-3 stroke-[2.5]" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </HighlightBar>
  );
}
