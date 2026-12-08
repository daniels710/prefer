import { defineConfig } from 'astro/config';

export default defineConfig({
  // GitHub Pages serves this repository under /prefer; the deploy sets BASE_PATH.
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
