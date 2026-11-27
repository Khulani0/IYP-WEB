export const SITE = {
  name: 'Independent Youth Press',
  short: 'IYP',
  tagline: 'Student-powered. Editor-verified.',
  description:
    'Independent Youth Press is a student-powered, editor-verified news platform where South African learners publish journalism that is accurate, fair and safe.',
  url: 'https://www.independentyouthpress.org.za',
  email: 'khulani@independentyouthpress.org.za',
  legalName: 'Independent Youth Press NPC',
  regNo: '2026/153484/08',
  locale: 'en_ZA',
};

export const SECTIONS = [
  { slug: 'society', name: 'Society', blurb: 'Communities, civic life and the issues young South Africans live with.', hue: 'ember' },
  { slug: 'education', name: 'Education & Careers', blurb: 'School, skills, study and the road to work.', hue: 'gold' },
  { slug: 'tech-media', name: 'Tech & Media', blurb: 'Technology, misinformation and how news reaches us.', hue: 'ink' },
  { slug: 'culture', name: 'Culture & Life', blurb: 'Music, art, food, identity and everyday life.', hue: 'ember' },
  { slug: 'voices', name: 'Voices', blurb: 'Opinion and first-person writing from our students.', hue: 'gold' },
  { slug: 'science', name: 'Science & Environment', blurb: 'Science, climate and the world around us.', hue: 'ink' },
  { slug: 'sport', name: 'Sport', blurb: 'Teams, athletes and the stories behind the scores.', hue: 'ember' },
  { slug: 'inside-iyp', name: 'Inside IYP', blurb: 'How we work, what we believe and how to take part.', hue: 'gold' },
] as const;

export type SectionSlug = (typeof SECTIONS)[number]['slug'];
export const sectionBySlug = (s: string) => SECTIONS.find((x) => x.slug === s)!;

export const NAV = [
  { href: '/section/society/', label: 'Society' },
  { href: '/section/education/', label: 'Education & Careers' },
  { href: '/section/tech-media/', label: 'Tech & Media' },
  { href: '/section/culture/', label: 'Culture & Life' },
  { href: '/section/voices/', label: 'Voices' },
  { href: '/about/', label: 'About' },
];
