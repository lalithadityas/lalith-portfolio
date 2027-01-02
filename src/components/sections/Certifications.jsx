import { FiAward, FiCheckCircle, FiExternalLink } from 'react-icons/fi';
import { FaAws } from 'react-icons/fa';
import { GrOracle } from 'react-icons/gr';
import HighlightBar from '../common/HighlightBar';
import { certificationsSection, certificationsData } from '../../data/certifications';

function getCertTheme(cert) {
  const haystack = `${cert.issuer ?? ''} ${cert.title ?? ''}`.toLowerCase();
  if (haystack.includes('aws') || haystack.includes('amazon')) {
    return { label: 'AWS', Icon: FaAws, iconClass: 'w-8 h-8', headerBg: '#FFD60A', iconColor: '#111111' };
  }
  if (haystack.includes('oracle') || haystack.includes('oci')) {
    return { label: 'OCI', Icon: GrOracle, iconClass: 'w-9 h-9', headerBg: '#FF5D8F', iconColor: '#111111' };
  }
  return { label: 'CERT', Icon: FiAward, iconClass: 'w-7 h-7', headerBg: '#4ADE80', iconColor: '#111111' };
}

export default function Certifications() {
  return (
    <HighlightBar
      {...certificationsSection}
      indexNumber="04"
      previewTags={['AWS Cloud Practitioner', 'OCI GenAI & Data Science']}
      delay={0.12}
      spacingClass="py-3 sm:py-3.5"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {certificationsData.map((cert) => {
          const theme = getCertTheme(cert);
          const CertIcon = theme.Icon;

          return (
            <article
              key={cert.title}
              className="rounded-[20px] border-[3.5px] border-[#111111] bg-[#FFF8E7] shadow-[5px_5px_0px_#111111] overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-1 hover:shadow-[7px_7px_0px_#111111]"
            >
              <div
                className="px-5 py-3 border-b-[3px] border-[#111111] flex items-center justify-between gap-2"
                style={{ backgroundColor: theme.headerBg }}
              >
                <span className="font-mono text-[10px] font-black uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full bg-[#FFF8E7] border-2 border-[#111111] text-[#111111]">
                  {theme.label}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-black uppercase text-[#111111]">
                  <FiCheckCircle className="w-3.5 h-3.5 stroke-[2.5]" />
                  Verified
                </span>
              </div>

              <div className="p-5 sm:p-6 flex flex-col justify-between gap-5 flex-1">
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center shrink-0 bg-white"
                    aria-hidden="true"
                  >
                    <CertIcon className={theme.iconClass} style={{ color: theme.iconColor }} />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <h4 className="font-display uppercase text-lg sm:text-xl leading-snug text-[#111111]">
                      {cert.title}
                    </h4>
                    <p className="font-mono text-[11px] font-bold uppercase text-[#111111]/70">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-[2.5px] border-dashed border-[#111111]/35">
                  <span className="font-mono text-[11px] font-black uppercase px-2.5 py-1 rounded-full border-2 border-[#111111] bg-white text-[#111111]">
                    Issued: {cert.date}
                  </span>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full font-mono text-[10px] font-black uppercase tracking-wider border-[2.5px] border-[#111111] bg-[#111111] text-[#FFD60A] shadow-[3px_3px_0px_#FF5D8F] no-underline hover:bg-[#FFD60A] hover:text-[#111111] transition-colors"
                    >
                      <span>Show Credential</span>
                      <FiExternalLink className="w-3 h-3 stroke-[2.5]" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </HighlightBar>
  );
}
