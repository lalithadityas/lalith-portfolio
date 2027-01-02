import { experienceData } from './experience';

const agriIntern = experienceData.find((e) => e.company.includes('Agriculture'));

export const beyondCodeSection = {
  id: 'beyond-code',
  title: 'BEYOND CODE',
  eyebrow: 'Beyond Academics · Field Work · Community',
  align: 'right',
  barBg: '#BA9BFF',
  textColor: '#0B0F19',
  btnVariant: 'dark',
  summary:
    'Impact beyond software — agricultural domain internship, embedded IoT & sustainable hardware prototypes.',
};

export const beyondCodeData = [
  {
    title: 'Social Internship',
    handle: `@ ${agriIntern?.company || 'Agriculture Systems · KL University'}`,
    period: agriIntern?.period || 'Sep 2025',
    badgeKey: 'droplet',
    accent: 'cyan',
    prefix: 'Applied technology-driven strategies to ',
    highlight: 'optimise water utilisation',
    suffix: ' in distributed agricultural environments.',
    tags: agriIntern?.skills || ['Domain Analysis', 'System Strategy'],
  },
  {
    title: 'IoT Innovation',
    handle: '@ Smoke Detection & Fire Alarm',
    period: 'Embedded Safety',
    badgeKey: 'cpu',
    accent: 'violet',
    prefix: 'Designed and built a ',
    highlight: 'real-time embedded safety',
    suffix: ' Smoke Detection & Fire Alarm System.',
    tags: ['IoT', 'Embedded Systems', 'Safety'],
  },
  {
    title: 'Smart Irrigation',
    handle: '@ Sustainable Innovation',
    period: 'Automation',
    badgeKey: 'leaf',
    accent: 'cobalt',
    prefix: 'Engineered an automated irrigation system for ',
    highlight: 'reducing resource waste',
    suffix: ' through sustainable sensor-driven control using DTI concepts.',
    tags: ['Sustainability', 'IoT', 'Automation'],
  },
];
