import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { briefs } from '../data/briefs.js';

export type Brief = {
  id: string; title: string; date: string; status: string; problem: string;
  evidence: { indicator: string; source: string; url: string; status: string }[];
  alternatives: { name: string; description: string }[];
  recommendation: string;
  roadmap: { phase: string; actions: string[] }[];
  resources: string[]; indicators: string[];
};

export default function Briefs() {
  return (
    <>
      <PageHeader
        title="Policy Briefs"
        intro="Five provisional policy-brief samples. Evidence fields remain unpopulated; recommendations are options for assessment, not evidence-backed conclusions. Each can be saved as a PDF."
      />
      <section className="mx-auto max-w-6xl px-5 py-10">
        <ul className="divide-y divide-rule border-y border-rule bg-white">
          {(briefs as Brief[]).map((b) => (
            <li key={b.id}>
              <Link to={`/briefs/${b.id}`} className="block p-5 hover:bg-paper">
                <div className="flex items-center gap-3">
                  <StatusBadge status={b.status as 'Sample'} />
                  <time dateTime={b.date} className="text-xs text-charcoal-soft">
                    {b.date}
                  </time>
                </div>
                <h2 className="mt-2 text-xl font-medium">{b.title}</h2>
                <p className="mt-2 max-w-prose text-sm leading-relaxed">{b.problem}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
