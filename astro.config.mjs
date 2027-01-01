import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://baumstudios.com',
  output: 'static',
  build: {
    format: 'file'
  },
  // Croatian is currently not published. The translation (src/i18n/hr.json), the
  // page (src/pages/_hr, ignored by Astro because of the underscore) and the
  // language switcher components are kept in the repo for later use.
  // Old Croatian links go to the English homepage.
  redirects: {
    '/hr': '/'
  },
  integrations: [
    sitemap({
      // Custom options
      changefreq: 'monthly',
      priority: 0.7,
      lastmod: new Date(),
      // You can customize per page if needed
      serialize(item) {
        // Homepage gets higher priority
        if (item.url === 'https://baumstudios.com/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        }
        return item;
      }
    })
  ]
});
