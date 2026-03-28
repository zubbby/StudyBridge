// ============================================================
// STUDY BRIDGE CONSULTING - Application Constants
// ============================================================

export const SITE_CONFIG = {
  name:          'Study Bridge Consulting',
  legalName:     'STUDYBRIDGE CONSULTING LTD.',
  tagline:       'Your Gateway to Japan',
  description:   "Nigeria's premier Japan-exclusive study abroad consultancy.",
  url:           'https://www.studybridgeconsulting.com',
  // TODO: Replace with production domain when live
  email: {
    primary:   'admin@consultstudybridge.com',
    secondary: 'consultstudybridge@gmail.com',
  },
  phone: {
    // Numbers provided by client - displayed in international format
    primary:   '+2348137639651',
    secondary: '+8190618616606',
    display:   '+234 813 763 9651',
  },
  whatsapp: {
    number:  '2348137639651',
    message: 'Hello Study Bridge! I am interested in studying in Japan. Can you guide me?',
  },
  address: {
    nigeria: 'No. 5 Nwafor Uruagu, Nnewi, Anambra State, Nigeria',
    japan:   '1-3-202 Sakae, Satte City, Saitama Prefecture, Japan',
  },
  registration: {
    authority: 'Corporate Affairs Commission (CAC), Nigeria',
    number:    'CAC No. 8836399',
  },
  social: {
    instagram: 'https://www.instagram.com/studybridgeconsulting.2026?igsh=MWYxdHc5NzdqOXhzeA==',
    facebook:  'https://www.facebook.com/share/1dL8idk9FZ/?mibextid=wwXIfr',
    tiktok:    'https://www.tiktok.com/@study.bridgeconsulting?_r=1&_t=ZS-93KsQpBYmy9',
    twitter:   null, // TODO: Add when available
  },
  ceo: {
    name:  'Agbodike Onyekachukwu Richard',
    title: 'Chief Executive Officer',
  },
} as const;

export const INTAKE_INFO = {
  nextIntake:     'October 2026',
  applicationDeadline: 'July 2026', // TODO: Confirm exact deadline with team
  preparationStart: 'Start Now - N5 and Interview Prep Open',
} as const;

export const REQUIRED_DOCUMENTS = [
  'International Passport (valid)',
  'WAEC Certificate or University Degree',
  'Sponsor Bank Statement (minimum 30 million Naira balance)',
  'N5 Japanese Language Certificate (150 hours - we can provide this)',
  'Proof of tuition fee payment',
] as const;

export const SERVICES_LIST = [
  'Application processing to Japanese language schools',
  'Interview preparation coaching',
  'N5 Japanese language preparation',
  '150-hour Japanese language certification issuance',
  'Certificate of Eligibility (COE) guidance',
  'Student visa application support',
  'Accommodation search assistance in Japan',
] as const;

export const WHATSAPP_URL = `https://wa.me/${SITE_CONFIG.whatsapp.number}?text=${encodeURIComponent(SITE_CONFIG.whatsapp.message)}`;

export const CALENDLY_URL = 'https://calendly.com/studybridge'; // TODO: Replace with real Calendly link

export const NAVIGATION_ITEMS = [
  { label: 'Home',                href: '/' },
  {
    label: 'About',
    href:  '/about',
    children: [
      { label: 'Our Story',     href: '/about#story' },
      { label: 'Why Japan?',    href: '/about#why-japan' },
      { label: 'Our Team',      href: '/about#team' },
      { label: 'Credentials',   href: '/about#credentials' },
    ],
  },
  {
    label: 'Services',
    href:  '/services',
    children: [
      { label: 'Application Support',   href: '/services#applications' },
      { label: 'Language Preparation',  href: '/services#language' },
      { label: 'Visa Assistance',       href: '/services#visa' },
      { label: 'COE Guidance',          href: '/services#coe' },
      { label: 'Accommodation Help',    href: '/services#accommodation' },
    ],
  },
  {
    label: 'Study in Japan',
    href:  '/study-in-japan',
    badge: 'Guide',
    children: [
      { label: 'Why Study in Japan',    href: '/study-in-japan#why' },
      { label: 'Language Schools',      href: '/study-in-japan#schools' },
      { label: 'Student Visa Guide',    href: '/study-in-japan#visa' },
      { label: 'Scholarships',          href: '/scholarships' },
      { label: 'City Guides',           href: '/study-in-japan#cities' },
      { label: 'Costs & Budget',        href: '/study-in-japan#costs' },
    ],
  },
  { label: 'Universities',       href: '/universities' },
  { label: 'Process',            href: '/process' },
  { label: 'Testimonials',       href: '/testimonials' },
  { label: 'Blog',               href: '/blog' },
  { label: 'Contact',            href: '/contact' },
] as const;