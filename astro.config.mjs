import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://lola-sazon.netlify.app',
  output: 'static',
  build: {
    assets: '_assets',
  },
});
