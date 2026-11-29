import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bram.money',
  trailingSlash: 'ignore',
  build: {
    // Put the (tiny) stylesheet inside each page so a page is a single request.
    inlineStylesheets: 'always',
  },
  compressHTML: true,
});
