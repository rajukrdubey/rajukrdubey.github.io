import { Link, useParams } from 'react-router-dom';
import { Download } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import NotFound from './NotFound';
import { publications } from '../data/publications.js';

type Evidence = { indicator: string; source: string; url: string; status: string };
type Ref = { text: string; url: string };
type Article = {
  id: string; title: string; date: string; category: string; status: string; summary: string;
  researchQuestion: string; methodology: string; evidence: Evidence[]; findings: string[];
  implications: string; recommendations: string[]; references: Ref[]; pdfUrl?: string;
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-rule pt-6">
      <h2 className="text-2xl font-medium">{title}</h2>
      <div className="mt-3 max-w-prose space-y-3 leading-relaxed">{children}</div>
    </section>
  );
}

export default function ArticlePage() {
  const { id } = useParams();
  const a = (publications as Article[]).find((p) => p.id === id);
  if (!a) return <NotFound />;

  return (
    <article className="mx-auto max-w-4xl px-5 py-10">
      <Link to="/research" className="no-print text-sm font-medium text-navy-900 underline underline-offset-4">
        Back to research
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-charcoal-soft">{a.category}</span>
          <StatusBadge status={a.status as 'Sample'} />
          <time dateTime={a.date} className="text-sm text-charcoal-soft">
            {a.date}
          </time>
        </div>
        <h1 className="mt-3 text-3xl font-medium leading-tight sm:text-4xl">{a.title}</h1>

        {a.status === 'Sample' && (
          <p className="mt-5 border-l-4 border-gold bg-gold/10 p-4 text-sm font-medium text-navy-900">
            SAMPLE / IN PROGRESS: evidence rows have not been populated with verified observations. Any propositions are hypotheses or questions to test, not empirical findings.
          </p>
        )}

        <div className="no-print mt-5">
          {a.pdfUrl ? (
            <a
              href={`${import.meta.env.BASE_URL}${a.pdfUrl.replace(/^\//, '')}`}
              download
              className="inline-flex items-center gap-2 bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800"
            >
              <Download size={16} aria-hidden="true" /> Download PDF
            </a>
          ) : (
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800"
            >
              <Download size={16} aria-hidden="true" /> Save as PDF
            </button>
          )}
        </div>
      </header>

      <div className="mt-8 space-y-8">
        <Section title="Executive summary">
          <p>{a.summary}</p>
        </Section>
        <Section title="Research question">
          <p>{a.researchQuestion}</p>
        </Section>
        <Section title="Methodology">
          <p>{a.methodology}</p>
        </Section>

        <section className="border-t border-rule pt-6">
          <h2 className="text-2xl font-medium">Evidence and sources</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-navy-900">
                  <th className="py-2 pr-4 font-semibold">Indicator</th>
                  <th className="py-2 pr-4 font-semibold">Source</th>
                  <th className="py-2 font-semibold">Data status</th>
                </tr>
              </thead>
              <tbody>
                {a.evidence.map((e) => (
                  <tr key={e.indicator} className="border-b border-rule align-top">
                    <td className="py-3 pr-4">{e.indicator}</td>
                    <td className="py-3 pr-4">
                      <a href={e.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                        {e.source}
                      </a>
                    </td>
                    <td className="py-3">{e.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <Section title="Findings">
          <ul className="list-disc space-y-2 pl-5">
            {a.findings.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Section>
        <Section title="Policy implications">
          <p>{a.implications}</p>
        </Section>
        <Section title="Recommendations">
          <ul className="list-disc space-y-2 pl-5">
            {a.recommendations.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Section>
        <Section title="References">
          <ul className="space-y-2 text-sm">
            {a.references.map((r) => (
              <li key={r.text}>
                <a href={r.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                  {r.text}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </article>
  );
}
