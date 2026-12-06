import { SITE, AUTHOR } from '../consts.ts';

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function absoluteUrl(pathname: string): string {
  if (/^https?:\/\//.test(pathname)) return pathname;
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${SITE.url}${clean}`;
}

/**
 * Trim a meta description at a sentence boundary instead of chopping mid-word.
 * Never appends an ellipsis: if a sentence does not fit, drop it and keep the
 * previous complete sentence, even if the result is shorter than maxLength.
 */
export function metaDescription(text: string, maxLength = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;

  const sentences = clean.match(/[^.!?]+[.!?]+(?:["')\]]+)?/g);
  if (!sentences) return clean;

  let kept = '';
  for (const sentence of sentences) {
    const next = kept ? `${kept} ${sentence.trim()}` : sentence.trim();
    if (next.length > maxLength) break;
    kept = next;
  }

  // If even the first sentence is too long, keep it whole rather than cutting.
  return kept || sentences[0].trim();
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function webSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    alternateName: SITE.brand,
    url: SITE.url,
  };
}

export function webApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Whichtype Dere Test',
    url: SITE.url,
    applicationCategory: 'GameApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    description: SITE.description,
  };
}

export function quizJsonLd(questionCount: number) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: 'Which Dere Type Are You?',
    url: SITE.url,
    about: 'Dere personality types in anime and manga',
    educationalLevel: 'Beginner',
    numberOfQuestions: questionCount,
    isAccessibleForFree: true,
  };
}

export function articleJsonLd(options: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  image?: string;
}) {
  const published = options.datePublished ?? SITE.publishedDate;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: options.headline,
    description: options.description,
    mainEntityOfPage: absoluteUrl(options.path),
    url: absoluteUrl(options.path),
    image: absoluteUrl(options.image ?? SITE.defaultOgImage),
    datePublished: published,
    dateModified: options.dateModified ?? published,
    author: {
      '@type': 'Person',
      name: AUTHOR.name,
      url: absoluteUrl(AUTHOR.url),
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
    },
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/** Prevent `</script>` injection inside JSON-LD blocks. */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
