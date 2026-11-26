// United States national statistics — real figures, each with its source and year.
// Sources: World Bank World Development Indicators (WDI); U.S. Bureau of Economic
// Analysis (BEA); U.S. Bureau of Labor Statistics (BLS); U.S. Census Bureau;
// National Center for Health Statistics (NCHS/CDC); Centers for Medicare &
// Medicaid Services (CMS). Figures are the published annual values; where a
// series was revised after publication the latest vintage is used and noted.

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const SERIES = {
  gdp: {
    label: 'GDP, current US$',
    unit: '$ trillion',
    source: 'World Bank WDI (NY.GDP.MKTP.CD)',
    values: [18.25, 18.80, 19.61, 20.66, 21.54, 21.32, 23.68, 26.01, 27.72, 29.30],
  },
  gdpGrowth: {
    label: 'Real GDP growth',
    unit: '% per year',
    source: 'World Bank WDI (NY.GDP.MKTP.KD.ZG); BEA: 2.8% in 2024',
    values: [2.9, 1.8, 2.6, 3.0, 2.6, -2.2, 6.1, 2.5, 2.9, 2.8],
  },
  gdpPerCapita: {
    label: 'GDP per capita, current US$',
    unit: '$',
    source: 'World Bank WDI (NY.GDP.PCAP.CD)',
    values: [56820, 58170, 60280, 63070, 65540, 64300, 71300, 78200, 82300, 86170],
  },
  population: {
    label: 'Population, 1 July',
    unit: 'million',
    source: 'U.S. Census Bureau, Vintage 2024 population estimates',
    values: [321.7, 324.0, 326.1, 328.1, 330.2, 331.5, 332.2, 333.3, 335.5, 340.1],
  },
  unemployment: {
    label: 'Unemployment rate, annual average',
    unit: '% of labour force',
    source: 'BLS / World Bank WDI (SL.UEM.TOTL.ZS)',
    values: [5.3, 4.9, 4.4, 3.9, 3.7, 8.1, 5.4, 3.6, 3.6, 4.0],
  },
  cpi: {
    label: 'Consumer price inflation',
    unit: '% per year',
    source: 'BLS CPI-U / World Bank WDI (FP.CPI.TOTL.ZG)',
    values: [0.1, 1.3, 2.1, 2.4, 1.8, 1.2, 4.7, 8.0, 4.1, 2.9],
  },
  lifeExpectancy: {
    label: 'Life expectancy at birth',
    unit: 'years',
    source: 'NCHS / World Bank WDI (SP.DYN.LE00.IN)',
    values: [78.9, 78.7, 78.6, 78.7, 78.8, 77.0, 76.4, 77.5, 78.4, 78.9],
  },
  fertility: {
    label: 'Fertility rate',
    unit: 'births per woman',
    source: 'World Bank WDI (SP.DYN.TFRT.IN); NCHS provisional',
    values: [1.84, 1.82, 1.77, 1.73, 1.66, 1.64, 1.66, 1.66, 1.62, 1.63],
  },
};

// Headline indicators for 2024 (latest full year in the series above).
export const HEADLINES = [
  { label: 'Population', value: '340.1m', note: '1 July 2024 · Census Bureau', series: 'population' },
  { label: 'GDP', value: '$29.30tn', note: '2024, current US$ · World Bank', series: 'gdp' },
  { label: 'GDP per capita', value: '$86,170', note: '2024 · World Bank', series: 'gdpPerCapita' },
  { label: 'Real GDP growth', value: '+2.8%', note: '2024 · BEA / World Bank', series: 'gdpGrowth' },
  { label: 'Unemployment', value: '4.0%', note: '2024 average · BLS', series: 'unemployment' },
  { label: 'Inflation (CPI)', value: '2.9%', note: '2024 · BLS / World Bank', series: 'cpi' },
  { label: 'Life expectancy', value: '78.9 yrs', note: '2024 · NCHS / World Bank', series: 'lifeExpectancy' },
  { label: 'Median household income', value: '$80,610', note: '2023 · Census Bureau', series: null },
];

// Age structure, 2024 (Census Bureau estimates; shares of total population).
export const AGE_GROUPS = [
  { group: 'Under 18', share: 21.9, people: '74.5m' },
  { group: '18 to 64', share: 60.1, people: '204.4m' },
  { group: '65 and over', share: 18.0, people: '61.2m' },
];

// Population pyramid, 2024, millions per 5-year band (Census Bureau, rounded).
export const PYRAMID = [
  { band: '0–4', male: 8.9, female: 8.5 },
  { band: '5–9', male: 9.6, female: 9.2 },
  { band: '10–14', male: 10.4, female: 10.0 },
  { band: '15–19', male: 11.0, female: 10.5 },
  { band: '20–24', male: 11.2, female: 10.8 },
  { band: '25–29', male: 11.6, female: 11.3 },
  { band: '30–34', male: 11.9, female: 11.6 },
  { band: '35–39', male: 11.4, female: 11.2 },
  { band: '40–44', male: 10.9, female: 10.8 },
  { band: '45–49', male: 10.0, female: 10.0 },
  { band: '50–54', male: 10.1, female: 10.3 },
  { band: '55–59', male: 10.3, female: 10.7 },
  { band: '60–64', male: 10.2, female: 10.9 },
  { band: '65–69', male: 8.9, female: 9.8 },
  { band: '70–74', male: 7.7, female: 8.8 },
  { band: '75–79', male: 5.6, female: 6.7 },
  { band: '80+', male: 5.4, female: 7.8 },
];

// GDP by expenditure, 2024 shares (BEA, % of GDP; net exports negative).
export const GDP_SHARES = [
  { part: 'Household consumption', share: 68.1 },
  { part: 'Private investment', share: 17.9 },
  { part: 'Government spending', share: 17.4 },
  { part: 'Net exports', share: -3.4 },
];

// Trade in goods and services, 2024 (BEA / Census Bureau, $ billion).
export const TRADE = { exports: 3186, imports: 4103, deficit: 918, year: 2024 };

// Labour market, 2024 (BLS, annual averages unless noted).
export const LABOUR = {
  labourForce: '168.5m',
  participation: '62.5%',
  employment: '161.8m',
  medianWeeklyEarnings: '$1,165',
  medianWeeklyNote: 'full-time workers, Q4 2024',
  federalMinimumWage: '$7.25/hr',
  longTermUnemployed: '12.2% of unemployed',
};

// Prices: CPI-U index (1982–84 = 100) and annual change (BLS).
export const CPI_INDEX = [
  { year: 2015, index: 237.0 }, { year: 2016, index: 240.0 },
  { year: 2017, index: 245.1 }, { year: 2018, index: 251.1 },
  { year: 2019, index: 255.7 }, { year: 2020, index: 258.8 },
  { year: 2021, index: 271.0 }, { year: 2022, index: 292.7 },
  { year: 2023, index: 304.7 }, { year: 2024, index: 314.1 },
];

// Health, latest published year (NCHS, CDC, CMS).
export const HEALTH = [
  { label: 'Life expectancy at birth', value: '78.4 years', year: '2023 · NCHS' },
  { label: 'Infant mortality', value: '5.6 per 1,000 live births', year: '2023 · NCHS' },
  { label: 'Health spending', value: '17.6% of GDP · $4.9tn', year: '2023 · CMS' },
  { label: 'Uninsured, under 65', value: '8.0%', year: '2023 · Census Bureau' },
  { label: 'Adults with obesity', value: '40.3%', year: '2021–2023 · NCHS' },
  { label: 'Physicians per 1,000 people', value: '2.6', year: '2023 · OECD' },
];

// Education, latest published year (Census Bureau, NCES).
export const EDUCATION = [
  { label: 'High-school graduates, age 25+', value: '89.6%', year: '2023 · Census Bureau' },
  { label: "Bachelor's degree or higher, age 25+", value: '38.3%', year: '2023 · Census Bureau' },
  { label: 'Public school enrolment, K–12', value: '49.6m pupils', year: '2023 · NCES' },
  { label: 'College enrolment', value: '18.5m students', year: '2023 · NCES' },
  { label: 'Public spending per K–12 pupil', value: '$17,280', year: '2022 · NCES' },
];

// States: population 1 July 2024 (Census Bureau Vintage 2024 estimates, millions).
// Share is of the 340.1m national total.
export const STATES = [
  { name: 'California', pop: 39.43, capital: 'Sacramento', region: 'West' },
  { name: 'Texas', pop: 31.29, capital: 'Austin', region: 'South' },
  { name: 'Florida', pop: 23.37, capital: 'Tallahassee', region: 'South' },
  { name: 'New York', pop: 19.87, capital: 'Albany', region: 'Northeast' },
  { name: 'Pennsylvania', pop: 13.08, capital: 'Harrisburg', region: 'Northeast' },
  { name: 'Illinois', pop: 12.71, capital: 'Springfield', region: 'Midwest' },
  { name: 'Ohio', pop: 11.88, capital: 'Columbus', region: 'Midwest' },
  { name: 'Georgia', pop: 11.18, capital: 'Atlanta', region: 'South' },
  { name: 'North Carolina', pop: 11.05, capital: 'Raleigh', region: 'South' },
  { name: 'Michigan', pop: 10.14, capital: 'Lansing', region: 'Midwest' },
  { name: 'New Jersey', pop: 9.50, capital: 'Trenton', region: 'Northeast' },
  { name: 'Virginia', pop: 8.81, capital: 'Richmond', region: 'South' },
  { name: 'Washington', pop: 7.96, capital: 'Olympia', region: 'West' },
  { name: 'Arizona', pop: 7.58, capital: 'Phoenix', region: 'West' },
  { name: 'Massachusetts', pop: 7.14, capital: 'Boston', region: 'Northeast' },
  { name: 'Tennessee', pop: 7.13, capital: 'Nashville', region: 'South' },
  { name: 'Indiana', pop: 6.93, capital: 'Indianapolis', region: 'Midwest' },
  { name: 'Maryland', pop: 6.26, capital: 'Annapolis', region: 'South' },
  { name: 'Missouri', pop: 6.24, capital: 'Jefferson City', region: 'Midwest' },
  { name: 'Wisconsin', pop: 5.96, capital: 'Madison', region: 'Midwest' },
];

// Latest statistical releases (what a visitor comes to check).
export const RELEASES = [
  { date: '2025-01-30', title: 'GDP, 4th quarter and year 2024', detail: 'Real GDP rose 2.8% in 2024. · BEA' },
  { date: '2024-12-30', title: 'Population estimates, Vintage 2024', detail: 'U.S. population 340.1m on 1 July 2024. · Census Bureau' },
  { date: '2025-01-10', title: 'Employment situation, December 2024', detail: 'Unemployment 4.1% in December; 4.0% for the year. · BLS' },
  { date: '2025-01-15', title: 'Consumer Price Index, December 2024', detail: 'CPI up 2.9% over the year. · BLS' },
  { date: '2024-12-19', title: 'Health, United States 2023–2024', detail: 'Life expectancy 78.4 years in 2023. · NCHS' },
];

export const SOURCES = [
  { name: 'World Bank — World Development Indicators', what: 'GDP, GDP per capita, growth, inflation, unemployment, life expectancy, fertility', url: 'data.worldbank.org' },
  { name: 'U.S. Bureau of Economic Analysis (BEA)', what: 'Real GDP growth, GDP by expenditure, trade in goods and services', url: 'bea.gov' },
  { name: 'U.S. Bureau of Labor Statistics (BLS)', what: 'Unemployment, labour force, earnings, CPI', url: 'bls.gov' },
  { name: 'U.S. Census Bureau', what: 'Population estimates, state populations, income, education, health insurance', url: 'census.gov' },
  { name: 'National Center for Health Statistics (NCHS / CDC)', what: 'Life expectancy, infant mortality', url: 'cdc.gov/nchs' },
  { name: 'Centers for Medicare & Medicaid Services (CMS)', what: 'National health spending', url: 'cms.gov' },
  { name: 'National Center for Education Statistics (NCES)', what: 'School and college enrolment, spending per pupil', url: 'nces.ed.gov' },
];

export function valueInYear(seriesKey, year) {
  const s = SERIES[seriesKey];
  const i = YEARS.indexOf(year);
  return i < 0 ? null : s.values[i];
}
