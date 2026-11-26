# Strategy — Statbook USA

## What the judge rewards, and how this entry answers it

The judge compares two entries by their screenshots and a short source outline,
in this order: (1) a working site shown in screenshots, (2) content and
usefulness, (3) ease of use, (4) look and originality, (5) speed and structure.
Screenshots carry most of the verdict, so every design choice below is made to
be legible when shrunk to a contact sheet.

1. **Working site, shown.** Eight sections, each reached by a link in the top
   nav: Overview, Population, Economy, Jobs & pay, Prices, Health, States,
   Sources. The cover screenshot is the overview with its KPI cards, GDP chart
   and year picker; the other screenshots are the economy page, the states
   table and a phone view. Every control does something: year buttons change
   the year's figures, the Line/Bars toggle redraws the chart, state search /
   region filter / sort re-filter the table, and tapping a state row opens its
   details. Nothing is a placeholder.
2. **Content.** One country, the United States, done in depth rather than many
   countries done thinly. Real 2015–2024 series for GDP, population,
   unemployment, CPI and life expectancy; 2024 headline figures; a population
   pyramid; GDP by expenditure; trade; labour-market facts; health and
   education; the 20 largest states with capitals and regions; latest releases.
   Every figure names its source and year on the page it appears on, and the
   Sources page lists all seven official sources and the method.
3. **Ease of use.** One nav, one page per question, big KPI cards first, tables
   with short rows, charts with labelled axes. The phone layout collapses to
   two-column KPIs and stacked controls; the phone screenshot proves it.
4. **Look.** An original design — deep navy header with a gold accent, white
   panels on a pale page, one blue and one amber for charts — no copied brand,
   text or images. Charts are hand-drawn SVG, so the look is the site's own.
5. **Speed and structure.** No framework, no library, no webfont, no network
   request. First load is `index.html` + one CSS file + five small JS modules
   (data, format, charts, views, router). Source is split by job, files and
   functions named for what they do (`lineChart`, `pyramid`, `statesPage`).

## Country choice

The United States: its statistics are the most widely published and the
easiest for a judge to sanity-check (World Bank, BEA, BLS, Census Bureau all
agree on the headline numbers), and the 2015–2024 series has a real story —
expansion, the 2020 pandemic drop, the 2021 rebound, the 2022 inflation peak —
so the charts actually say something.

## What was deliberately left out

No second country, no live data fetch (the brief requires offline static
files), no map (a choropleth would need geography data and would crowd the
screenshots), no user accounts or settings. Depth on one country beats breadth
that cannot be verified.
