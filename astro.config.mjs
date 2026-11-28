import { defineConfig } from 'astro/config';

// "file" geeft /privacy.html enz.; Vercel serveert die als /privacy (cleanUrls).
export default defineConfig({
  site: 'https://romety.eu',
  trailingSlash: 'never',
  build: { format: 'file' },
});
