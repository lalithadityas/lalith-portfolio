import { motion } from 'framer-motion';
import { personalData } from '../../data/personal';
import { FiArrowUpRight, FiMail, FiMapPin } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import Magnetic from '../common/Magnetic';

export default function Contact() {
  const email = personalData.email;

  const socials = [
    { name: 'LinkedIn', href: personalData.linkedin, icon: <FaLinkedin />, bg: '#38BDF8' },
    { name: 'GitHub', href: personalData.github, icon: <FaGithub />, bg: '#FFF8E7' },
    { name: 'Gmail', href: `mailto:${personalData.email}`, icon: <FiMail />, bg: '#FF5D8F' },
    { name: 'Instagram', href: personalData.instagram, icon: <FaInstagram />, bg: '#A78BFA' },
  ];

  return (
    <section id="contact" className="relative w-full">
      <div className="relative w-full overflow-hidden comic-halftone-yellow pt-20 sm:pt-28 pb-16 sm:pb-20 px-5 sm:px-8 md:px-12">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="space-y-6"
          >
            <span className="inline-block px-4 py-1 rounded-full bg-[#111111] text-[#FFD60A] font-mono text-[11px] font-black uppercase tracking-[0.22em]">
              Let&apos;s Collaborate
            </span>

            <h2
              className="comic-stroke-title uppercase"
              style={{ fontSize: 'clamp(3.6rem, 11vw, 9rem)' }}
            >
              LET&apos;S BUILD <span style={{ color: '#FF5D8F' }}>TOGETHER!</span>
            </h2>

            <p className="inline-block max-w-lg mx-auto font-body font-semibold text-sm sm:text-base text-[#111111] bg-[#FFF8E7] border-[3px] border-[#111111] rounded-2xl px-6 py-4 shadow-[5px_5px_0px_#111111]">
              Open for software engineering opportunities, freelance builds, and meaningful product collaborations.
            </p>

            <div className="flex flex-col items-center gap-4 pt-2">
              <Magnetic>
                <a
                  id="contact-cta-btn"
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-3 px-9 py-4 rounded-full border-[3.5px] border-[#111111] bg-[#FF5D8F] text-[#111111] shadow-[6px_6px_0px_#111111] font-mono font-black text-xs sm:text-sm uppercase tracking-[0.16em] no-underline cursor-pointer transition-all duration-120 hover:bg-[#38BDF8] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0px_#111111] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                >
                  <span>Message Me</span>
                  <FiMail className="w-4 h-4 stroke-[2.5]" />
                </a>
              </Magnetic>

              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF8E7] border-[2.5px] border-[#111111] font-mono text-[11px] font-bold text-[#111111]">
                <FiMapPin className="w-3.5 h-3.5" />
                <span>{personalData.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Bottom Contact Bar */}
          <div className="mt-14 pt-8 border-t-[3.5px] border-[#111111] flex flex-col md:flex-row items-center justify-between gap-5">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#FFF8E7] border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] font-mono text-xs font-bold text-[#111111] no-underline hover:bg-[#4ADE80] transition-colors break-all"
            >
              <FiMail className="w-4 h-4 shrink-0" />
              <span>{email}</span>
            </a>

            <ul className="flex flex-wrap items-center justify-center gap-3">
              {socials.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] font-mono text-[11px] font-black uppercase text-[#111111] no-underline transition-all duration-120 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#111111] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
                    style={{ backgroundColor: link.bg }}
                  >
                    <span className="text-sm">{link.icon}</span>
                    <span className="hidden sm:inline">{link.name}</span>
                    <FiArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
