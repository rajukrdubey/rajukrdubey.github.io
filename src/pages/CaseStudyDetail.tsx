import { Link, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import NotFound from './NotFound';
import { SimulationNotice } from './PoliticalConsulting';
import { CaseStudy } from './CaseStudyList';
import { politicalProjects, projects } from '../data/projects.js';

export default function CaseStudyDetail({ kind }: { kind: 'projects' | 'political' }) {
  const { id } = useParams();
  const list = (kind === 'projects' ? projects : politicalProjects) as CaseStudy[];
  const back = kind === 'projects' ? '/projects' : '/political-consulting';
  const p = list.find((x) => x.id === id);
  if (!p) return <NotFound />;

  return (
    <article className="mx-auto max-w-4xl px-5 py-10">
      <Link to={back} className="text-sm font-medium text-navy-900 underline underline-offset-4">
        Back to {kind === 'projects' ? 'projects' : 'political consulting'}
      </Link>
      <div className="mt-6 flex items-center gap-3">
        <StatusBadge status={p.status as 'Sample'} />
      </div>
      <h1 className="mt-3 text-3xl font-medium leading-tight sm:text-4xl">{p.title}</h1>
      <p className="mt-4 max-w-prose text-lg leading-relaxed">{p.summary}</p>

      <div className="mt-6 space-y-4">
        {p.simulation && <SimulationNotice />}
        <p className="border-l-4 border-gold bg-gold/10 p-4 text-sm font-medium text-navy-900">
          SAMPLE: this is an outline that shows structure. It contains no research results.
        </p>
      </div>

      <div className="mt-8 space-y-8">
        {p.sections.map((s) => (
          <section key={s.heading} className="border-t border-rule pt-6">
            <h2 className="text-2xl font-medium">{s.heading}</h2>
            <ul className="mt-3 max-w-prose list-disc space-y-2 pl-5 leading-relaxed">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </section>
        ))}

        {p.indicators.length > 0 && (
          <section className="border-t border-rule pt-6">
            <h2 className="text-2xl font-medium">Indicators and sources</h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-navy-900">
                    <th className="py-2 pr-4 font-semibold">Indicator</th>
                    <th className="py-2 pr-4 font-semibold">Source</th>
                    <th className="py-2 font-semibold">Data status</th>
                  </tr>
                </thead>
                <tbody>
                  {p.indicators.map((i) => (
                    <tr key={i.name} className="border-b border-rule align-top">
                      <td className="py-3 pr-4">{i.name}</td>
                      <td className="py-3 pr-4">
                        <a href={i.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                          {i.source}
                        </a>
                      </td>
                      <td className="py-3">To be sourced from original release</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
