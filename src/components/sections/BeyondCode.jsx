import { FiCpu, FiDroplet } from 'react-icons/fi';
import { FaLeaf } from 'react-icons/fa';
import HighlightBar from '../common/HighlightBar';
import { beyondCodeSection, beyondCodeData } from '../../data/beyondCode';

const BADGE_CONFIG = {
  droplet: { icon: FiDroplet, bg: '#38BDF8', hl: '#FFD60A' },
  cpu: { icon: FiCpu, bg: '#FF5D8F', hl: '#38BDF8' },
  leaf: { icon: FaLeaf, bg: '#4ADE80', hl: '#FFD60A' },
};

export default function BeyondCode() {
  return (
    <HighlightBar
      {...beyondCodeSection}
      indexNumber="05"
      previewTags={['Social Internship', 'IoT Safety', 'Smart Irrigation']}
      delay={0.16}
      spacingClass="pt-3 sm:pt-3.5 pb-16 sm:pb-20 border-b-[4px] border-[#111111]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
        {beyondCodeData.map((item) => {
          const theme = BADGE_CONFIG[item.badgeKey] || BADGE_CONFIG.cpu;
          const Icon = theme.icon;

          return (
            <article
              key={item.title}
              className="relative rounded-[20px] border-[3.5px] border-[#111111] bg-[#FFF8E7] shadow-[5px_5px_0px_#111111] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-transform duration-150 hover:-translate-y-1 hover:shadow-[7px_7px_0px_#111111]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <h3 className="font-display uppercase text-2xl leading-none text-[#111111]">
                    {item.title}
                  </h3>
                  <div className="font-mono text-[11px] font-bold text-[#111111]/70">
                    {item.handle}
                  </div>
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-full border-2 border-[#111111] font-mono text-[10px] font-black uppercase text-[#111111]"
                    style={{ backgroundColor: theme.bg }}
                  >
                    {item.period}
                  </span>
                </div>

                <div
                  aria-hidden="true"
                  className="w-12 h-12 rounded-2xl border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center shrink-0 text-[#111111]"
                  style={{ backgroundColor: theme.bg }}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <div className="rounded-xl border-[2.5px] border-[#111111] bg-white p-4 space-y-2.5">
                <p className="font-body font-medium text-xs sm:text-sm leading-relaxed text-[#111111]">
                  {item.prefix}
                  <span
                    className="inline-block font-bold px-1.5 py-0.5 rounded border-2 border-[#111111] mx-0.5 text-[#111111]"
                    style={{ backgroundColor: theme.hl }}
                  >
                    {item.highlight}
                  </span>
                  {item.suffix}
                </p>

                {item.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] font-bold uppercase text-[#111111]/75"
                      >
                        #{tag.replace(/\s+/g, '')}
                      </span>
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
