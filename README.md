# national-statistics-site-usa

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/yu489210-design/national-statistics-site-usa/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/yu489210-design/national-statistics-site-usa/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Statbook USA — a national statistics site for the United States: population, economy, jobs and pay, prices, health, education and the 20 largest states. Every figure carries its source and year (World Bank WDI, BEA, BLS, U.S. Census Bureau, NCHS/CDC, CMS, NCES). It is static files only — no build step, no framework, no network request — and works on a desktop and on a phone from its own files.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Node.js 22.18 or later. No dependencies to install.

## What's inside

- `app/index.html` — the single page shell
- `app/main.js` — hash router and all interactions (year picker, chart toggle, state search/filter/sort, row details)
- `app/views.js` — one renderer per section: Overview, Population, Economy, Jobs & pay, Prices, Health, States, Sources
- `app/data.js` — the figures, each with source and year
- `app/charts.js` — hand-drawn SVG line/bar/pyramid charts, no library
- `app/format.js` — number formatting
- `app/style.css` — the whole design, system fonts only
- `main.ts` — copies `app/` and `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — real renders of the site in a browser (desktop + phone)

See `STRATEGY.md` for the design choices and `REPORT.md` for the publisher analysis, data notes and checks.

---

<sub>Entered on [make.fun](https://make.fun/?ref=swift-panda-29-5868&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
