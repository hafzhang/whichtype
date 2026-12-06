export const SITE = {
  url: 'https://whichtype.app',
  name: 'Whichtype',
  brand: 'whichtype.app',
  title: 'Dere Test: Which Dere Type Are You? | Whichtype',
  description:
    'Take the free 16-question dere test. Find your primary dere type, your wing type, and how all ten types split your answers. No sign-up.',
  locale: 'en_US',
  defaultOgImage: '/og/home.png',
  /** Real launch date used by Article JSON-LD datePublished / dateModified. */
  publishedDate: '2026-12-06',
};

/**
 * Real-person author for Article JSON-LD and the /about page.
 * Replace name / bio / email with the actual site owner before going live —
 * the brand suffix (.app) in the author URL follows SITE.url automatically.
 */
export const AUTHOR = {
  name: 'Mika Tanaka',
  role: 'founder and writer',
  url: '/about/',
  bio: 'an independent writer building Whichtype as a clear, transparent way to talk about dere types without the wiki maze.',
};

/** Inbox for factual corrections and character-example fixes. */
export const CONTACT_EMAIL = 'corrections@whichtype.app';

export const NAV_LINKS = [
  { href: '/', label: 'Dere Test' },
  { href: '/dere-types/', label: 'Dere Types' },
  { href: '/compare/tsundere-vs-yandere/', label: 'Compare' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/about/', label: 'About' },
];

/**
 * Umami is optional at build time. Set PUBLIC_UMAMI_SITE_ID (and optionally
 * PUBLIC_UMAMI_SCRIPT_URL) to enable page views plus quiz/share events.
 * Without a site id, no third-party script is loaded at all.
 */
export const ANALYTICS = {
  umamiScriptUrl: import.meta.env.PUBLIC_UMAMI_SCRIPT_URL || '',
  umamiSiteId: import.meta.env.PUBLIC_UMAMI_SITE_ID || '',
};
