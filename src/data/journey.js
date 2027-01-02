/**
 * journey.js — Year-by-year engineering journey milestones.
 * Used by: Journey.jsx (winding S-curve editorial timeline).
 *
 * ── HOW TO UPDATE ────────────────────────────────────────────────────────────
 *
 *  • Edit a milestone:
 *      Change `year`, `arcLabel`, `title`, `status`, `summary`, `focus`, or
 *      `highlights` directly in the object below.
 *
 *  • Status options:   'completed' | 'current' | 'upcoming'
 *  • Accent options:   'emerald' | 'orange' | 'cobalt' | 'amber'
 *  • Shape options:    'clover' | 'sunburst' | 'radial' | 'asterisk'
 *  • Icon options:     'code' | 'dsa' | 'web' | 'next'
 *
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const journeyMeta = {
  eyebrow: 'My Journey',
  headingLead: 'The',
  headingAccent: 'Chapter',
  headingEnd: 'Timeline',
  subtitle:
    'From writing my first lines of code to building full-stack and AI-powered products — a year-by-year snapshot of what shaped me.',
};

export const journeyData = [
  {
    year: '2024',
    arcLabel: 'FOUNDATIONS',
    title: 'Started Learning to Code',
    status: 'completed',
    statusLabel: 'Chapter 01',
    accent: 'emerald',
    shape: 'clover',
    iconKey: 'code',
    summary:
      'Began B.Tech CSE at KL University and wrote my first real programs in C and Java — building problem-solving habits from the ground up.',
    focus: ['C', 'Java', 'Programming Logic', 'Core Basics'],
    highlights: [
      'Started B.Tech CSE (AI & NLP specialization) at KL University',
      'Learned core syntax, loops, functions, and clean logic',
    ],
  },
  {
    year: '2025',
    arcLabel: 'PROBLEM SOLVING',
    title: 'DSA & Core Engineering',
    status: 'completed',
    statusLabel: 'Chapter 02',
    accent: 'orange',
    shape: 'sunburst',
    iconKey: 'dsa',
    summary:
      'Moved from syntax to algorithmic thinking — diving into Data Structures, OOP, DBMS, SQL, and national-level hackathons.',
    focus: ['DSA', 'OOPs', 'DBMS', 'SQL'],
    highlights: [
      'Practiced structured problem solving across core data structures',
      'Built fast under pressure at Code4Change National Hackathon',
    ],
  },
  {
    year: '2026',
    arcLabel: 'FULL-STACK & AI',
    title: 'Web Development & AI Products',
    status: 'current',
    statusLabel: 'Current Focus',
    accent: 'cobalt',
    shape: 'radial',
    iconKey: 'web',
    summary:
      'Transitioned into end-to-end engineering — building scalable backend APIs, modern React UIs, and practical AI products live in production.',
    focus: ['React', 'Spring Boot', 'REST APIs', 'PostgreSQL', 'FastAPI'],
    highlights: [
      'Shipped BookNGo, SkillBridge (SIH 2026), and MaintAI',
      'Focused on architecture, auth, testing, and real deployments',
    ],
  },
  {
    year: '2027',
    arcLabel: 'NEXT CHAPTER',
    title: 'New Chapter Ahead',
    status: 'upcoming',
    statusLabel: 'Up Next',
    accent: 'amber',
    shape: 'asterisk',
    iconKey: 'next',
    summary:
      'Looking ahead to impactful engineering roles, deeper system design mastery, cloud infrastructure, and building software that scales.',
    focus: ['System Design', 'AWS', 'Docker', 'Internships'],
    highlights: [
      'Open for Software Engineering & Backend / Full-Stack internships',
      'Leveling up in distributed systems and cloud-native engineering',
    ],
  },
];
