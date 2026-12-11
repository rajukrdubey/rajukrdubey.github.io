import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';

export type CaseStudy = {
  id: string; title: string; status: string; simulation: boolean; summary: string;
  sections: { heading: string; items: string[] }[];
  indicators: { name: string; source: string; url: string }[];
};

type Props = { title: string; intro: string; basePath: string; items: CaseStudy[]; notice?: React.ReactNode };

export default function CaseStudyList({ title, intro, basePath, items, notice }: Props) {
  return (
    <>
      <PageHeader title={title} intro={intro} />
      <section className="mx-auto max-w-6xl px-5 py-10">
        {notice}
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {items.map((p) => (
            <li key={p.id} className="flex flex-col border border-rule bg-white p-6">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={p.status as 'Sample'} />
                {p.simulation && (
                  <span className="text-xs font-semibold text-navy-700">Academic simulation</span>
                )}
              </div>
              <h2 className="mt-3 text-2xl font-medium leading-snug">
                <Link to={`${basePath}/${p.id}`} className="hover:underline">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed">{p.summary}</p>
              <Link
                to={`${basePath}/${p.id}`}
                className="mt-5 self-start border-b-2 border-gold pb-0.5 text-sm font-medium text-navy-900"
              >
                View case study
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
