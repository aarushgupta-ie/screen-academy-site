import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The public address of the site. Set SITE_URL in Vercel (Settings → Environment Variables)
// when the custom domain is connected, e.g. https://www.screen-academy.org
const SITE = (process.env.SITE_URL || 'https://screen-academy-site.vercel.app').replace(/\/$/, '');

export default defineConfig({
  site: SITE,
  build: { format: 'directory' },
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !/\/(thank-you|404)\/?$/.test(page),
      changefreq: 'weekly',
      serialize(item) {
        const path = new URL(item.url).pathname;
        item.priority = path === '/' ? 1.0 : /^\/(member|event|news)\//.test(path) ? 0.6 : 0.8;
        return item;
      },
    }),
  ],
});
