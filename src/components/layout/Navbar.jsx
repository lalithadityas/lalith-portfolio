import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import BrandBadge from '../common/BrandBadge';

const NAV_LINKS = [
  { name: 'Hero', href: '#hero', visible: false },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
];

// Actual vertical section order on the page (Skills precedes Projects in App.jsx)
const SPY_ORDER = ['hero', 'about', 'skills', 'projects', 'education'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [overYellowBg, setOverYellowBg] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const handleNavClick = (e, href) => {
    if (!href?.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = href === '#education' ? 72 : 0;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    window.history.replaceState(null, '', href);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const probeY = window.innerHeight * 0.35;
      let current = 'hero';

      for (const id of SPY_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = id;
        }
      }

      setActiveSection(current);

      const navProbeY = 76;
      const isOverSection = (id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= navProbeY && rect.bottom >= 0;
      };
      setOverYellowBg(isOverSection('projects') || isOverSection('contact'));
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-[100] pointer-events-none px-3 sm:px-5 md:px-6 pt-3 sm:pt-4"
    >
      <div
        className={`relative max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between pointer-events-auto rounded-full border-[3px] border-[#111111] transition-all duration-200 ${
          overYellowBg
            ? 'bg-white shadow-[5px_5px_0px_#111111] h-[56px]'
            : scrolled
              ? 'bg-[#FFD60A] shadow-[5px_5px_0px_#111111] h-[56px]'
              : 'bg-[#FFF8E7] shadow-[5px_5px_0px_#111111] h-[64px]'
        }`}
      >
        <a href="#hero" onClick={(e) => handleNavClick(e, '#hero')} className="flex items-center no-underline group py-1">
          <BrandBadge size="md" inverted={scrolled && !overYellowBg} />
        </a>

        <div className="flex items-center gap-3 sm:gap-5 md:gap-6">
          <div className="hidden md:flex items-center gap-3">
            {NAV_LINKS.filter((link) => link.visible !== false).map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] font-black uppercase tracking-[0.1em] no-underline border-[2.5px] transition-all duration-150 ${
                    isActive
                      ? 'bg-[#111111] text-[#FFD60A] border-[#111111] shadow-[2px_2px_0px_#38BDF8]'
                      : 'bg-transparent text-[#111111] border-transparent hover:border-[#111111] hover:bg-[#FFF8E7]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="inline-flex items-center justify-center px-4 sm:px-5 py-2 rounded-full bg-[#38BDF8] text-[#111111] border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-[0.1em] no-underline whitespace-nowrap transition-all duration-120 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#111111] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
          >
            Connect With Me
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
