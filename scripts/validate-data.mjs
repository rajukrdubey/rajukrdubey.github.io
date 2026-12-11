// Checks content files for missing fields and broken data-integrity rules.
// Runs automatically before `npm run build`. Errors stop the build; warnings do not.
import { publications } from '../src/data/publications.js';
import { categories } from '../src/data/categories.js';
import { projects, politicalProjects } from '../src/data/projects.js';
import { briefs } from '../src/data/briefs.js';
import { syntheticDatasets, verifiedDatasets } from '../src/data/datasets.js';
import { profile } from '../src/data/profile.js';

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const isUrl = (u) => typeof u === 'string' && u.startsWith('https://');
const STATUSES = ['Sample', 'In Progress', 'Completed', 'Published'];

function unique(list, label) {
  const seen = new Set();
  for (const x of list) {
    if (seen.has(x.id)) err(`${label}: duplicate id "${x.id}"`);
    seen.add(x.id);
  }
}
function need(obj, fields, label) {
  for (const f of fields) {
    const v = obj[f];
    if (v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0)) err(`${label}: missing "${f}"`);
  }
}

unique(publications, 'publications');
for (const p of publications) {
  const l = `publication "${p.id}"`;
  need(p, ['title', 'date', 'category', 'status', 'summary', 'researchQuestion', 'methodology', 'evidence', 'findings', 'implications', 'recommendations', 'references'], l);
  if (!categories.includes(p.category)) err(`${l}: unknown category "${p.category}"`);
  if (!STATUSES.includes(p.status)) err(`${l}: invalid status "${p.status}"`);
  for (const e of p.evidence ?? []) {
    if (!isUrl(e.url)) err(`${l}: evidence "${e.indicator}" needs an https source URL`);
    if (!e.status) err(`${l}: evidence "${e.indicator}" needs a status`);
  }
  for (const r of p.references ?? []) if (!isUrl(r.url)) err(`${l}: reference "${r.text}" needs an https URL`);
}

unique(projects, 'projects');
unique(politicalProjects, 'political projects');
for (const p of [...projects, ...politicalProjects]) {
  need(p, ['title', 'status', 'summary', 'sections'], `project "${p.id}"`);
  if (!STATUSES.includes(p.status)) err(`project "${p.id}": invalid status "${p.status}"`);
  for (const i of p.indicators ?? []) if (!isUrl(i.url)) err(`project "${p.id}": indicator "${i.name}" needs an https URL`);
}
for (const p of politicalProjects) if (!p.simulation) err(`political project "${p.id}" must have simulation: true (or be a real, documented assignment)`);

unique(briefs, 'briefs');
for (const b of briefs) {
  need(b, ['title', 'date', 'status', 'problem', 'evidence', 'alternatives', 'recommendation', 'roadmap', 'resources', 'indicators'], `brief "${b.id}"`);
  for (const e of b.evidence ?? []) if (!isUrl(e.url)) err(`brief "${b.id}": evidence "${e.indicator}" needs an https URL`);
}

unique([...verifiedDatasets, ...syntheticDatasets], 'datasets');
for (const d of [...verifiedDatasets, ...syntheticDatasets]) {
  const l = `dataset "${d.id}"`;
  need(d, ['title', 'dataStatus', 'source', 'lastUpdated', 'methodology', 'unit', 'columns', 'rows'], l);
  if (!isUrl(d.source?.url)) err(`${l}: source.url must be an https link to the original source`);
  for (const c of d.columns ?? []) if (d.rows?.[0] && !(c.key in d.rows[0])) err(`${l}: column "${c.key}" not found in rows`);
}
for (const d of syntheticDatasets) if (!String(d.dataStatus).startsWith('Synthetic')) err(`dataset "${d.id}": synthetic data must have dataStatus starting "Synthetic"`);
for (const d of verifiedDatasets) if (d.dataStatus !== 'Verified') err(`dataset "${d.id}": verified datasets must have dataStatus "Verified"`);

const c = profile.contact;
if (/your-|example\.com/.test(c.linkedin)) warnings.push('profile.js: LinkedIn is still a placeholder and remains hidden on the live site.');
if (/your-|example\.com/.test(c.github)) warnings.push('profile.js: GitHub URL is still a placeholder.');

warnings.forEach((w) => console.warn(`warning: ${w}`));
if (errors.length) {
  console.error(`\nContent check failed with ${errors.length} problem(s):`);
  errors.forEach((e) => console.error(` - ${e}`));
  process.exit(1);
}
console.log('content check passed');
