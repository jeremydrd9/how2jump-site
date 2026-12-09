import { defineConfig } from 'astro/config';

// Site statique, prévu pour GitHub Pages (domaine dans public/CNAME).
export default defineConfig({
  site: 'https://how2jump.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
