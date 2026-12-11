// GitHub Pages is a static host. Without this step, opening or refreshing a deep link such as
// /research/youth-employment would return a 404 status. We copy index.html into a folder for every
// route so each page is served with a normal 200 response, and keep 404.html for unknown addresses.
import { copyFileSync, mkdirSync } from 'node:fs';
import { getPaths } from './routes.mjs';

copyFileSync('dist/index.html', 'dist/404.html');
let n = 0;
for (const p of getPaths()) {
  if (!p) continue;
  mkdirSync(`dist${p}`, { recursive: true });
  copyFileSync('dist/index.html', `dist${p}/index.html`);
  n++;
}
console.log(`postbuild: 404.html and ${n} route folders created`);
