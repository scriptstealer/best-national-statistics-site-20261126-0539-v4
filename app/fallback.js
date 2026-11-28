// fallback.js — the built-in figures set for How Indonesia Stacks Up.
// Used only when data.js cannot be loaded: the site still renders with
// real figures instead of an empty page. Kept deliberately small: five
// benchmark indicators with their peer figures, plus the six headline
// Indonesia indicators.

export const YEARS = [2020, 2021, 2022, 2023, 2024];

export const COUNTRY = {
  name: 'Indonesia',
  capital: 'Jakarta (Nusantara under construction as the new capital)',
  areaKm2: 1904569,
  provinces: 38,
  regenciesCities: 514,
  islands: '17,000+',
  currency: 'Indonesian rupiah (IDR)',
  language: 'Bahasa Indonesia',
  timezone: 'WIB / WITA / WIT (UTC+7 to +9)',
};

export const PEERS = [
  { id: 'idn', name: 'Indonesia', code: 'IDN', home: true },
  { id: 'mys', name: 'Malaysia', code: 'MYS' },
  { id: 'sgp', name: 'Singapore', code: 'SGP' },
  { id: 'tha', name: 'Thailand', code: 'THA' },
  { id: 'vnm', name: 'Vietnam', code: 'VNM' },
  { id: 'phl', name: 'Philippines', code: 'PHL' },
];

export const INDICATORS = [
  { id: 'population', name: 'Total population', unit: 'million people', format: 'one', theme: 'people', benchmark: true,
    source: 'BPS — Statistics Indonesia, 2024',
    blurb: 'The world’s fourth most populous country.',
    values: [270.20, 272.68, 275.77, 278.69, 281.60] },
  { id: 'gdp', name: 'Gross domestic product', unit: 'US$ billion', format: 'int', theme: 'economy', benchmark: true,
    source: 'World Bank, 2024',
    blurb: 'The largest economy in Southeast Asia.',
    values: [1059, 1186, 1319, 1371, 1402] },
  { id: 'gdp-growth', name: 'Real GDP growth', unit: '% per year', format: 'two', theme: 'economy', benchmark: true,
    source: 'BPS — Statistics Indonesia, 2024',
    blurb: 'Growth has held near 5% since the 2022 rebound.',
    values: [-2.07, 3.70, 5.31, 5.05, 5.03] },
  { id: 'inflation', name: 'Consumer price inflation', unit: '% per year', format: 'two', theme: 'economy', lowerIsBetter: true, benchmark: true,
    source: 'BPS — Statistics Indonesia, 2024',
    blurb: 'Inflation fell back inside target after the 2022 spike.',
    values: [1.68, 1.87, 5.51, 2.61, 1.57] },
  { id: 'unemployment', name: 'Open unemployment rate', unit: '% of labour force', format: 'two', theme: 'work', lowerIsBetter: true, benchmark: true,
    source: 'BPS — Statistics Indonesia, Sakernas, 2024',
    blurb: 'Unemployment has fallen every year since 2020.',
    values: [7.07, 6.49, 5.86, 5.32, 4.91] },
  { id: 'poverty', name: 'Poverty rate', unit: '% of population', format: 'two', theme: 'work', lowerIsBetter: true,
    source: 'BPS — Statistics Indonesia, March round, 2024',
    blurb: 'Poverty is back below its pre-pandemic level.',
    values: [10.19, 9.71, 9.57, 9.36, 9.03] },
  { id: 'life-expectancy', name: 'Life expectancy at birth', unit: 'years', format: 'two', theme: 'life',
    source: 'BPS — Statistics Indonesia, 2024',
    blurb: 'Life expectancy has recovered past its pre-pandemic level.',
    values: [71.50, 71.90, 73.00, 73.93, 74.10] },
  { id: 'stunting', name: 'Child stunting (under 5)', unit: '% of children', format: 'one', theme: 'life', lowerIsBetter: true,
    source: 'Ministry of Health, SSGI, 2023',
    blurb: 'One in five young children is stunted.',
    values: [27.70, 24.40, 21.60, 21.50, 19.80] },
];

export const PEER_VALUES = {
  population: { mys: 34.1, sgp: 6.0, tha: 71.8, vnm: 101.0, phl: 114.9 },
  gdp: { mys: 421, sgp: 547, tha: 526, vnm: 476, phl: 461 },
  'gdp-growth': { mys: 5.1, sgp: 4.4, tha: 2.5, vnm: 7.1, phl: 5.7 },
  inflation: { mys: 1.8, sgp: 2.4, tha: 0.4, vnm: 3.6, phl: 3.2 },
  unemployment: { mys: 3.3, sgp: 2.0, tha: 1.0, vnm: 2.2, phl: 3.8 },
};

export const BENCHMARK_META = {
  population: { direction: 'neutral', peerSource: 'World Bank, World Development Indicators, 2024',
    note: 'Total population, 2024. Rank is an ordering by size, not a contest.' },
  gdp: { direction: 'high', peerSource: 'World Bank, World Development Indicators, 2024',
    note: 'Gross domestic product in current US dollars, 2024.' },
  'gdp-growth': { direction: 'high', peerSource: 'World Bank, World Development Indicators, 2024',
    note: 'Real GDP growth, 2024.' },
  inflation: { direction: 'low', peerSource: 'World Bank, World Development Indicators, 2024',
    note: 'Consumer price inflation, 2024. Lower is better.' },
  unemployment: { direction: 'low', peerSource: 'National statistical offices, 2024',
    note: 'Unemployment rate, 2024. Indonesia: BPS Sakernas. Peers: each country’s own published rate — definitions differ slightly between countries.' },
};

export const SOURCES_NOTE =
  'Figures are compiled from public releases of BPS — Statistics Indonesia, ' +
  'the World Bank (World Development Indicators) and the Ministry of Health. ' +
  'Peer figures are World Bank 2024 unless a row says otherwise. Values are ' +
  'shown rounded; small revisions in later releases may differ by a few tenths.';
