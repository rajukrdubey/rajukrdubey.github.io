import { briefs } from '../data/briefs.js';
import { projects, politicalProjects } from '../data/projects.js';
import { publications } from '../data/publications.js';

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://your-username.github.io/your-repo-name').replace(/\/$/, '');
const NAME = 'Raju Kumar Dubey';

type Meta = { title: string; description: string; noindex?: boolean };
type Item = { id: string; title: string; summary: string };

const pages: Record<string, Meta> = {
  '/': {
    title: `${NAME} | Public Policy Analyst & Governance Researcher, Delhi NCR`,
    description:
      'Independent practice samples in public policy research, governance analysis, political research and digital governance from Delhi NCR, India.',
  },
  '/about': { title: `About | ${NAME}`, description: 'Engineering and software background, independent governance study and a move into public policy research and political consulting in India.' },
  '/research': { title: `Research and Publications | ${NAME}`, description: 'Searchable library of sample policy research across governance, public finance, electoral research, technology policy and urban governance.' },
  '/projects': { title: `Policy Research Projects | ${NAME}`, description: 'Sample policy case studies: youth employment, welfare schemes, Bihar development, Delhi NCR urban governance and AI in public administration.' },
  '/political-consulting': { title: `Political Research and Electoral Analysis | ${NAME}`, description: 'Practice simulations of electoral analysis, constituency research and political communication using public information only; not campaign or client work.' },
  '/dashboards': { title: `Data Dashboards | ${NAME}`, description: 'Interactive sample dashboards on employment, budgets, district development, scheme performance and election trends, with source and data-status labels.' },
  '/briefs': { title: `Policy Briefs | ${NAME}`, description: 'Sample policy briefs on youth employability, urban governance, AI in government, healthcare in Bihar and digital transformation.' },
  '/skills': { title: `Skills and Expertise | ${NAME}`, description: 'Policy, political consulting, technology and research skills, with honest levels and the basis for each.' },
  '/resume': { title: `Resume | ${NAME}`, description: 'ATS-friendly resume: education, software development experience, independent research and policy knowledge.' },
  '/contact': { title: `Contact | ${NAME}`, description: 'Contact Raju Kumar Dubey for research collaboration, governance advisory conversations and opportunities in public policy.' },
};

const dynamic: [string, Item[], string][] = [
  ['/research/', publications as Item[], 'Research'],
  ['/projects/', projects as Item[], 'Project'],
  ['/political-consulting/', politicalProjects as Item[], 'Academic simulation'],
  ['/briefs/', briefs as unknown as Item[], 'Policy brief'],
];

export function getMeta(pathname: string): Meta {
  const clean = pathname.replace(/\/$/, '') || '/';
  if (pages[clean]) return pages[clean];
  for (const [prefix, items, label] of dynamic) {
    if (clean.startsWith(prefix)) {
      const item = items.find((i) => i.id === clean.slice(prefix.length));
      if (item) {
        const desc = item.summary ?? (item as unknown as { problem: string }).problem ?? '';
        return { title: `${item.title} | ${label} | ${NAME}`, description: String(desc).slice(0, 160) };
      }
    }
  }
  return { title: `Page not found | ${NAME}`, description: 'This page could not be found.', noindex: true };
}

function setMeta(selector: string, attr: string, value: string, create: () => HTMLElement) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export function applyMeta(pathname: string) {
  const m = getMeta(pathname);
  const url = SITE_URL + (pathname === '/' ? '/' : pathname.replace(/\/$/, ''));
  document.title = m.title;
  const meta = (name: string, content: string, prop = false) =>
    setMeta(`meta[${prop ? 'property' : 'name'}="${name}"]`, 'content', content, () => {
      const e = document.createElement('meta');
      e.setAttribute(prop ? 'property' : 'name', name);
      return e;
    });
  meta('description', m.description);
  meta('og:title', m.title, true);
  meta('og:description', m.description, true);
  meta('og:url', url, true);
  meta('twitter:title', m.title);
  meta('twitter:description', m.description);
  meta('robots', m.noindex ? 'noindex' : 'index, follow');
  setMeta('link[rel="canonical"]', 'href', url, () => {
    const l = document.createElement('link');
    l.setAttribute('rel', 'canonical');
    return l;
  });
}
