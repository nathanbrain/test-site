import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import rss from '@astrojs/rss';

export default defineConfig({
  site: 'https://nathanbrain.github.io',
  base: '/test-site',
  integrations: [
    mdx(),
    sitemap(),
  ],
  output: 'static',
  build: {
    assets: '_assets',
  },
  image: {
    remotePatterns: [{ protocol: 'https' }],
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
