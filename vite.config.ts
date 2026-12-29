import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  // WhatsApp needs an absolute preview-image address. Vercel supplies its domain; set SITE_URL for any other host.
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const siteUrl = (env.SITE_URL || (vercel ? `https://${vercel}` : '')).replace(/\/$/, '');
  return {
    // Only optimized files in static/ are published. public/ holds the original source artwork.
    publicDir: 'static',
    // Older Android phones and iPhones are common, so translate newer syntax for them.
    build: { target: ['es2020', 'chrome80', 'safari13.1'] },
    plugins: [
      react(),
      { name: 'site-url', transformIndexHtml: (html: string) => html.replaceAll('%SITE_URL%', siteUrl) },
    ],
  };
});
