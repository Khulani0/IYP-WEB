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
  { slug: 'society', name: 'Society', blurb: 'Communities, civic life and the issues young South Africans live with.' },
  { slug: 'education', name: 'Education & Careers', blurb: 'School, skills, study and the road to work.' },
  { slug: 'tech-media', name: 'Tech & Media', blurb: 'Technology, misinformation and how news reaches us.' },
  { slug: 'culture', name: 'Culture & Life', blurb: 'Music, art, food, identity and everyday life.' },
  { slug: 'voices', name: 'Voices', blurb: 'Opinion and first-person writing from our students.' },
  { slug: 'science', name: 'Science & Environment', blurb: 'Science, climate and the world around us.' },
  { slug: 'sport', name: 'Sport', blurb: 'Teams, athletes and the stories behind the scores.' },
  { slug: 'inside-iyp', name: 'Inside IYP', blurb: 'How we work, what we believe and how to take part.' },
] as const;

export type SectionSlug = (typeof SECTIONS)[number]['slug'];
export const sectionBySlug = (s: string) => SECTIONS.find((x) => x.slug === s)!;

// Pages that always sit in the main nav after the live sections.
export const NAV_PAGES = [{ href: '/course/', label: 'Course' }, { href: '/about/', label: 'About' }];

// A section appears in nav, menu, home rows and footer only once it has this many published stories.
// Its page at /section/<slug>/ keeps working either way.
export const MIN_SECTION_STORIES = 2;

// Official IYP social channels, restored from the old WordPress site. Add no others without the owner's say-so.
export const SOCIALS = [
  { name: 'WhatsApp channel', short: 'WhatsApp', href: 'https://whatsapp.com/channel/0029VbBrxxkF6smxX5Xng51T' },
  { name: 'Facebook', short: 'Facebook', href: 'https://www.facebook.com/independentyouthpress' },
  { name: 'Instagram', short: 'Instagram', href: 'https://www.instagram.com/independentyouthpress' },
] as const;
