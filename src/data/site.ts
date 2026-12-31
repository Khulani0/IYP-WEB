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

// The five sections, in the order they show in the header, the phone strip, the Contents menu and the footer.
// They follow the topics of the IYP writing competition. All five always show, even with no stories yet.
//   blurb          one line about the section
//   covers         the competition categories the section holds (the course lists all 20), shown as "Stories here cover ..."
//   fromCompetition  false for Inside IYP, whose stories are IYP's own news
// Add or rename a section here AND in .pages.yml (the Section menu) AND in the sections list in src/content.config.ts.
export const SECTIONS = [
  { slug: 'environment', name: 'Environment', blurb: 'Waste, water, energy, climate and weather, and what they mean for young people.', fromCompetition: true,
    covers: ['environment and waste', 'water', 'energy and electricity', 'climate and weather'] },
  { slug: 'education', name: 'Education & Careers', blurb: 'School, skills, study and the road to work.', fromCompetition: true,
    covers: ['the cost of education', 'school nutrition', 'libraries and reading', 'language and learning', 'careers and skills'] },
  { slug: 'tech-media', name: 'Tech & Media', blurb: 'Technology, misinformation and how news reaches us.', fromCompetition: true,
    covers: ['the digital divide', 'media literacy and misinformation', 'science and African innovation'] },
  { slug: 'society', name: 'Society', blurb: 'Communities, civic life and the issues young South Africans live with.', fromCompetition: true,
    covers: ['public health information', 'heritage and history', 'sport and recreation', 'youth participation', 'disability inclusion', 'food prices', 'public transport', 'public budgets for young people'] },
  { slug: 'inside-iyp', name: 'Inside IYP', blurb: 'How we work, what we believe and how to take part.', fromCompetition: false,
    covers: ['IYP’s own news', 'plans', 'how it works'] },
] as const;

export type SectionSlug = (typeof SECTIONS)[number]['slug'];
export const sectionBySlug = (s: string) => SECTIONS.find((x) => x.slug === s)!;

/** "a, b and c" with a comma before the last "and" when there are three or more, so a category such as "libraries and reading" stays whole. */
export const listWords = (items: readonly string[]) =>
  items.length < 3 ? items.join(' and ') : `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;

// Pages that always sit in the main nav after the sections.
export const NAV_PAGES = [{ href: '/games/', label: 'Games' }, { href: '/course/', label: 'Course' }, { href: '/about/', label: 'About' }];

// Official IYP social channels, restored from the old WordPress site. Add no others without the owner's say-so.
export const SOCIALS = [
  { name: 'WhatsApp channel', short: 'WhatsApp', href: 'https://whatsapp.com/channel/0029VbBrxxkF6smxX5Xng51T' },
  { name: 'Facebook', short: 'Facebook', href: 'https://www.facebook.com/independentyouthpress' },
  { name: 'Instagram', short: 'Instagram', href: 'https://www.instagram.com/independentyouthpress' },
] as const;
