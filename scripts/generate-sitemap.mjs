// Writes public/sitemap.xml and public/robots.txt. Runs automatically before `npm run build`.
// Set SITE_URL (the deploy workflow does this) to your live address.
import { writeFileSync } from 'node:fs';
import { getPaths } from './routes.mjs';

const site = (process.env.SITE_URL || 'https://your-username.github.io/your-repo-name').replace(/\/$/, '');
const today = new Date().toISOString().slice(0, 10);
const paths = getPaths();

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${site}${p || '/'}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync('public/sitemap.xml', xml);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
console.log(`sitemap: ${paths.length} URLs for ${site}`);
