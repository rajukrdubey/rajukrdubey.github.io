import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { publications } from '../data/publications.js';
import { categories } from '../data/categories.js';

type Pub = { id: string; title: string; date: string; category: string; status: string; summary: string };

export default function Research() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const pubs = publications as Pub[];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pubs.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!q || `${p.title} ${p.summary} ${p.category}`.toLowerCase().includes(q)),
    );
  }, [pubs, query, category]);

  const count = (c: string) => pubs.filter((p) => p.category === c).length;

  return (
    <>
      <PageHeader
        title="Research Samples and Working Papers"
        intro="A searchable library of independent research plans and practice samples. Entries are not represented as completed empirical findings or published papers."
      />
      <section className="mx-auto max-w-6xl px-5 py-10">
        <label htmlFor="search" className="sr-only">
          Search research
        </label>
        <div className="relative max-w-xl">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-soft" aria-hidden="true" />
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, topic or category"
            className="w-full border border-rule bg-white py-3 pl-10 pr-3 text-sm"
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {['All', ...categories].map((c: string) => {
            const active = c === category;
            return (
              <button
                key={c}
                onClick={() => setCategory(c)}
                aria-pressed={active}
                className={`border px-3 py-1.5 text-sm ${
                  active ? 'border-navy-900 bg-navy-900 text-white' : 'border-rule bg-white text-charcoal hover:border-navy-900'
                }`}
              >
                {c}
                {c !== 'All' && <span className="ml-1 text-xs opacity-70">({count(c)})</span>}
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-sm text-charcoal-soft" aria-live="polite">
          {results.length} {results.length === 1 ? 'entry' : 'entries'}
        </p>

        {results.length === 0 ? (
          <div className="mt-6 border border-rule bg-white p-6">
            <p className="font-medium text-navy-900">No research matches this search.</p>
            <p className="mt-1 text-sm">Clear the search or choose another category.</p>
            <button
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="mt-4 border-b-2 border-gold pb-0.5 text-sm font-medium text-navy-900"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-rule border-y border-rule bg-white">
            {results.map((p) => (
              <li key={p.id}>
                <Link to={`/research/${p.id}`} className="block p-5 hover:bg-paper">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm font-medium text-charcoal-soft">{p.category}</span>
                    <StatusBadge status={p.status as 'Sample'} />
                    <time dateTime={p.date} className="text-xs text-charcoal-soft">
                      {p.date}
                    </time>
                  </div>
                  <h2 className="mt-2 text-xl font-medium leading-snug">{p.title}</h2>
                  <p className="mt-2 max-w-prose text-sm leading-relaxed">{p.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
