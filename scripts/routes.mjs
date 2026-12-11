// Single list of every page path, shared by the sitemap and the post-build step.
import { publications } from '../src/data/publications.js';
import { projects, politicalProjects } from '../src/data/projects.js';
import { briefs } from '../src/data/briefs.js';

export const getPaths = () => [
  '', '/about', '/research', '/projects', '/political-consulting', '/dashboards', '/briefs', '/skills', '/resume', '/contact',
  ...publications.map((p) => `/research/${p.id}`),
  ...projects.map((p) => `/projects/${p.id}`),
  ...politicalProjects.map((p) => `/political-consulting/${p.id}`),
  ...briefs.map((b) => `/briefs/${b.id}`),
];
