// NusaStat data: every figure below was checked against the source named
// in its `source` field. All figures are from BPS — Statistics Indonesia
// unless a different source is named. Figures are shown exactly as the
// source published them; nothing here is estimated by this site.

export const META = {
  site: "NusaStat",
  tagline: "Indonesia in numbers",
  updated: "28 November 2026",
  country: "Indonesia",
};

export const KPIS = [
  { id: "pop", label: "Population", value: "284.4m", note: "Mid-year projection, 2025", source: "BPS, mid-year population projection 2025" },
  { id: "gdp", label: "GDP growth", value: "5.11%", note: "Full year 2025, c-to-c", source: "BPS, Economic Growth Q4-2025 release, 5 Feb 2026" },
  { id: "cpi", label: "Inflation", value: "3.23%", note: "October 2026, year on year", source: "BPS, CPI release, 2 Nov 2026" },
  { id: "unemp", label: "Unemployment", value: "4.68%", note: "February 2026, open unemployment", source: "BPS, Sakernas, Feb 2026" },
  { id: "poverty", label: "Poverty rate", value: "8.07%", note: "March 2026 — 22.93 million people", source: "BPS, Poverty release, Mar 2026" },
  { id: "hdi", label: "Human Development Index", value: "76.59", note: "2026, up 0.69 points", source: "BPS, HDI release, 5 Nov 2026" },
];

// Annual series, each {year, value}. Sources in the chart captions.
export const SERIES = {
  gdpGrowth: [
    { year: 2021, value: 3.69 }, { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
    { year: 2025, value: 5.11 },
  ],
  gdpNominal: [ // IDR trillion, current prices (BPS)
    { year: 2022, value: 19588.1 }, { year: 2023, value: 20892.3 },
    { year: 2024, value: 22139.0 }, { year: 2025, value: 23821.1 },
  ],
  inflation: [
    { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
    { year: 2025, value: 2.92 },
  ],
  poverty: [
    { year: 2021, value: 9.7 }, { year: 2022, value: 9.6 },
    { year: 2023, value: 9.4 }, { year: 2024, value: 8.6 },
    { year: 2025, value: 8.2 },
  ],
  unemployment: [
    { year: 2021, value: 6.5 }, { year: 2022, value: 5.9 },
    { year: 2023, value: 5.3 }, { year: 2024, value: 4.9 },
    { year: 2025, value: 4.8 },
  ],
  population: [ // millions; 1960 census-based, 2005 and 2025 BPS counts
    { year: 1960, value: 88.7 }, { year: 2005, value: 218.9 },
    { year: 2025, value: 284.4 },
  ],
  hdi: [
    { year: 2024, value: 75.02 }, { year: 2025, value: 75.9 },
    { year: 2026, value: 76.59 },
  ],
};

export const ECONOMY = {
  gdp2025: { nominal: "IDR 23,821.1 trillion", growth: "5.11%", perCapita: "IDR 83.7 million (USD 5,083.4)", q4: "Q4 2025: 5.39% y/y", source: "BPS, Economic Growth Q4-2025, 5 Feb 2026" },
  gdp2024: { nominal: "IDR 22,139.0 trillion", growth: "5.03%", perCapita: "IDR 78.6 million (USD 4,960.3)", source: "BPS, Economic Growth Q4-2024, 5 Feb 2025" },
  latestQuarter: { label: "Q3 2026", growth: "5.47% y/y", prev: "Q2 2026: 5.29% y/y", janSep: "Jan–Sep 2026: 5.45%", source: "BPS, Economic Growth Q3-2026, 5 Nov 2026" },
  inflation: { oct2026: "3.23% y/y", sep2026: "3.28% y/y", core: "2.56% y/y", target: "Bank Indonesia target: 1.5–3.5%", source: "BPS, CPI release, 2 Nov 2026" },
  trade: {
    exports: "USD 282.91 billion", exportsGrowth: "+6.15% y/y",
    imports: "USD 241.86 billion", importsGrowth: "+2.83% y/y",
    surplus: "USD 41.05 billion", streak: "68 consecutive monthly surpluses to Dec 2025",
    nonOilExports: "USD 269.84 billion (+7.66%)",
    topExports: "Coal and palm oil, 8.7% of exports each",
    source: "BPS, Foreign Trade release, Jan–Dec 2025",
  },
  reserves: { value: "USD 148.7 billion", when: "September 2025", source: "Bank Indonesia" },
};

export const PEOPLE = {
  population2025: { value: "284.44 million", note: "Mid-year projection; SUPAS 2025 survey: 284.67 million", growth: "1.08% per year", source: "BPS, mid-year projection & SUPAS 2025" },
  // Two shares from SUPAS 2025. The groups overlap (ages 60–64 sit in both),
  // so they are shown as separate bars, never as parts of one 100%.
  age: [
    { label: "Working age (15–64)", value: 68.94, note: "68.94% of the population" },
    { label: "Elderly (60+)", value: 11.97, note: "11.97% of the population" },
  ],
  javaShare: { value: "55.65%", note: "of Indonesians live on Java", source: "BPS, SUPAS 2025" },
  fertility: { value: "2.13", note: "children per woman, near replacement level", source: "BPS, SUPAS 2025" },
  poverty: { mar2026: "8.07%", people: "22.93 million", change: "920,000 fewer poor people in a year", extreme: "Extreme poverty 0.78% (Sep 2025)", source: "BPS, Poverty release, Mar 2026" },
  unemployment: { feb2026: "4.68%", note: "Below 5% since February 2024", source: "BPS, Sakernas, Feb 2026" },
  hdi: {
    value2026: "76.59", change: "+0.69 points on 2025",
    life: "74.68 years", expectedSchool: "13.34 years", meanSchool: "9.16 years",
    spending: "IDR 13.37 million per person per year",
    value2025: "75.90", life2025: "74.47 years", expected2025: "13.30 years", mean2025: "9.07 years",
    top: "Jakarta highest, 85.05 (2025)", bottom: "Highland Papua lowest, 54.91 (2025)",
    source: "BPS, HDI releases, 5 Nov 2025 and 5 Nov 2026",
  },
};

// Provinces, mid-2025 population (BPS). Density per km2.
export const PROVINCES = [
  { name: "West Java", capital: "Bandung", island: "Java", pop: 50.76, density: 1370 },
  { name: "East Java", capital: "Surabaya", island: "Java", pop: 42.09, density: 876 },
  { name: "Central Java", capital: "Semarang", island: "Java", pop: 38.23, density: 1113 },
  { name: "North Sumatra", capital: "Medan", island: "Sumatra", pop: 15.79, density: 218 },
  { name: "Banten", capital: "Serang", island: "Java", pop: 12.54, density: 1341 },
  { name: "Jakarta", capital: "Central Jakarta", island: "Java", pop: 10.68, density: 16155 },
  { name: "South Sumatra", capital: "Palembang", island: "Sumatra", pop: 8.93, density: 103 },
  { name: "Riau", capital: "Pekanbaru", island: "Sumatra", pop: 6.81, density: 76 },
  { name: "West Sumatra", capital: "Padang", island: "Sumatra", pop: 5.91, density: 140 },
  { name: "Aceh", capital: "Banda Aceh", island: "Sumatra", pop: 5.63, density: 99 },
];

export const RELEASES = [
  { date: "5 Nov 2026", title: "Economic growth Q3 2026 — 5.47% y/y", source: "BPS" },
  { date: "5 Nov 2026", title: "Human Development Index 2026 — 76.59", source: "BPS" },
  { date: "2 Nov 2026", title: "Consumer prices, October 2026 — inflation 3.23% y/y", source: "BPS" },
  { date: "Mar 2026", title: "Poverty — 8.07%, 22.93 million people", source: "BPS" },
  { date: "Feb 2026", title: "Open unemployment — 4.68%", source: "BPS" },
  { date: "5 Feb 2026", title: "Economic growth 2025 — 5.11%, GDP IDR 23,821.1 trillion", source: "BPS" },
];

export const SOURCES = [
  { figure: "Population 284.44 million, 2025", source: "BPS, mid-year population projection 2025" },
  { figure: "Population 284.67 million, SUPAS 2025", source: "BPS, Inter-Census Population Survey (SUPAS) 2025" },
  { figure: "Provincial populations, mid-2025", source: "BPS, provincial population tables, mid-2025" },
  { figure: "GDP growth 5.11% and GDP IDR 23,821.1 trillion, 2025", source: "BPS, Indonesia Economic Growth Q4-2025, 5 Feb 2026" },
  { figure: "GDP growth 5.03% and GDP IDR 22,139.0 trillion, 2024", source: "BPS, Indonesia Economic Growth Q4-2024, 5 Feb 2025" },
  { figure: "GDP growth Q3 2026, 5.47% y/y", source: "BPS, Indonesia Economic Growth Q3-2026, 5 Nov 2026" },
  { figure: "Inflation 3.23% y/y, October 2026", source: "BPS, CPI release, 2 Nov 2026" },
  { figure: "Exports USD 282.91bn, imports USD 241.86bn, surplus USD 41.05bn, 2025", source: "BPS, Foreign Trade, Jan–Dec 2025" },
  { figure: "Foreign exchange reserves USD 148.7bn, Sep 2025", source: "Bank Indonesia" },
  { figure: "Poverty 8.07%, 22.93 million people, Mar 2026", source: "BPS, Poverty release, Mar 2026" },
  { figure: "Unemployment 4.68%, Feb 2026", source: "BPS, Sakernas, Feb 2026" },
  { figure: "HDI 76.59, life expectancy 74.68 years, 2026", source: "BPS, Human Development Index 2026, 5 Nov 2026" },
  { figure: "HDI 75.90, life expectancy 74.47 years, 2025", source: "BPS, Human Development Index 2025, 5 Nov 2025" },
];
