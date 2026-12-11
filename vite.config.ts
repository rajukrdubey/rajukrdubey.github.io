import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const PLACEHOLDER = 'https://your-username.github.io/your-repo-name';

// Social crawlers (LinkedIn, WhatsApp) do not run JavaScript, so the real address must be
// written into index.html at build time. Set SITE_URL in the deploy workflow.
const siteUrl = (): Plugin => ({
  name: 'site-url',
  transformIndexHtml: (html) => html.split(PLACEHOLDER).join((process.env.SITE_URL || PLACEHOLDER).replace(/\/$/, '')),
});

// VITE_BASE is set by the GitHub Actions workflow (e.g. /your-repo-name/).
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react(), siteUrl()],
});
