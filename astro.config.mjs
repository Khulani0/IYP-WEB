import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Confirm the final domain before launch. It drives canonical URLs, sitemap and social cards.
export default defineConfig({
  site: 'https://www.independentyouthpress.org.za',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  // Show text exactly as written: no automatic curly quotes, and no turning -- into a dash.
  markdown: { smartypants: false },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
