/**
 * tickers.js — Content for the horizontal marquee ticker strips.
 * Used by: StatsDivider.jsx (Hero → About), CurrentlyTicker.jsx (Projects → Education).
 */
import { projectsData } from './projects';
import { educationTimeline } from './education';

const btech = educationTimeline[educationTimeline.length - 1];
const cgpaText = btech?.achievements?.[0] || '9.24 CGPA';

export const statsTickerItems = [
  `${projectsData.length}+ LIVE PROJECTS`,
  '400+ DSA PROBLEMS SOLVED',
  cgpaText.toUpperCase(),
  'CLOUD & AI CERTS',
  'AWS & OCI CERTIFIED',
  'SIH 2026 BUILDER',
];

export const currentlyTickerItems = [
  'CURRENTLY PURSUING B.TECH CSE (AI & NLP) AT KL UNIVERSITY (9.24 CGPA).',
  'BUILDING FULL-STACK SaaS & AI APPLICATIONS — CERTIFYME, SKILLBRIDGE, BOOKNGO, MAINTAI & TEJAS BIRYANI ZONE.',
  'SOLVED 400+ DSA PROBLEMS ACROSS LEETCODE, HACKERRANK & CODECHEF.',
  'OPEN TO SOFTWARE ENGINEERING | BACKEND / FULL-STACK | AI/ML INTERNSHIPS.',
];
