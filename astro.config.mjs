// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://andreipopa.me',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Astro 7 changed the default to 'jsx', which strips whitespace between
  // inline elements and runs words together. Keep the Astro 5 behaviour.
  compressHTML: true,
  vite: {
    build: {
      // Vite 8 minifies CSS with Lightning CSS for 'baseline-widely-available',
      // which rewrites media queries to range syntax (Safari 16.4+). Keep the
      // browser floor the site shipped with on Vite 6 (Astro already adds
      // es2020). chrome88 rather than 87: Chrome 88 is the first with native
      // :is(), so Lightning CSS does not emit :-webkit-any() fallbacks, whose
      // specificity differs from :is() and would change the cascade.
      target: ['edge88', 'firefox78', 'chrome88', 'safari14'],
    },
  },
});
