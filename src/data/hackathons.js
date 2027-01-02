import { experienceData } from './experience';

const code4Change = experienceData.find((e) => e.company.includes('Code4Change'));

export const hackathonsSection = {
  id: 'hackathons',
  title: 'HACKATHONS',
  eyebrow: 'Rapid Architecture & Product Builds',
  align: 'left',
  barBg: '#FA6D68',
  textColor: '#FFFFFF',
  btnVariant: 'light',
  summary:
    'National-level hackathons and high-pressure engineering sprints focused on scalable backend architecture and working full-stack deployments.',
};

export const hackathonsData = [
  {
    title: 'Smart India Hackathon (SIH) 2026 — PS26044',
    badge: 'PS26044 · Full-Stack Build',
    subtitle: 'SkillBridge · Academia–Industry Collaboration Portal',
    period: 'Aug 2026 – Present',
    badgeType: 'trophy',
    accent: 'cobalt',
    description:
      'Engineered 64 REST API endpoints across 12 controllers and 16 JPA entities with a deterministic 18-competency / 4-criteria opportunity matcher, college skill-gap analytics across 18 categories, and 155 passing tests.',
    tags: ['React', 'Java', 'Spring Boot', 'PostgreSQL', 'OpenAPI'],
    links: [
      { label: 'Live Demo', href: 'https://skillbridgeorg.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/lalithadityas/skillbridge' },
    ],
  },
  {
    title: code4Change?.company || 'Code4Change - KL University',
    badge: code4Change?.role || 'System Lead (Hackathon)',
    subtitle: 'National-Level Hackathon',
    period: code4Change?.period || 'Oct 2025',
    badgeType: 'medal',
    accent: 'coral',
    description:
      code4Change?.description ||
      'Led architectural design and rapid development of technical solutions in a national-level hackathon, focusing on deployment speed and scalability.',
    tags: code4Change?.skills || ['Leadership', 'Rapid Architecture'],
    links: [],
  },
];
