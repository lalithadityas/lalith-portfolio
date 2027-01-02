import { personalData } from './personal';

export const codingSection = {
  id: 'coding',
  title: 'CODING',
  eyebrow: 'DSA · Competitive Programming · Profiles',
  align: 'right',
  barBg: '#F7CE5B',
  textColor: '#0B0F19',
  btnVariant: 'dark',
  summary:
    'Solved 400+ DSA problems across LeetCode, HackerRank, and CodeChef, strengthening Data Structures & Algorithms, debugging, and software engineering fundamentals.',
};

export const codingData = {
  stats: [
    { label: 'DSA Problems Solved', value: '400+' },
    { label: 'Platforms', value: 'LeetCode · HackerRank · CodeChef' },
    { label: 'Active Profiles', value: '4 Verified' },
  ],
  profiles: [
    {
      key: 'leetcode',
      label: 'LeetCode',
      href: personalData.codingProfiles.leetcode,
      handle: 'lalithadityas',
      displayUrl: 'leetcode.com/lalithadityas',
      subtitle: 'DSA & Algorithmic Practice',
      tracks: ['Arrays & Hashing', 'Trees & Graphs', 'Dynamic Programming'],
    },
    {
      key: 'github',
      label: 'GitHub',
      href: personalData.github,
      handle: '@lalithadityas',
      displayUrl: 'github.com/lalithadityas',
      subtitle: 'Open Source & Full-Stack Systems',
      tracks: ['Java · Spring Boot', 'React · Tailwind', 'PostgreSQL · REST'],
    },
    {
      key: 'codechef',
      label: 'CodeChef',
      href: personalData.codingProfiles.codechef,
      handle: 'lalithadityas',
      displayUrl: 'codechef.com/users/lalithadityas',
      subtitle: 'Competitive Programming',
      tracks: ['Contest Solving', 'Greedy & Math', 'Time Complexity'],
    },
    {
      key: 'hackerrank',
      label: 'HackerRank',
      href: personalData.codingProfiles.hackerrank,
      handle: 'lalithadityas',
      displayUrl: 'hackerrank.com/lalithadityas',
      subtitle: 'Engineering Intern · Sep 2025',
      tracks: ['Problem Solving', 'Java & Python', 'SQL & Systems'],
    },
  ],
};
