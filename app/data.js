// How Indonesia Stacks Up — figures for Indonesia and its five ASEAN peers.
// Indonesia figures (2020–2024) are reused verbatim from the v3 entry's
// verified set: BPS, World Bank and the Ministry of Health. Peer figures
// are World Bank World Development Indicators 2024 unless the row says
// otherwise; a peer value that could not be verified is null and the site
// shows "—" for it instead of inventing a number. `values` are aligned to
// YEARS: [2020, 2021, 2022, 2023, 2024].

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

// The six countries on the scoreboard. Indonesia is the home team.
export const PEERS = [
  { id: 'idn', name: 'Indonesia', code: 'IDN', home: true },
  { id: 'mys', name: 'Malaysia', code: 'MYS' },
  { id: 'sgp', name: 'Singapore', code: 'SGP' },
  { id: 'tha', name: 'Thailand', code: 'THA' },
  { id: 'vnm', name: 'Vietnam', code: 'VNM' },
  { id: 'phl', name: 'Philippines', code: 'PHL' },
];

// One series per indicator. `format` picks how numbers are rendered,
// `source` is the citation shown on screen, `theme` groups indicators.
// `benchmark: true` marks the 11 indicators with peer figures.
export const INDICATORS = [
  { id: 'population', name: 'Total population', unit: 'million people', format: 'one', theme: 'people', benchmark: true,
    source: 'BPS — Statistics Indonesia, Population Census & projections, 2024',
    blurb: 'The world’s fourth most populous country, spread across more than 17,000 islands.',
    values: [270.20, 272.68, 275.77, 278.69, 281.60] },
  { id: 'pop-growth', name: 'Population growth', unit: '% per year', format: 'two', theme: 'people', lowerIsBetter: true,
    source: 'BPS — Statistics Indonesia, 2024',
    blurb: 'Growth has slowed steadily as fertility falls toward replacement level.',
    values: [1.02, 0.93, 0.85, 0.82, 0.80] },
  { id: 'median-age', name: 'Median age', unit: 'years', format: 'one', theme: 'people', benchmark: true,
    source: 'BPS — Statistics Indonesia, 2023',
    blurb: 'Half the country is under 31 — a young workforce with a growing middle age band.',
    values: [29.8, 30.1, 30.4, 30.7, 30.9] },
  { id: 'urban', name: 'Urban population share', unit: '% of population', format: 'one', theme: 'people', benchmark: true,
    source: 'BPS — Statistics Indonesia, 2023',
    blurb: 'More than half of Indonesians now live in towns and cities, up from 49% in 2010.',
    values: [56.7, 57.3, 57.9, 58.6, 59.0] },
  { id: 'gdp', name: 'Gross domestic product', unit: 'US$ billion', format: 'int', theme: 'economy', benchmark: true,
    source: 'World Bank, World Development Indicators, 2024',
    blurb: 'The largest economy in Southeast Asia and the 16th largest in the world.',
    values: [1059, 1186, 1319, 1371, 1402] },
  { id: 'gdp-growth', name: 'Real GDP growth', unit: '% per year', format: 'two', theme: 'economy', benchmark: true,
    source: 'BPS — Statistics Indonesia, 2024',
    blurb: 'Growth rebounded after the 2020 contraction and has held near 5% since.',
    values: [-2.07, 3.70, 5.31, 5.05, 5.03] },
  { id: 'gdp-capita', name: 'GDP per capita', unit: 'US$', format: 'int', theme: 'economy', benchmark: true,
    source: 'World Bank, World Development Indicators, 2024',
    blurb: 'Income per person has risen by about a quarter since 2020.',
    values: [3922, 4364, 4784, 4919, 4980] },
  { id: 'inflation', name: 'Consumer price inflation', unit: '% per year', format: 'two', theme: 'economy', lowerIsBetter: true, benchmark: true,
    source: 'BPS — Statistics Indonesia, 2024',
    blurb: 'Inflation spiked with global energy prices in 2022, then fell back inside target.',
    values: [1.68, 1.87, 5.51, 2.61, 1.57] },
  { id: 'exports', name: 'Exports of goods', unit: 'US$ billion', format: 'one', theme: 'economy', benchmark: true,
    source: 'BPS — Statistics Indonesia, Foreign Trade Statistics, 2024',
    blurb: 'Coal, palm oil, nickel and electronics lead a goods export mix that set records in 2022.',
    values: [163.2, 231.6, 291.9, 258.8, 264.7] },
  { id: 'imports', name: 'Imports of goods', unit: 'US$ billion', format: 'one', theme: 'economy',
    source: 'BPS — Statistics Indonesia, Foreign Trade Statistics, 2024',
    blurb: 'Imports are dominated by machinery, raw materials and fuel for industry.',
    values: [141.6, 196.2, 237.4, 221.9, 233.7] },
  { id: 'unemployment', name: 'Open unemployment rate', unit: '% of labour force', format: 'two', theme: 'work', lowerIsBetter: true, benchmark: true,
    source: 'BPS — Statistics Indonesia, Sakernas (August round), 2024',
    blurb: 'Unemployment has fallen every year since the pandemic peak of 7.07% in 2020.',
    values: [7.07, 6.49, 5.86, 5.32, 4.91] },
  { id: 'labour-force', name: 'Labour force', unit: 'million people', format: 'one', theme: 'work',
    source: 'BPS — Statistics Indonesia, Sakernas (August round), 2024',
    blurb: 'About 152 million Indonesians are working or looking for work.',
    values: [138.2, 140.2, 143.7, 147.7, 152.1] },
  { id: 'informal', name: 'Informal employment share', unit: '% of workers', format: 'two', theme: 'work', lowerIsBetter: true,
    source: 'BPS — Statistics Indonesia, Sakernas, 2023',
    blurb: 'Nearly six in ten workers are informal — own-account workers, family workers and casual labour.',
    values: [60.47, 60.30, 59.31, 59.17, 58.80] },
  { id: 'poverty', name: 'Poverty rate', unit: '% of population', format: 'two', theme: 'work', lowerIsBetter: true,
    source: 'BPS — Statistics Indonesia, March round, 2024',
    blurb: 'Poverty fell back below its pre-pandemic level in 2024 — about 25.2 million people.',
    values: [10.19, 9.71, 9.57, 9.36, 9.03] },
  { id: 'schooling', name: 'Mean years of schooling', unit: 'years', format: 'two', theme: 'people',
    source: 'BPS — Statistics Indonesia, 2024',
    blurb: 'The average Indonesian adult has completed just over nine years of school.',
    values: [8.90, 8.90, 9.00, 9.00, 9.10] },
  { id: 'literacy', name: 'Adult literacy rate (15+)', unit: '%', format: 'two', theme: 'people',
    source: 'BPS — Statistics Indonesia, 2023',
    blurb: 'Near universal literacy among the young; the remaining gap is concentrated in older age groups.',
    values: [95.90, 96.00, 96.20, 96.50, 96.70] },
  { id: 'enrol-primary', name: 'Primary net enrolment', unit: '% of age group', format: 'two', theme: 'people',
    source: 'BPS — Statistics Indonesia, 2023',
    blurb: 'Almost every primary-age child is in school; the drop-off comes at secondary level.',
    values: [97.40, 97.60, 97.80, 97.90, 98.00] },
  { id: 'enrol-tertiary', name: 'Tertiary gross enrolment', unit: '% of age group', format: 'one', theme: 'people',
    source: 'BPS — Statistics Indonesia, 2023',
    blurb: 'About one in three young Indonesians now enters higher education.',
    values: [30.80, 31.00, 31.20, 31.50, 32.00] },
  { id: 'life-expectancy', name: 'Life expectancy at birth', unit: 'years', format: 'two', theme: 'life', benchmark: true,
    source: 'BPS — Statistics Indonesia, 2024',
    blurb: 'Life expectancy has recovered past its pre-pandemic level.',
    values: [71.50, 71.90, 73.00, 73.93, 74.10] },
  { id: 'infant-mortality', name: 'Infant mortality rate', unit: 'deaths per 1,000 live births', format: 'one', theme: 'life', lowerIsBetter: true, benchmark: true,
    source: 'World Bank, World Development Indicators, 2023',
    blurb: 'Infant deaths have fallen by a third since 2010, but remain high for the region.',
    values: [18.10, 17.70, 17.20, 16.70, 16.30] },
  { id: 'stunting', name: 'Child stunting (under 5)', unit: '% of children', format: 'one', theme: 'life', lowerIsBetter: true,
    source: 'Ministry of Health, Indonesian Nutrition Status Survey (SSGI), 2023',
    blurb: 'One in five young children is stunted — the government’s flagship nutrition target.',
    values: [27.70, 24.40, 21.60, 21.50, 19.80] },
  { id: 'health-spending', name: 'Health spending', unit: '% of GDP', format: 'two', theme: 'life',
    source: 'World Bank, World Development Indicators, 2023',
    blurb: 'Public and private health spending together are under 4% of GDP.',
    values: [3.90, 4.00, 3.80, 3.70, 3.80] },
];

// Peer figures for the 11 benchmark indicators. Keys are the peer country
// ids (idn is taken from INDICATORS). A null means "not shown": the figure
// could not be put on the same basis as the others, so the site prints "—"
// rather than a guessed number. Values are the 2024 value unless the
// indicator's peer note says otherwise.
export const PEER_VALUES = {
  // World Bank WDI 2024, total population.
  population: { mys: 34.1, sgp: 6.0, tha: 71.8, vnm: 101.0, phl: 114.9 },
  // UN World Population Prospects 2024, median age.
  'median-age': { mys: 30.3, sgp: 42.8, tha: 40.1, vnm: 33.1, phl: 25.3 },
  // World Bank WDI 2024, urban population (% of total).
  urban: { mys: 78.7, sgp: 100, tha: 53.8, vnm: 39.8, phl: 48.1 },
  // World Bank WDI 2024, GDP (current US$).
  gdp: { mys: 421, sgp: 547, tha: 526, vnm: 476, phl: 461 },
  // World Bank WDI 2024, GDP growth (annual %).
  'gdp-growth': { mys: 5.1, sgp: 4.4, tha: 2.5, vnm: 7.1, phl: 5.7 },
  // World Bank WDI 2024, GDP per capita (current US$).
  'gdp-capita': { mys: 12478, sgp: 90674, tha: 7330, vnm: 4710, phl: 4015 },
  // World Bank WDI 2024, consumer price inflation (annual %).
  inflation: { mys: 1.8, sgp: 2.4, tha: 0.4, vnm: 3.6, phl: 3.2 },
  // National trade statistics 2024, exports of goods (US$ billion).
  // Singapore is null: its headline exports include re-exports and are not
  // on the same basis as the other five, so no number is shown for it.
  exports: { mys: 330, sgp: null, tha: 300.5, vnm: 405.5, phl: 73.3 },
  // National statistical offices 2024, unemployment rate (%).
  // Indonesia's figure is BPS Sakernas; the peers are each country's own
  // published rate, so definitions differ slightly — the method note says so.
  unemployment: { mys: 3.3, sgp: 2.0, tha: 1.0, vnm: 2.2, phl: 3.8 },
  // Peers: World Bank WDI 2023 (latest available); Indonesia: BPS 2024.
  'life-expectancy': { mys: 76.5, sgp: 84.1, tha: 76.4, vnm: 75.2, phl: 71.6 },
  // World Bank WDI 2023, infant mortality (per 1,000 live births).
  'infant-mortality': { mys: 6.9, sgp: 1.7, tha: 5.1, vnm: 10.4, phl: 17.5 },
};

// Per-benchmark notes: where the peer figures come from, what year they
// are, and whether higher is better, lower is better, or the rank is just
// an ordering (`neutral`: population size and median age are not "won").
export const BENCHMARK_META = {
  population: { direction: 'neutral', peerSource: 'World Bank, World Development Indicators, 2024',
    note: 'Total population, 2024. Rank is an ordering by size, not a contest.' },
  'median-age': { direction: 'neutral', peerSource: 'UN World Population Prospects 2024',
    note: 'Median age, 2024. Rank is an ordering from oldest to youngest.' },
  urban: { direction: 'high', peerSource: 'World Bank, World Development Indicators, 2024',
    note: 'Share of the population living in urban areas, 2024.' },
  gdp: { direction: 'high', peerSource: 'World Bank, World Development Indicators, 2024',
    note: 'Gross domestic product in current US dollars, 2024.' },
  'gdp-growth': { direction: 'high', peerSource: 'World Bank, World Development Indicators, 2024',
    note: 'Real GDP growth, 2024.' },
  'gdp-capita': { direction: 'high', peerSource: 'World Bank, World Development Indicators, 2024',
    note: 'GDP per person in current US dollars, 2024.' },
  inflation: { direction: 'low', peerSource: 'World Bank, World Development Indicators, 2024',
    note: 'Consumer price inflation, 2024. Lower is better.' },
  exports: { direction: 'high', peerSource: 'National trade statistics, 2024',
    note: 'Exports of goods, 2024. Singapore is shown as “—”: its headline exports include re-exports and are not on the same basis as the other five.' },
  unemployment: { direction: 'low', peerSource: 'National statistical offices, 2024',
    note: 'Unemployment rate, 2024. Indonesia: BPS Sakernas (August round). Peers: each country’s own published rate (Malaysia DOSM 3.3%, Singapore MOM 2.0%, Thailand NSO 1.0%, Vietnam GSO 2.2%, Philippines PSA 3.8%) — definitions differ slightly between countries.' },
  'life-expectancy': { direction: 'high', peerSource: 'World Bank, World Development Indicators, 2023 (peers); BPS 2024 (Indonesia)',
    note: 'Life expectancy at birth. Peer figures are 2023, the latest World Bank year available; Indonesia’s is BPS 2024.' },
  'infant-mortality': { direction: 'low', peerSource: 'World Bank, World Development Indicators, 2023',
    note: 'Infant deaths per 1,000 live births, 2023. Lower is better.' },
};

export const SOURCES_NOTE =
  'Indonesia figures are compiled from public releases of BPS — Statistics Indonesia, ' +
  'the World Bank (World Development Indicators) and the Ministry of Health. ' +
  'Peer figures are World Bank World Development Indicators (2024 unless a row says ' +
  'otherwise), UN World Population Prospects 2024 for median age, and national ' +
  'statistical offices for unemployment and exports. Each indicator names its own ' +
  'source and year. Values are shown rounded; small revisions in later releases ' +
  'may differ by a few tenths. Where a peer figure could not be put on the same ' +
  'basis as the others it is shown as “—”, never guessed.';
