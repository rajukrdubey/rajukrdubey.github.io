// DATASETS. Two separate lists, never mixed:
//   verifiedDatasets  = real official statistics, each with an original source URL.
//   syntheticDatasets = invented demonstration values. Always labelled.
//
// To add a verified dataset: put it in verifiedDatasets, set dataStatus to 'Verified',
// and fill source.url with the original release. Do not move synthetic data across.

export const SYNTHETIC_LABEL = 'SAMPLE DATA – FOR DEMONSTRATION ONLY';
const SYN = 'Synthetic (demonstration only)';
const UPDATED = '2026-12-11';

export const verifiedDatasets = [];

const years = (n) => Array.from({ length: n }, (_, i) => `Year ${i + 1}`);

const employmentRows = [];
[
  ['Total', 40, 36, 10],
  ['Male', 60, 56, 8],
  ['Female', 20, 17, 12],
].forEach(([group, lfpr, wpr, un]) =>
  years(5).forEach((year, i) =>
    employmentRows.push({ year, group, lfpr: lfpr + i * 2, wpr: wpr + i * 2, unemployment: un - i }),
  ),
);

const sectors = ['Sector A', 'Sector B', 'Sector C', 'Sector D', 'Sector E', 'Sector F'];
const shares = { 'Year 1': [25, 20, 18, 15, 12, 10], 'Year 2': [24, 21, 18, 15, 12, 10], 'Year 3': [23, 21, 19, 15, 12, 10] };
const budgetRows = Object.entries(shares).flatMap(([year, v]) =>
  sectors.map((sector, i) => ({ year, sector, allocation: v[i] })),
);

const districts = ['District A', 'District B', 'District C', 'District D', 'District E', 'District F', 'District G', 'District H'];
const biharRows = districts.map((district, i) => ({
  district,
  literacy: 50 + i * 3,
  health_index: 40 + ((i * 7) % 9) * 4,
  employment: 35 + ((i * 5) % 8) * 3,
  roads: 30 + ((i * 3) % 7) * 5,
  electricity: 60 + ((i * 4) % 8) * 4,
  poverty: 45 - i * 2,
  education: 55 + ((i * 5) % 8) * 3,
  agriculture: 40 + ((i * 6) % 9) * 4,
}));

const schemes = ['Scheme A', 'Scheme B', 'Scheme C', 'Scheme D', 'Scheme E'];
const schemeRows = years(3).flatMap((year, y) =>
  schemes.map((scheme, i) => ({ year, scheme, coverage: 50 + i * 6 + y * 4, utilisation: 60 + ((i * 3) % 5) * 5 + y * 3 })),
);

const electionRows = years(6).map((_, i) => ({
  election: `Election ${i + 1}`,
  turnout: 50 + i * 2,
  party_x: [38, 36, 34, 33, 31, 30][i],
  party_y: [30, 31, 33, 34, 36, 38][i],
  party_z: [20, 21, 20, 19, 19, 18][i],
}));

export const syntheticDatasets = [
  {
    id: 'employment-indicators',
    title: "India's Employment Indicators",
    description: 'Synthetic demonstration only. These invented values are not PLFS observations and do not describe actual employment trends.',
    dataStatus: SYN,
    source: {
      name: 'Intended source: MoSPI, Periodic Labour Force Survey (values here are NOT from it)',
      url: 'https://mospi.gov.in',
      note: 'Replace with official PLFS values, stating survey year and age group.',
    },
    lastUpdated: UPDATED,
    methodology: 'Invented values that rise or fall by a fixed step each year. They show layout and filtering only and carry no information about the real labour market.',
    unit: 'Per cent (synthetic)',
    chartType: 'line',
    xKey: 'year',
    columns: [
      { key: 'year', label: 'Period' },
      { key: 'group', label: 'Group' },
      { key: 'lfpr', label: 'Participation rate' },
      { key: 'wpr', label: 'Worker population ratio' },
      { key: 'unemployment', label: 'Unemployment rate' },
    ],
    series: [],
    filter: { mode: 'rows', label: 'Group', field: 'group', options: ['Total', 'Male', 'Female'] },
    seriesAll: [
      { key: 'lfpr', label: 'Participation rate' },
      { key: 'wpr', label: 'Worker population ratio' },
      { key: 'unemployment', label: 'Unemployment rate' },
    ],
    rows: employmentRows,
  },
  {
    id: 'budget-allocation',
    title: 'Union Budget Sectoral Allocation',
    description: 'Synthetic demonstration only. Anonymous sectors and invented shares are not Union Budget allocations.',
    dataStatus: SYN,
    source: {
      name: 'Intended source: Ministry of Finance, Union Budget documents (values here are NOT from them)',
      url: 'https://www.indiabudget.gov.in',
      note: 'Replace with official figures and state the stage (budget estimate, revised estimate or actuals).',
    },
    lastUpdated: UPDATED,
    methodology: 'Six anonymous sectors with invented shares that total 100 each year.',
    unit: 'Share of total, per cent (synthetic)',
    chartType: 'bar',
    xKey: 'sector',
    columns: [
      { key: 'year', label: 'Period' },
      { key: 'sector', label: 'Sector' },
      { key: 'allocation', label: 'Share of total' },
    ],
    series: [{ key: 'allocation', label: 'Share of total' }],
    filter: { mode: 'rows', label: 'Period', field: 'year', options: ['Year 1', 'Year 2', 'Year 3'] },
    rows: budgetRows,
  },
  {
    id: 'bihar-district-comparison',
    title: 'Bihar District Development Comparison',
    description: 'Synthetic demonstration only. The anonymous district labels and invented indicator values do not describe real Bihar districts and must not be used for comparison or inference.',
    dataStatus: SYN,
    source: {
      name: 'Intended sources: Census of India, NFHS, NITI Aayog, Bihar Economic Survey (values here are NOT from them)',
      url: 'https://state.bihar.gov.in',
      note: 'Real district names will be used only once verified data are loaded.',
    },
    lastUpdated: UPDATED,
    methodology: 'Eight anonymous districts with invented index values, generated by a simple repeating formula.',
    unit: 'Mixed illustrative scales; not comparable across indicators (synthetic)',
    chartType: 'bar',
    xKey: 'district',
    columns: [
      { key: 'district', label: 'District' },
      { key: 'literacy', label: 'Literacy' },
      { key: 'health_index', label: 'Health' },
      { key: 'employment', label: 'Employment' },
      { key: 'roads', label: 'Road infrastructure' },
      { key: 'electricity', label: 'Electricity' },
      { key: 'poverty', label: 'Poverty' },
      { key: 'education', label: 'Education' },
      { key: 'agriculture', label: 'Agriculture' },
    ],
    series: [],
    filter: {
      mode: 'view',
      label: 'Indicator',
      options: [
        { label: 'Literacy', series: ['literacy'] },
        { label: 'Health', series: ['health_index'] },
        { label: 'Employment', series: ['employment'] },
        { label: 'Road infrastructure', series: ['roads'] },
        { label: 'Electricity', series: ['electricity'] },
        { label: 'Poverty', series: ['poverty'] },
        { label: 'Education', series: ['education'] },
        { label: 'Agriculture', series: ['agriculture'] },
      ],
    },
    rows: biharRows,
  },
  {
    id: 'scheme-performance',
    title: 'Government Scheme Performance',
    description: 'Synthetic demonstration only. Anonymous schemes and invented coverage/utilisation values do not measure any real programme.',
    dataStatus: SYN,
    source: {
      name: 'Intended sources: official scheme dashboards and Union Budget documents (values here are NOT from them)',
      url: 'https://www.indiabudget.gov.in',
      note: 'Replace with official coverage and expenditure figures for named schemes.',
    },
    lastUpdated: UPDATED,
    methodology: 'Five anonymous schemes with invented coverage and utilisation values.',
    unit: 'Per cent (synthetic)',
    chartType: 'bar',
    xKey: 'scheme',
    columns: [
      { key: 'year', label: 'Period' },
      { key: 'scheme', label: 'Scheme' },
      { key: 'coverage', label: 'Coverage' },
      { key: 'utilisation', label: 'Fund utilisation' },
    ],
    series: [
      { key: 'coverage', label: 'Coverage' },
      { key: 'utilisation', label: 'Fund utilisation' },
    ],
    filter: { mode: 'rows', label: 'Period', field: 'year', options: ['Year 1', 'Year 2', 'Year 3'] },
    rows: schemeRows,
  },
  {
    id: 'election-trends',
    title: 'Indian Election Historical Trends',
    description: 'Synthetic demonstration only. Anonymous elections, parties, turnout and vote-share values are invented and do not represent actual election results.',
    dataStatus: SYN,
    source: {
      name: 'Intended source: Election Commission of India (values here are NOT from it)',
      url: 'https://eci.gov.in',
      note: 'Replace with official results. Document boundary changes before comparing across years.',
    },
    lastUpdated: UPDATED,
    methodology: 'Six anonymous elections and three anonymous parties with invented values.',
    unit: 'Per cent (synthetic)',
    chartType: 'line',
    xKey: 'election',
    columns: [
      { key: 'election', label: 'Election' },
      { key: 'turnout', label: 'Turnout' },
      { key: 'party_x', label: 'Party X vote share' },
      { key: 'party_y', label: 'Party Y vote share' },
      { key: 'party_z', label: 'Party Z vote share' },
    ],
    series: [],
    filter: {
      mode: 'view',
      label: 'View',
      options: [
        { label: 'Vote share by party', series: ['party_x', 'party_y', 'party_z'] },
        { label: 'Turnout', series: ['turnout'] },
      ],
    },
    rows: electionRows,
  },
];
