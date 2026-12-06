import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Per-URL <lastmod> for the sitemap. All pages launched on the same date;
 * when a page's content changes materially, add its path here with the new
 * date so Google can tell which page was updated.
 */
const CONTENT_LAST_MODIFIED = {
  default: '2026-12-06',
};

export default defineConfig({
  site: 'https://whichtype.app',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      // The parameterized result viewer (/result/) is noindex and must stay
      // out of the sitemap. Individual /result/{type}/ pages are included.
      filter: (page) =>
        page !== 'https://whichtype.app/result/' &&
        !page.includes('/404'),
      serialize(item) {
        const { pathname } = new URL(item.url);
        return {
          ...item,
          lastmod:
            CONTENT_LAST_MODIFIED[pathname] ?? CONTENT_LAST_MODIFIED.default,
        };
      },
    }),
  ],
});
