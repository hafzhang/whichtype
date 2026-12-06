import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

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
    }),
  ],
});
