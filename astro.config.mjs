import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Confirm the final domain before launch. It drives canonical URLs, sitemap and social cards.
export default defineConfig({
  site: 'https://www.independentyouthpress.org.za',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
