import { motion, useScroll, useTransform } from 'framer-motion';
import { skillsData } from '../../data/skills';
import { useRef, useState, useEffect } from 'react';
import { FiCode } from 'react-icons/fi';
import {
  SiPython,
  SiC,
  SiJavascript,
  SiSpringboot,
  SiSpring,
  SiJsonwebtokens,
  SiNodedotjs,
  SiReact,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiMysql,
  SiPostgresql,
  SiDocker,
  SiGithubactions,
  SiGit,
  SiGithub,
  SiPostman,
  SiEclipseide,
} from 'react-icons/si';
import {
  FaJava,
  FaAws,
  FaDatabase,
  FaBoxes,
  FaSitemap,
  FaTable,
  FaKey,
  FaLock,
  FaSyncAlt,
  FaCompass,
  FaLayerGroup,
  FaMicrochip,
  FaLightbulb,
  FaBrain,
  FaUsers,
  FaCrown,
  FaCode,
  FaServer,
  FaLaptopCode,
  FaCloud,
  FaTools,
  FaBolt,
} from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { TbApi, TbSql, TbBinaryTree } from 'react-icons/tb';

const SKILL_ICONS = {
  // Programming Languages
  'java': { icon: FaJava, color: '#EA580C' },
  'python': { icon: SiPython, color: '#3776AB' },
  'c': { icon: SiC, color: '#00599C' },
  'javascript': { icon: SiJavascript, color: '#CA8A04' },
  'sql': { icon: TbSql, color: '#0284C7' },

  // Backend Development
  'spring boot': { icon: SiSpringboot, color: '#6DB33F' },
  'rest apis': { icon: TbApi, color: '#4F46E5' },
  'spring mvc': { icon: SiSpring, color: '#6DB33F' },
  'jwt auth': { icon: SiJsonwebtokens, color: '#C026D3' },
  'jwt authentication': { icon: SiJsonwebtokens, color: '#C026D3' },
  'node.js': { icon: SiNodedotjs, color: '#339933' },
  'microservices': { icon: FaBoxes, color: '#6366F1' },

  // Frontend Development
  'react': { icon: SiReact, color: '#087EA4' },
  'reactjs': { icon: SiReact, color: '#087EA4' },
  'html': { icon: SiHtml5, color: '#E34F26' },
  'css': { icon: SiCss, color: '#1572B6' },
  'tailwind css': { icon: SiTailwindcss, color: '#06B6D4' },

  // Databases
  'mysql': { icon: SiMysql, color: '#4479A1' },
  'postgresql': { icon: SiPostgresql, color: '#4169E1' },
  'schema design': { icon: FaSitemap, color: '#0891B2' },
  'normalization': { icon: FaTable, color: '#0D9488' },
  'indexing': { icon: FaKey, color: '#0284C7' },
  'transactions': { icon: FaLock, color: '#0EA5E9' },
  'transaction management': { icon: FaLock, color: '#0EA5E9' },

  // Cloud & DevOps
  'aws (ec2, s3 basics)': { icon: FaAws, color: '#D97706' },
  'docker': { icon: SiDocker, color: '#2496ED' },
  'ci/cd fundamentals': { icon: SiGithubactions, color: '#2563EB' },
  'scrum': { icon: FaSyncAlt, color: '#7C3AED' },
  'agile methodology': { icon: FaCompass, color: '#8B5CF6' },

  // Developer Tools
  'git': { icon: SiGit, color: '#F05032' },
  'github': { icon: SiGithub, color: '#181717' },
  'vs code': { icon: VscVscode, color: '#007ACC' },
  'postman': { icon: SiPostman, color: '#FF6C37' },
  'eclipse': { icon: SiEclipseide, color: '#2C2255' },

  // Core Concepts
  'data structures': { icon: TbBinaryTree, color: '#EA580C' },
  'oops': { icon: FaLayerGroup, color: '#D97706' },
  'database management systems': { icon: FaDatabase, color: '#0284C7' },
  'operating systems': { icon: FaMicrochip, color: '#475569' },

  // Soft Skills
  'problem solving': { icon: FaLightbulb, color: '#CA8A04' },
  'analytical thinking': { icon: FaBrain, color: '#0284C7' },
  'teamwork': { icon: FaUsers, color: '#0D9488' },
  'leadership': { icon: FaCrown, color: '#D97706' },
};

function getSkillIcon(skillName, fallbackColor) {
  const key = String(skillName).trim().toLowerCase();
  if (SKILL_ICONS[key]) return SKILL_ICONS[key];
  if (key.includes('aws')) return SKILL_ICONS['aws (ec2, s3 basics)'];
  if (key.includes('react')) return SKILL_ICONS.react;
  if (key.includes('spring')) return SKILL_ICONS['spring boot'];
  if (key.includes('postgres')) return SKILL_ICONS.postgresql;
  if (key.includes('mysql')) return SKILL_ICONS.mysql;
  if (key.includes('docker')) return SKILL_ICONS.docker;
  if (key.includes('git')) return SKILL_ICONS.git;
  return { icon: FiCode, color: fallbackColor };
}

const CATEGORY_UI = {
  'Programming Languages': { icon: <FaCode className="w-5 h-5" />, accent: '#2563EB' },
  'Backend Development': { icon: <FaServer className="w-5 h-5" />, accent: '#4F46E5' },
  'Frontend Development': { icon: <FaLaptopCode className="w-5 h-5" />, accent: '#DB2777' },
  'Databases': { icon: <FaDatabase className="w-5 h-5" />, accent: '#0891B2' },
  'Cloud & DevOps': { icon: <FaCloud className="w-5 h-5" />, accent: '#7C3AED' },
  'Developer Tools': { icon: <FaTools className="w-[18px] h-[18px]" />, accent: '#059669' },
  'Core Concepts': { icon: <FaBrain className="w-5 h-5" />, accent: '#EA580C' },
  'Soft Skills': { icon: <FaUsers className="w-5 h-5" />, accent: '#0284C7' },
  // Backward compatibility aliases
  'Web Development': { icon: <FaLaptopCode className="w-5 h-5" />, accent: '#4F46E5' },
  'Cloud Technologies': { icon: <FaCloud className="w-5 h-5" />, accent: '#7C3AED' },
  'Development Practices': { icon: <FaBolt className="w-5 h-5" />, accent: '#DB2777' },
};

const EXPO = [0.16, 1, 0.3, 1];

// Convert hex accent to rgba for glass glow usage
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function SkillCard({ cat, idx, scrollYProgress, scrollRange }) {
  const ui = CATEGORY_UI[cat.title] || {};
  const accent = cat.accent || ui.accent || '#6366f1';
  const icon = cat.icon || ui.icon || <FiCode className="w-4 h-4" />;
  const [layout, setLayout] = useState({ cardCenter: 0, deltaP: 0.1 });

  useEffect(() => {
    const calculateCenter = () => {
      const width = window.innerWidth;
      let cardWidth = 350;
      let gap = 28;
      let paddingLeft = 80;

      if (width < 768) {
        cardWidth = 280;
        gap = 28;
        paddingLeft = 24;
      } else if (width < 1280) {
        cardWidth = 310;
        gap = 28;
        paddingLeft = 48;
      }

      const cardStart = paddingLeft + idx * (cardWidth + gap);
      const cardCenter = cardStart + cardWidth / 2;
      const deltaP = scrollRange > 0 ? 250 / scrollRange : 0.1;

      setLayout({ cardCenter, deltaP });
    };

    calculateCenter();
    window.addEventListener('resize', calculateCenter);
    return () => window.removeEventListener('resize', calculateCenter);
  }, [scrollRange, idx]);

  const pCenter = scrollRange > 0 ? (layout.cardCenter - window.innerWidth / 2) / scrollRange : 0.5;
  const pStart = pCenter - layout.deltaP;
  const pEnd = pCenter + layout.deltaP;

  const y = useTransform(
    scrollYProgress,
    [pStart - 0.05, pStart, pCenter, pEnd, pEnd + 0.05],
    [0, 0, -20, 0, 0]
  );

  const scale = useTransform(
    scrollYProgress,
    [pStart - 0.05, pStart, pCenter, pEnd, pEnd + 0.05],
    [1, 1, 1.08, 1, 1]
  );

  const shadow = useTransform(
    scrollYProgress,
    [pStart - 0.05, pStart, pCenter, pEnd, pEnd + 0.05],
    [
      '0 2px 10px rgba(0,0,0,0.03)',
      '0 2px 10px rgba(0,0,0,0.03)',
      `0 24px 48px rgba(0,0,0,0.12), 0 0 25px ${hexToRgba(accent, 0.12)}`,
      '0 2px 10px rgba(0,0,0,0.03)',
      '0 2px 10px rgba(0,0,0,0.03)'
    ]
  );

  const border = useTransform(
    scrollYProgress,
    [pStart - 0.05, pStart, pCenter, pEnd, pEnd + 0.05],
    [
      '1px solid rgba(0,0,0,0.06)',
      '1px solid rgba(0,0,0,0.06)',
      `1px solid ${hexToRgba(accent, 0.35)}`,
      '1px solid rgba(0,0,0,0.06)',
      '1px solid rgba(0,0,0,0.06)'
    ]
  );

  return (
    <motion.div
      key={cat.title}
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: idx * 0.06, duration: 0.7, ease: EXPO }}
      className="shrink-0"
    >
      <motion.div
        className="
          group
          relative
          rounded-[28px]
          bg-white/75
          p-6
          w-[280px]
          sm:w-[310px]
          md:w-[350px]
          h-[255px]
          sm:h-[275px]
          md:h-[295px]
        "
        style={{
          border,
          boxShadow: shadow,
          y,
          scale,
        }}
      >
        <div className="relative z-10 flex flex-col h-full">
          {/* Card header */}
          <div className="flex items-center gap-2.5 mb-5">
            {/* Category icon */}
            <div
              className="
                flex
                items-center
                justify-center
                shrink-0
                transition-transform
                duration-300
                group-hover:scale-110
              "
              style={{ color: accent }}
              aria-hidden="true"
            >
              {icon}
            </div>

            <h3
              className="
                text-[1.05rem]
                font-[700]
                uppercase
                tracking-[-0.03em]
                text-[#111827]
              "
            >
              {cat.title}
            </h3>
          </div>

          {/* Divider */}
          <div
            className="mb-5 h-px bg-black/5"
          />

          {/* Skill pills with tech icons */}
          <div className="flex flex-wrap gap-2 overflow-y-auto pr-1">
            {cat.items.map((skill) => {
              const { icon: SkillIcon, color } = getSkillIcon(skill, accent);
              return (
                <span
                  key={skill}
                  className="
                    inline-flex
                    items-center
                    gap-2
                    px-3
                    py-1.5
                    rounded-xl
                    text-[0.8rem]
                    font-medium
                    border
                    border-black/[0.07]
                    bg-white/90
                    text-[#1f2937]
                    shadow-[0_1px_2px_rgba(0,0,0,0.03)]
                    hover:border-black/15
                    hover:bg-white
                    hover:-translate-y-0.5
                    transition-all
                    duration-200
                  "
                >
                  <SkillIcon
                    className="w-4 h-4 shrink-0"
                    style={{ color }}
                    aria-hidden="true"
                  />
                  <span>{skill}</span>
                </span>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Skills() {
  const categories = skillsData.categories ?? [];
  const containerRef = useRef(null);
  const sliderRef = useRef(null);
  const [scrollRange, setScrollRange] = useState(0);

  useEffect(() => {
    const calculateRange = () => {
      if (sliderRef.current) {
        const range = sliderRef.current.scrollWidth - window.innerWidth;
        setScrollRange(range > 0 ? range : 0);
      }
    };

    const timer = setTimeout(calculateRange, 100);
    window.addEventListener('resize', calculateRange);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', calculateRange);
    };
  }, [categories.length]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Map horizontal slider progress to finish completely at 45% of section scroll
  // This guarantees skills is 100% scrolled to the end BEFORE Projects section starts rising up
  // and keeps Skills locked in place for the full duration of Projects takeover
  const horizontalProgress = useTransform(scrollYProgress, [0, 0.45], [0, 1], { clamp: true });
  const x = useTransform(horizontalProgress, [0, 1], [0, -scrollRange]);

  return (
    <div
      ref={containerRef}
      id="skills"
      className="relative h-[500vh] z-10"
    >
      <section
        className="
          sticky
          bg-[#f8f8f8]
          rounded-[40px]
          sm:rounded-[50px]
          md:rounded-[60px]
          border
          border-black/5
          overflow-hidden
          flex
          flex-col
          justify-center
          py-6
          md:py-12
        "
        style={{
          top: '64px',
          height: 'calc(100vh - 64px)',
        }}
      >
        {/* CONTENT */}
        <div className="w-full relative z-10">
          
          {/* Section header */}
          <div className="flex flex-col items-center text-center px-6 md:px-12 lg:px-20 pt-8 md:pt-16 lg:pt-20 mb-10 md:mb-14 lg:mb-16">
            <motion.div
              initial={{
                opacity: 0,
                y: 120,
                scale: 0.85,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.4,
              }}
              transition={{
                duration: 1.4,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h2
                className="
                  font-display
                  text-center
                  uppercase
                  font-black
                  tracking-[-0.08em]
                  leading-none
                  text-[#050505]
                  select-none
                "
                style={{
                  fontSize: 'clamp(5rem, 14vw, 10rem)',
                }}
              >
                SKILLS
              </h2>
            </motion.div>
          </div>

          {/* SKILL CARDS HORIZONTAL SLIDER */}
          <div className="overflow-hidden w-full pt-32 pb-24 -mt-32 -mb-24">
            <motion.div
              ref={sliderRef}
              style={{ x }}
              className="flex gap-7 px-6 md:px-12 lg:px-20 w-max"
            >
              {categories.map((cat, idx) => (
                <SkillCard
                  key={cat.title}
                  cat={cat}
                  idx={idx}
                  scrollYProgress={horizontalProgress}
                  scrollRange={scrollRange}
                />
              ))}
            </motion.div>
          </div>

          {/* Bottom Divider Line */}
          <div className="px-6 md:px-12 lg:px-20">
            <div className="w-full h-px bg-black/5 mt-6 mb-6 md:mt-10 md:mb-10 lg:mt-14 lg:mb-14" />
          </div>
        </div>
      </section>
    </div>
  );
}
