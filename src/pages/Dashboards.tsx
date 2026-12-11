import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import DatasetChart from '../charts/DatasetChart';
import { downloadCsv } from '../utils/csv';
import type { Dataset, Series } from '../utils/types';
import { syntheticDatasets, verifiedDatasets, SYNTHETIC_LABEL } from '../data/datasets.js';

const all = [...(verifiedDatasets as Dataset[]), ...(syntheticDatasets as unknown as (Dataset & { seriesAll?: Series[] })[])];

function Dashboard({ d }: { d: Dataset & { seriesAll?: Series[] } }) {
  const [opt, setOpt] = useState(0);
  const isSynthetic = d.dataStatus.startsWith('Synthetic');

  const { rows, series } = useMemo(() => {
    const f = d.filter;
    if (f.mode === 'rows') {
      const value = f.options[opt];
      return { rows: d.rows.filter((r) => r[f.field] === value), series: d.seriesAll ?? d.series };
    }
    const keys = f.options[opt].series;
    const labelOf = (k: string) => d.columns.find((c) => c.key === k)?.label ?? k;
    return { rows: d.rows, series: keys.map((k) => ({ key: k, label: labelOf(k) })) };
  }, [d, opt]);

  return (
    <div>
      {isSynthetic && (
        <p className="border-l-4 border-gold bg-gold/10 p-4 text-sm font-bold text-navy-900">{SYNTHETIC_LABEL}</p>
      )}
      <h2 className="mt-5 text-2xl font-medium">{d.title}</h2>
      <p className="mt-2 max-w-prose text-sm leading-relaxed">{d.description}</p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <label htmlFor={`f-${d.id}`} className="text-sm font-semibold text-navy-900">
          {d.filter.label}
        </label>
        <select
          id={`f-${d.id}`}
          value={opt}
          onChange={(e) => setOpt(Number(e.target.value))}
          className="border border-rule bg-white px-3 py-2 text-sm"
        >
          {d.filter.options.map((o, i) => (
            <option key={i} value={i}>
              {typeof o === 'string' ? o : o.label}
            </option>
          ))}
        </select>
        <button
          onClick={() => downloadCsv(d)}
          className="ml-auto inline-flex items-center gap-2 bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800"
        >
          <Download size={16} aria-hidden="true" /> Download CSV
        </button>
      </div>

      <p className="mt-4 text-xs text-charcoal-soft">Unit: {d.unit}</p>
      <div className="mt-1 border border-rule bg-white p-3" role="img" aria-label={`${d.title} chart. The data table below gives the same values.`}>
        <DatasetChart type={d.chartType} data={rows} xKey={d.xKey} series={series} unit={d.unit} />
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <caption className="sr-only">{d.title} data</caption>
          <thead>
            <tr className="border-b border-navy-900">
              {d.columns.map((c) => (
                <th key={c.key} scope="col" className="py-2 pr-4 font-semibold">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-rule">
                {d.columns.map((c) => (
                  <td key={c.key} className="py-2 pr-4">
                    {r[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <dl className="mt-6 grid gap-4 border-t border-rule pt-5 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-navy-900">Source</dt>
          <dd className="mt-1">
            <a href={d.source.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">
              {d.source.name}
            </a>
            <span className="block text-charcoal-soft">{d.source.note}</span>
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-navy-900">Data status</dt>
          <dd className="mt-1">{d.dataStatus}</dd>
        </div>
        <div>
          <dt className="font-semibold text-navy-900">Unit</dt>
          <dd className="mt-1">{d.unit}</dd>
        </div>
        <div>
          <dt className="font-semibold text-navy-900">Last updated</dt>
          <dd className="mt-1">{d.lastUpdated}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-semibold text-navy-900">Methodology note</dt>
          <dd className="mt-1 max-w-prose">{d.methodology}</dd>
        </div>
      </dl>
    </div>
  );
}

export default function Dashboards() {
  const [active, setActive] = useState(all[0].id);
  const d = all.find((x) => x.id === active) ?? all[0];

  return (
    <>
      <PageHeader
        title="Data Analytics and Dashboards"
        intro="Five dashboard layouts with filters, tables, downloads and source notes. They currently use demonstration data only."
      />
      <section className="mx-auto max-w-6xl px-5 py-10">
        <p className="mb-6 text-sm text-charcoal-soft">
          Verified datasets loaded: {verifiedDatasets.length}. Synthetic datasets: {syntheticDatasets.length}. The two
          kinds are stored in separate lists and are never mixed.
        </p>
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Choose a dashboard">
          {all.map((x) => (
            <button
              key={x.id}
              aria-pressed={x.id === active}
              onClick={() => setActive(x.id)}
              className={`border px-3 py-2 text-sm ${
                x.id === active ? 'border-navy-900 bg-navy-900 text-white' : 'border-rule bg-white hover:border-navy-900'
              }`}
            >
              {x.title}
            </button>
          ))}
        </div>
        <div>
          <Dashboard key={d.id} d={d} />
        </div>
      </section>
    </>
  );
}
