export type Series = { key: string; label: string };
export type Column = { key: string; label: string };
export type RowsFilter = { mode: 'rows'; label: string; field: string; options: string[] };
export type ViewFilter = { mode: 'view'; label: string; options: { label: string; series: string[] }[] };

export type Dataset = {
  id: string;
  title: string;
  description: string;
  dataStatus: string;
  source: { name: string; url: string; note: string };
  lastUpdated: string;
  methodology: string;
  unit: string;
  chartType: 'line' | 'bar';
  xKey: string;
  columns: Column[];
  series: Series[];
  filter: RowsFilter | ViewFilter;
  rows: Record<string, string | number>[];
};
