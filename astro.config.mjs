import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkDirective from 'remark-directive';
import remarkIyp from './src/lib/remark-iyp.mjs';

// Confirm the final domain before launch. It drives canonical URLs, sitemap and social cards.
export default defineConfig({
  site: 'https://www.independentyouthpress.org.za',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // The /layouts/ pattern library is for editors only: noindex and left out of the sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('/layouts/') })],
  // Show text exactly as written: no automatic curly quotes, and no turning -- into a dash.
  markdown: { smartypants: false, remarkPlugins: [remarkDirective, remarkIyp] },
  // Every photo is cut by src/components/Shot.astro, which asks only for the sizes it uses. No automatic extra widths.
  image: { responsiveStyles: false },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  // Keep every script a file of its own (cached for a year, named by its content) instead of pasting small ones into each page.
  // Pasted scripts make every page heavier and each needs its own entry in the Content-Security-Policy. Images and styles keep Vite's default.
  vite: { build: { assetsInlineLimit: (file) => (/\.js$/.test(file) ? false : undefined) } },
});
