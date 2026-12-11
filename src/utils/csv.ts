import type { Dataset } from './types';

const esc = (v: unknown) => {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

// Every CSV row carries its data status and source so the label travels with the file.
export function datasetToCsv(d: Dataset): string {
  const head = [...d.columns.map((c) => c.key), 'data_status', 'source'];
  const lines = [head.join(',')];
  for (const r of d.rows) {
    lines.push([...d.columns.map((c) => esc(r[c.key])), esc(d.dataStatus), esc(d.source.name)].join(','));
  }
  return lines.join('\n');
}

export function downloadCsv(d: Dataset) {
  const blob = new Blob([datasetToCsv(d)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${d.id}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
