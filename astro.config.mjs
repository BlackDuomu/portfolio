import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: process.env.PORTFOLIO_SITE || undefined,
  base: process.env.PORTFOLIO_BASE || '/',
  trailingSlash: 'always',
});
