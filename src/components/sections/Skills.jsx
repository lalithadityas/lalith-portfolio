import { motion, useScroll, useTransform } from 'framer-motion';
import { skillsData } from '../../data/skills';
import { useRef, useState, useEffect } from 'react';
import { FiCode } from 'react-icons/fi';
import {
  SiPython, SiC, SiJavascript, SiSpringboot, SiSpring, SiJsonwebtokens, SiNodedotjs,
  SiReact, SiHtml5, SiCss, SiTailwindcss, SiMysql, SiPostgresql, SiDocker,
  SiGithubactions, SiGit, SiGithub, SiPostman, SiEclipseide,
  SiLangchain, SiHuggingface,
} from 'react-icons/si';
import {
  FaJava, FaAws, FaDatabase, FaBoxes, FaSitemap, FaTable, FaKey, FaLock,
  FaSyncAlt, FaCompass, FaLayerGroup, FaMicrochip, FaLightbulb, FaBrain,
  FaUsers, FaCrown, FaCode, FaServer, FaLaptopCode, FaCloud, FaTools, FaBolt,
  FaProjectDiagram, FaLanguage, FaRobot,
} from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { TbApi, TbSql, TbBinaryTree } from 'react-icons/tb';

const SKILL_ICONS = {
  'java': { icon: FaJava, color: '#EA580C' },
  'python': { icon: SiPython, color: '#2563EB' },
  'c': { icon: SiC, color: '#00599C' },
  'javascript': { icon: SiJavascript, color: '#CA8A04' },
  'sql': { icon: TbSql, color: '#0284C7' },
  'spring boot': { icon: SiSpringboot, color: '#16A34A' },
  'rest apis': { icon: TbApi, color: '#4F46E5' },
  'spring mvc': { icon: SiSpring, color: '#16A34A' },
  'jwt authentication': { icon: SiJsonwebtokens, color: '#C026D3' },
  'node.js': { icon: SiNodedotjs, color: '#16A34A' },
  'microservices': { icon: FaBoxes, color: '#6366F1' },
  'react': { icon: SiReact, color: '#0284C7' },
  'reactjs': { icon: SiReact, color: '#0284C7' },
  'html': { icon: SiHtml5, color: '#E34F26' },
  'css': { icon: SiCss, color: '#1572B6' },
  'tailwind css': { icon: SiTailwindcss, color: '#06B6D4' },
  'mysql': { icon: SiMysql, color: '#4479A1' },
  'postgresql': { icon: SiPostgresql, color: '#336791' },
  'schema design': { icon: FaSitemap, color: '#0891B2' },
  'normalization': { icon: FaTable, color: '#0D9488' },
  'indexing': { icon: FaKey, color: '#0284C7' },
  'transaction management': { icon: FaLock, color: '#0EA5E9' },
  'aws (ec2, s3 basics)': { icon: FaAws, color: '#D97706' },
  'docker': { icon: SiDocker, color: '#2496ED' },
  'ci/cd fundamentals': { icon: SiGithubactions, color: '#2563EB' },
  'scrum': { icon: FaSyncAlt, color: '#7C3AED' },
  'agile methodology': { icon: FaCompass, color: '#8B5CF6' },
  'git': { icon: SiGit, color: '#F05032' },
  'github': { icon: SiGithub, color: '#111111' },
  'vs code': { icon: VscVscode, color: '#007ACC' },
  'postman': { icon: SiPostman, color: '#FF6C37' },
  'eclipse': { icon: SiEclipseide, color: '#2C2255' },
  'data structures': { icon: TbBinaryTree, color: '#EA580C' },
  'oops': { icon: FaLayerGroup, color: '#D97706' },
  'database management systems': { icon: FaDatabase, color: '#0284C7' },
  'operating systems': { icon: FaMicrochip, color: '#475569' },
  'problem solving': { icon: FaLightbulb, color: '#CA8A04' },
  'analytical thinking': { icon: FaBrain, color: '#0284C7' },
  'teamwork': { icon: FaUsers, color: '#0D9488' },
  'leadership': { icon: FaCrown, color: '#D97706' },
  'llms': { icon: FaBrain, color: '#7C3AED' },
  'rag': { icon: FaProjectDiagram, color: '#0284C7' },
  'langchain': { icon: SiLangchain, color: '#1C3C3C' },
  'vector databases': { icon: FaDatabase, color: '#0D9488' },
  'hugging face': { icon: SiHuggingface, color: '#CA8A04' },
  'nlp': { icon: FaLanguage, color: '#EC4899' },
  'generative ai': { icon: FaRobot, color: '#7C3AED' },
  'fastapi': { icon: FaBolt, color: '#0D9488' },
};

function getSkillIcon(skillName) {
  const key = String(skillName).trim().toLowerCase();
  if (SKILL_ICONS[key]) return SKILL_ICONS[key];
  if (key.includes('aws')) return SKILL_ICONS['aws (ec2, s3 basics)'];
  if (key.includes('react')) return SKILL_ICONS.react;
  if (key.includes('spring')) return SKILL_ICONS['spring boot'];
  if (key.includes('postgres')) return SKILL_ICONS.postgresql;
  if (key.includes('mysql')) return SKILL_ICONS.mysql;
  if (key.includes('docker')) return SKILL_ICONS.docker;
  if (key.includes('git')) return SKILL_ICONS.git;
  return { icon: FiCode, color: '#111111' };
}

const POP_HEADERS = ['#FFD60A', '#FF5D8F', '#4ADE80', '#A78BFA', '#FF8A00', '#38BDF8'];

const CATEGORY_ICONS = {
  'Programming Languages': <FaCode className="w-5 h-5" />,
  'Backend Development': <FaServer className="w-5 h-5" />,
  'Frontend Development': <FaLaptopCode className="w-5 h-5" />,
  'Databases': <FaDatabase className="w-5 h-5" />,
  'AI & Machine Learning': <FaBrain className="w-5 h-5" />,
  'AI & ML': <FaBrain className="w-5 h-5" />,
  'Cloud & DevOps': <FaCloud className="w-5 h-5" />,
  'Cloud & DevTools': <FaCloud className="w-5 h-5" />,
  'Developer Tools': <FaTools className="w-[18px] h-[18px]" />,
  'Core Concepts': <FaBrain className="w-5 h-5" />,
  'Soft Skills': <FaUsers className="w-5 h-5" />,
  'Web Development': <FaLaptopCode className="w-5 h-5" />,
  'Cloud Technologies': <FaCloud className="w-5 h-5" />,
  'Development Practices': <FaBolt className="w-5 h-5" />,
};

const EXPO = [0.16, 1, 0.3, 1];

function SkillCard({ cat, idx }) {
  const headerBg = POP_HEADERS[idx % POP_HEADERS.length];
  const icon = CATEGORY_ICONS[cat.title] || <FiCode className="w-5 h-5" />;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, rotate: idx % 2 === 0 ? -1.2 : 1.2 }}
      whileInView={{ opacity: 1, y: 0, rotate: idx % 2 === 0 ? -0.8 : 0.8 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: idx * 0.05, duration: 0.6, ease: EXPO }}
      className="shrink-0"
    >
      <div className="group rounded-[22px] bg-[#FFF8E7] border-[4px] border-[#111111] shadow-[7px_7px_0px_#111111] overflow-hidden w-[290px] sm:w-[320px] md:w-[360px] h-[270px] sm:h-[290px] md:h-[305px] flex flex-col transition-transform duration-150 hover:-translate-y-1.5 hover:shadow-[10px_10px_0px_#111111]">
        {/* Bold Pop-Art Header Strip */}
        <div
          className="px-5 py-3.5 border-b-[3.5px] border-[#111111] flex items-center gap-3 shrink-0"
          style={{ backgroundColor: headerBg }}
        >
          <span className="w-9 h-9 rounded-xl bg-[#FFF8E7] border-[2.5px] border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center justify-center text-[#111111] shrink-0">
            {icon}
          </span>
          <h3 className="font-display uppercase text-lg sm:text-[1.2rem] tracking-[0.02em] text-[#111111] leading-none truncate">
            {cat.title}
          </h3>
        </div>

        {/* Skill Pills */}
        <div className="p-5 flex flex-wrap gap-2 content-start overflow-y-auto flex-1">
          {cat.items.map((skill) => {
            const { icon: SkillIcon, color } = getSkillIcon(skill);
            return (
              <span
                key={skill}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[0.78rem] font-mono font-bold border-[2.5px] border-[#111111] bg-white text-[#111111] shadow-[2px_2px_0px_#111111] hover:bg-[#FFD60A] hover:-translate-y-0.5 transition-all duration-150"
              >
                <SkillIcon className="w-3.5 h-3.5 shrink-0" style={{ color }} aria-hidden="true" />
                <span>{skill}</span>
              </span>
            );
          })}
        </div>
      </div>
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
        const range = sliderRef.current.scrollWidth - window.innerWidth + 48;
        setScrollRange(range > 0 ? range : 0);
      }
    };

    const timer = setTimeout(calculateRange, 100);
    window.addEventListener('resize', calculateRange);

    let observer;
    if (sliderRef.current && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(calculateRange);
      observer.observe(sliderRef.current);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', calculateRange);
      if (observer) observer.disconnect();
    };
  }, [categories.length]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Horizontal slider completes across the full sticky track (no overlap gap with Projects)
  const horizontalProgress = useTransform(scrollYProgress, [0, 1], [0, 1], { clamp: true });
  const x = useTransform(horizontalProgress, [0, 1], [0, -scrollRange]);

  return (
    <div ref={containerRef} id="skills" className="relative h-[220vh] z-10 w-full">
      <section
        className="sticky w-full overflow-hidden flex flex-col justify-center comic-halftone-cyan border-b-[4px] border-[#111111]"
        style={{ top: '0px', height: '100vh' }}
      >
        <div className="relative w-full h-full overflow-hidden flex flex-col justify-center">
          {/* Header */}
          <div className="flex flex-col items-center text-center px-6 pt-16 sm:pt-20 mb-8 md:mb-12">
            <span className="inline-block mb-3 px-3.5 py-1 rounded-full bg-[#FFD60A] border-[2.5px] border-[#111111] shadow-[3px_3px_0px_#111111] font-mono text-[11px] font-black uppercase tracking-[0.2em] text-[#111111]">
              Powers &amp; Tools
            </span>
            <h2
              className="comic-stroke-title uppercase select-none"
              style={{ fontSize: 'clamp(4rem, 11vw, 8.6rem)' }}
            >
              SKILLS
            </h2>
          </div>

          {/* Horizontal Card Slider */}
          <div className="overflow-hidden w-full py-6">
            <motion.div
              ref={sliderRef}
              style={{ x }}
              className="flex gap-6 sm:gap-7 px-6 md:px-12 lg:px-20 w-max"
            >
              {categories.map((cat, idx) => (
                <SkillCard key={cat.title} cat={cat} idx={idx} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
