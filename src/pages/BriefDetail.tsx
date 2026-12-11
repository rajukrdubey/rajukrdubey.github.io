import { Link, useParams } from 'react-router-dom';
import { Download } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import NotFound from './NotFound';
import { briefs } from '../data/briefs.js';
import type { Brief } from './Briefs';

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="border-t border-rule pt-6 text-2xl font-medium">{children}</h2>
);

export default function BriefDetail() {
  const { id } = useParams();
  const b = (briefs as Brief[]).find((x) => x.id === id);
  if (!b) return <NotFound />;

  return (
    <article className="mx-auto max-w-3xl px-5 py-10">
      <Link to="/briefs" className="no-print text-sm font-medium text-navy-900 underline underline-offset-4">
        Back to policy briefs
      </Link>
      <div className="mt-6 flex items-center gap-3">
        <StatusBadge status={b.status as 'Sample'} />
        <time dateTime={b.date} className="text-sm text-charcoal-soft">
          {b.date}
        </time>
      </div>
      <h1 className="mt-3 text-3xl font-medium leading-tight sm:text-4xl">{b.title}</h1>
      <p className="mt-5 border-l-4 border-gold bg-gold/10 p-4 text-sm font-medium text-navy-900">
        SAMPLE / IN PROGRESS: evidence rows are not yet populated with verified observations. The policy options are provisional analytical propositions, not evidence-backed recommendations. Resource needs are illustrative.
      </p>
      <button
        onClick={() => window.print()}
        className="no-print mt-5 inline-flex items-center gap-2 bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800"
      >
        <Download size={16} aria-hidden="true" /> Save as PDF
      </button>

      <div className="mt-8 space-y-6 leading-relaxed">
        <H>Problem framing for analysis</H>
        <p>{b.problem}</p>
        <p className="text-sm text-charcoal-soft">This framing is a starting proposition for research, not a verified finding. The evidence table must be completed before drawing conclusions.</p>

        <H>Evidence</H>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-navy-900">
                <th className="py-2 pr-4 font-semibold">Indicator</th>
                <th className="py-2 pr-4 font-semibold">Source</th>
                <th className="py-2 font-semibold">Data status</th>
              </tr>
            </thead>
            <tbody>
              {b.evidence.map((e) => (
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

        <H>Policy alternatives</H>
        <ul className="space-y-3">
          {b.alternatives.map((a) => (
            <li key={a.name}>
              <span className="font-semibold text-navy-900">{a.name}.</span> {a.description}
            </li>
          ))}
        </ul>

        <H>Recommendation</H>
        <p>{b.recommendation}</p>

        <H>Implementation roadmap</H>
        <ol className="space-y-3">
          {b.roadmap.map((r) => (
            <li key={r.phase}>
              <p className="font-semibold text-navy-900">{r.phase}</p>
              <ul className="list-disc pl-5">
                {r.actions.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <H>Estimated resource requirements (illustrative)</H>
        <ul className="list-disc pl-5">
          {b.resources.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="text-sm text-charcoal-soft">Illustrative only. No cost estimates have been calculated.</p>

        <H>Performance indicators</H>
        <ul className="list-disc pl-5">
          {b.indicators.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
