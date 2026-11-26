// Page renderers — one function per page, each returning HTML for #app.
// Every control on a page works: year buttons, chart toggles, state search,
// sorting and row selection are all wired in main.js through data-action
// attributes, so no control is decorative.

import {
  YEARS, SERIES, HEADLINES, AGE_GROUPS, PYRAMID, GDP_SHARES, TRADE,
  LABOUR, CPI_INDEX, HEALTH, EDUCATION, STATES, RELEASES, SOURCES, valueInYear,
} from './data.js';
import { fmt, fmtInt, pct, esc } from './format.js';
import { lineChart, barChart, pyramid, shareBars } from './charts.js';

function sourceLine(text) {
  return `<p class="source">Source: ${esc(text)}</p>`;
}

function yearButtons(current, action) {
  return `<div class="year-row" role="group" aria-label="Choose a year">${YEARS.map((y) => `<button type="button" data-action="${action}" data-year="${y}" class="${y === current ? 'on' : ''}" aria-pressed="${y === current}">${y}</button>`).join('')}</div>`;
}

function kpiCards() {
  return `<div class="kpis">${HEADLINES.map((h) => `<a class="kpi" href="#/${h.series ? h.series === 'population' ? 'population' : h.series === 'gdp' || h.series === 'gdpPerCapita' || h.series === 'gdpGrowth' ? 'economy' : h.series === 'unemployment' ? 'labour' : h.series === 'cpi' ? 'prices' : 'health' : 'sources'}">
    <span class="kpi-label">${h.label}</span><span class="kpi-value">${h.value}</span><span class="kpi-note">${h.note}</span></a>`).join('')}</div>`;
}

export function overview(state) {
  const year = state.year;
  const gdp = valueInYear('gdp', year);
  const pop = valueInYear('population', year);
  const un = valueInYear('unemployment', year);
  const cpi = valueInYear('cpi', year);
  const chart = state.chart === 'bar'
    ? barChart(YEARS, SERIES.gdp.values, { label: 'GDP 2015–2024', decimals: 0, color: '#0e7490' })
    : lineChart(YEARS, SERIES.gdp.values, { label: 'GDP 2015–2024', decimals: 0, lastLabel: `$${fmt(SERIES.gdp.values[9], 1)}tn` });
  const top5 = STATES.slice(0, 5);
  return `
  <section class="hero"><h1>United States, by the numbers</h1>
  <p class="lede">Population, the economy, jobs, prices, health and education — the headline
  figures for the United States, each with its source and year, and the tables and
  charts behind them. All figures are from the official statistics listed on the
  Sources page; nothing here is estimated by this site.</p></section>
  ${kpiCards()}
  <section class="panel"><div class="panel-head"><h2>Gross domestic product, 2015–2024</h2>
  <div class="toggle" role="group" aria-label="Chart type">
    <button type="button" data-action="chart" data-chart="line" class="${state.chart !== 'bar' ? 'on' : ''}">Line</button>
    <button type="button" data-action="chart" data-chart="bar" class="${state.chart === 'bar' ? 'on' : ''}">Bars</button>
  </div></div>
  ${chart}
  ${sourceLine('World Bank WDI (NY.GDP.MKTP.CD). Nominal GDP rose from $18.25tn in 2015 to $29.30tn in 2024.')}</section>
  <section class="panel"><h2>Pick a year</h2>
  <p class="hint">Tap a year to see that year's headline figures.</p>
  ${yearButtons(year, 'year')}
  <dl class="year-facts">
    <div><dt>GDP</dt><dd>$${fmt(gdp, 2)} trillion</dd></div>
    <div><dt>Population</dt><dd>${fmt(pop, 1)} million</dd></div>
    <div><dt>Unemployment</dt><dd>${fmt(un, 1)}%</dd></div>
    <div><dt>Inflation (CPI)</dt><dd>${fmt(cpi, 1)}%</dd></div>
  </dl>
  <p class="source">Sources: World Bank WDI; U.S. Census Bureau; BLS. Year ${year}.</p></section>
  <section class="panel"><h2>Largest states, 2024</h2>
  <table><thead><tr><th>Rank</th><th>State</th><th>Population</th><th>Share of U.S.</th></tr></thead>
  <tbody>${top5.map((s, i) => `<tr><td>${i + 1}</td><td><a href="#/states">${s.name}</a></td><td>${fmt(s.pop, 2)}m</td><td>${fmt((s.pop / 340.1) * 100, 1)}%</td></tr>`).join('')}</tbody></table>
  ${sourceLine('U.S. Census Bureau, Vintage 2024 population estimates, 1 July 2024.')}
  <p><a class="btn" href="#/states">See all 20 largest states →</a></p></section>
  <section class="panel"><h2>Latest releases</h2>
  <ul class="releases">${RELEASES.map((r) => `<li><time>${r.date}</time><strong>${r.title}</strong><span>${r.detail}</span></li>`).join('')}</ul></section>`;
}

export function populationPage(state) {
  return `
  <h1>Population</h1>
  <p class="lede">340.1 million people on 1 July 2024 (Census Bureau), up from 321.7 million
  in 2015. Growth slowed through the 2010s, then rose again in 2023–2024 on
  higher net immigration.</p>
  <section class="panel"><h2>Population, 2015–2024</h2>
  ${lineChart(YEARS, SERIES.population.values, { label: 'Population 2015–2024', decimals: 0, lastLabel: '340.1m' })}
  ${sourceLine('U.S. Census Bureau, Vintage 2024 population estimates.')}</section>
  <section class="panel"><h2>Age structure, 2024</h2>
  ${shareBars(AGE_GROUPS.map((a) => ({ part: `${a.group} — ${a.people}`, share: a.share })))}
  <p>Median age 39.1 years (2024, Census Bureau). 18.0% of the population is 65 or
  older, up from 14.9% in 2015 — the population is ageing, but more slowly than
  Japan or most of Europe.</p>
  ${sourceLine('U.S. Census Bureau, Vintage 2024 estimates.')}</section>
  <section class="panel"><h2>Population pyramid, 2024</h2>
  ${pyramid(PYRAMID)}
  <p>The pyramid is widest at ages 25–39 and narrows at the base: fewer children
  are being born (fertility 1.63 births per woman in 2024) than in earlier decades.</p>
  ${sourceLine('U.S. Census Bureau, 2024 age and sex estimates, rounded to 0.1m per band.')}</section>
  <section class="panel"><h2>Population by year</h2>
  <table><thead><tr><th>Year</th><th>Population</th><th>Change</th></tr></thead>
  <tbody>${YEARS.map((y, i) => `<tr><td>${y}</td><td>${fmt(SERIES.population.values[i], 1)}m</td><td>${i === 0 ? '—' : '+' + fmt(SERIES.population.values[i] - SERIES.population.values[i - 1], 1) + 'm'}</td></tr>`).join('')}</tbody></table>
  ${sourceLine('U.S. Census Bureau, Vintage 2024 population estimates.')}</section>`;
}

export function economyPage(state) {
  const chart = state.chart === 'bar'
    ? barChart(YEARS, SERIES.gdpGrowth.values, { label: 'Real GDP growth 2015–2024', decimals: 1, color: '#0e7490' })
    : lineChart(YEARS, SERIES.gdpGrowth.values, { label: 'Real GDP growth 2015–2024', decimals: 1, lastLabel: '+2.8%' });
  return `
  <h1>Economy</h1>
  <p class="lede">The world's largest economy: $29.30 trillion of GDP in 2024, $86,170 per
  person, and real growth of 2.8% in 2024 after 2.9% in 2023.</p>
  <section class="panel"><div class="panel-head"><h2>Real GDP growth, 2015–2024</h2>
  <div class="toggle" role="group" aria-label="Chart type">
    <button type="button" data-action="chart" data-chart="line" class="${state.chart !== 'bar' ? 'on' : ''}">Line</button>
    <button type="button" data-action="chart" data-chart="bar" class="${state.chart === 'bar' ? 'on' : ''}">Bars</button>
  </div></div>
  ${chart}
  <p>The 2020 bar is the pandemic recession (−2.2%); 2021 is the rebound (+6.1%).</p>
  ${sourceLine('World Bank WDI (NY.GDP.MKTP.KD.ZG); BEA.')}</section>
  <section class="panel"><h2>What GDP is made of, 2024</h2>
  ${shareBars(GDP_SHARES)}
  ${sourceLine('BEA, GDP by expenditure, 2024. Shares sum to 100% (net exports are negative).')}</section>
  <section class="panel"><h2>Trade in goods and services, 2024</h2>
  <dl class="year-facts">
    <div><dt>Exports</dt><dd>$${fmtInt(TRADE.exports)}bn</dd></div>
    <div><dt>Imports</dt><dd>$${fmtInt(TRADE.imports)}bn</dd></div>
    <div><dt>Trade deficit</dt><dd>$${fmtInt(TRADE.deficit)}bn</dd></div>
  </dl>
  ${sourceLine('BEA / U.S. Census Bureau, U.S. International Trade in Goods and Services, 2024.')}</section>
  <section class="panel"><h2>GDP by year</h2>
  <table><thead><tr><th>Year</th><th>GDP ($tn)</th><th>Per capita ($)</th><th>Real growth</th></tr></thead>
  <tbody>${YEARS.map((y, i) => `<tr><td>${y}</td><td>${fmt(SERIES.gdp.values[i], 2)}</td><td>${fmtInt(SERIES.gdpPerCapita.values[i])}</td><td>${SERIES.gdpGrowth.values[i] > 0 ? '+' : ''}${fmt(SERIES.gdpGrowth.values[i], 1)}%</td></tr>`).join('')}</tbody></table>
  ${sourceLine('World Bank WDI. Per capita is nominal GDP divided by mid-year population.')}</section>`;
}

export function labourPage() {
  return `
  <h1>Jobs and pay</h1>
  <p class="lede">Unemployment averaged 4.0% in 2024. The labour force is 168.5 million
  people; 62.5% of the civilian population aged 16 and over is in it.</p>
  <section class="panel"><h2>Unemployment rate, 2015–2024</h2>
  ${barChart(YEARS, SERIES.unemployment.values, { label: 'Unemployment 2015–2024', decimals: 1, color: '#0e7490' })}
  <p>The 2020 spike (8.1%) is the pandemic; by 2022–2023 unemployment was back to
  3.6%, its lowest in fifty years.</p>
  ${sourceLine('BLS, Current Population Survey / World Bank WDI (SL.UEM.TOTL.ZS). Annual averages.')}</section>
  <section class="panel"><h2>The labour market in 2024</h2>
  <dl class="year-facts">
    <div><dt>Labour force</dt><dd>${LABOUR.labourForce}</dd></div>
    <div><dt>Participation rate</dt><dd>${LABOUR.participation}</dd></div>
    <div><dt>Employment</dt><dd>${LABOUR.employment}</dd></div>
    <div><dt>Median weekly earnings</dt><dd>${LABOUR.medianWeeklyEarnings}</dd></div>
    <div><dt>Federal minimum wage</dt><dd>${LABOUR.federalMinimumWage}</dd></div>
    <div><dt>Long-term unemployed</dt><dd>${LABOUR.longTermUnemployed}</dd></div>
  </dl>
  ${sourceLine('BLS, Employment Situation and usual weekly earnings, 2024. Earnings are for full-time wage and salary workers, Q4 2024.')}</section>
  <section class="panel"><h2>Unemployment by year</h2>
  <table><thead><tr><th>Year</th><th>Unemployment</th><th>What happened</th></tr></thead>
  <tbody>${YEARS.map((y, i) => `<tr><td>${y}</td><td>${fmt(SERIES.unemployment.values[i], 1)}%</td><td>${['Long expansion', 'Long expansion', 'Long expansion', 'Below 4% first time since 2000', '50-year low', 'Pandemic recession', 'Recovery', '50-year low again', '50-year low again', 'Slight rise'][i]}</td></tr>`).join('')}</tbody></table>
  ${sourceLine('BLS.')}</section>`;
}

export function pricesPage() {
  return `
  <h1>Prices</h1>
  <p class="lede">Consumer prices rose 2.9% in 2024, down from the 8.0% peak of 2022 — the
  fastest inflation in forty years, driven first by the pandemic recovery and
  then by energy and food prices.</p>
  <section class="panel"><h2>Inflation, 2015–2024</h2>
  ${barChart(YEARS, SERIES.cpi.values, { label: 'CPI inflation 2015–2024', decimals: 1, color: '#b45309' })}
  ${sourceLine('BLS CPI-U, all items, annual average / World Bank WDI (FP.CPI.TOTL.ZG).')}</section>
  <section class="panel"><h2>The price level</h2>
  <p>The CPI-U index (1982–84 = 100) stood at 314.1 in 2024: what cost $100 in
  1982–84 cost about $314 in 2024, and about $237 in 2015.</p>
  <table><thead><tr><th>Year</th><th>CPI index</th><th>Inflation</th></tr></thead>
  <tbody>${CPI_INDEX.map((r, i) => `<tr><td>${r.year}</td><td>${fmt(r.index, 1)}</td><td>${fmt(SERIES.cpi.values[i], 1)}%</td></tr>`).join('')}</tbody></table>
  ${sourceLine('BLS, Consumer Price Index, all urban consumers.')}</section>`;
}

export function healthPage() {
  return `
  <h1>Health</h1>
  <p class="lede">Life expectancy was 78.4 years in 2023, recovering from the pandemic fall
  to 76.4 in 2021, but still below the 78.8 years of 2019. The United States
  spends more on health than any other country — 17.6% of GDP.</p>
  <section class="panel"><h2>Life expectancy, 2015–2024</h2>
  ${lineChart(YEARS, SERIES.lifeExpectancy.values, { label: 'Life expectancy 2015–2024', decimals: 1, min: 74, max: 80, lastLabel: '78.9 yrs' })}
  ${sourceLine('NCHS / World Bank WDI (SP.DYN.LE00.IN).')}</section>
  <section class="panel"><h2>Health in the latest year</h2>
  <dl class="year-facts">${HEALTH.map((h) => `<div><dt>${h.label}</dt><dd>${h.value}<br><small>${h.year}</small></dd></div>`).join('')}</dl>
  ${sourceLine('NCHS, CDC; CMS National Health Expenditure Accounts; OECD Health Statistics.')}</section>
  <section class="panel"><h2>Education</h2>
  <p>Schooling shapes the statistics above it: earnings, health and where people live.</p>
  <dl class="year-facts">${EDUCATION.map((e) => `<div><dt>${e.label}</dt><dd>${e.value}<br><small>${e.year}</small></dd></div>`).join('')}</dl>
  ${sourceLine('U.S. Census Bureau, American Community Survey 2023; NCES.')}</section>`;
}

export function statesPage(state) {
  const q = (state.q || '').toLowerCase();
  const region = state.region || 'All';
  let rows = STATES.filter((s) => (region === 'All' || s.region === region) && (!q || s.name.toLowerCase().includes(q) || s.capital.toLowerCase().includes(q)));
  if (state.sort === 'name') rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
  else rows = [...rows].sort((a, b) => b.pop - a.pop);
  const sel = state.selected ? STATES.find((s) => s.name === state.selected) : null;
  return `
  <h1>States</h1>
  <p class="lede">The 20 largest states hold most of the country. California alone is
  39.43 million people — more than Canada. Search, filter by region, sort, or tap
  a row for that state's details.</p>
  <section class="panel"><div class="controls">
    <label>Search <input type="search" id="state-search" placeholder="State or capital…" value="${esc(state.q || '')}" aria-label="Search states"></label>
    <label>Region <select id="region-select" aria-label="Filter by region">
      ${['All', 'Northeast', 'South', 'Midwest', 'West'].map((r) => `<option ${r === region ? 'selected' : ''}>${r}</option>`).join('')}
    </select></label>
    <div class="toggle" role="group" aria-label="Sort states">
      <button type="button" data-action="sort" data-sort="pop" class="${state.sort !== 'name' ? 'on' : ''}">Largest first</button>
      <button type="button" data-action="sort" data-sort="name" class="${state.sort === 'name' ? 'on' : ''}">A–Z</button>
    </div>
  </div>
  ${sel ? `<div class="detail" role="status"><strong>${sel.name}</strong> — capital ${sel.capital}, ${sel.region} region. Population ${fmt(sel.pop, 2)}m (rank ${STATES.indexOf(sel) + 1} of 50), ${fmt((sel.pop / 340.1) * 100, 1)}% of the United States. <button type="button" data-action="clear-state">Clear</button></div>` : '<p class="hint">Tap any row to see that state.</p>'}
  <p class="count">${rows.length} state${rows.length === 1 ? '' : 's'} shown of the 20 largest.</p>
  <table><thead><tr><th>Rank</th><th>State</th><th>Capital</th><th>Region</th><th>Population</th><th>Share</th></tr></thead>
  <tbody>${rows.map((s) => `<tr data-action="pick-state" data-state="${s.name}" tabindex="0"><td>${STATES.indexOf(s) + 1}</td><td>${s.name}</td><td>${s.capital}</td><td>${s.region}</td><td>${fmt(s.pop, 2)}m</td><td>${fmt((s.pop / 340.1) * 100, 1)}%</td></tr>`).join('') || '<tr><td colspan="6">No state matches that search.</td></tr>'}</tbody></table>
  ${sourceLine('U.S. Census Bureau, Vintage 2024 population estimates, 1 July 2024. Ranks are among all 50 states.')}</section>`;
}

export function sourcesPage() {
  return `
  <h1>Sources and methods</h1>
  <p class="lede">Every figure on this site comes from one of the official sources below.
  Figures are shown as published; this site adds no estimates of its own. Where
  a source later revises a figure, the latest vintage is used.</p>
  <section class="panel"><h2>Where the numbers come from</h2>
  <table><thead><tr><th>Source</th><th>What it supplies</th><th>Site</th></tr></thead>
  <tbody>${SOURCES.map((s) => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.url}</td></tr>`).join('')}</tbody></table></section>
  <section class="panel"><h2>How to cite this site</h2>
  <p>“Statbook USA, United States national statistics, figures as published by the
  World Bank, BEA, BLS and U.S. Census Bureau, accessed 2026.” Each page names its
  own source and year next to the figure, so a citation can point at the page, not
  just at the site.</p>
  <h2>Methods in one paragraph</h2>
  <p>GDP and growth are the World Bank's WDI series, which republish BEA national
  accounts; population is the Census Bureau's July 1 estimates; unemployment and
  prices are BLS annual averages; life expectancy is NCHS. Shares are computed
  from the published totals shown on the same page and rounded to one decimal.
  The site is static files: it makes no network request, stores nothing, and
  works offline from its own files on a desktop or a phone.</p></section>`;
}

export const PAGES = {
  '/': overview,
  '/population': populationPage,
  '/economy': economyPage,
  '/labour': labourPage,
  '/prices': pricesPage,
  '/health': healthPage,
  '/states': statesPage,
  '/sources': sourcesPage,
};

export const NAV = [
  ['/', 'Overview'],
  ['/population', 'Population'],
  ['/economy', 'Economy'],
  ['/labour', 'Jobs & pay'],
  ['/prices', 'Prices'],
  ['/health', 'Health'],
  ['/states', 'States'],
  ['/sources', 'Sources'],
];
