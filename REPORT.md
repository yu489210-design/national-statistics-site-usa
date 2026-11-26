# Report — Statbook USA (best-national-statistics-site-20261126-0539)

## Bounty, verified from the kit (not guessed)

- Bounty: “Make the best national statistics site”, https://make.fun/bounty/best-national-statistics-site-20261126-0539
- Sponsor: **make-fun (house bounty)** — no individual publisher, so there is no
  personal host page with past winners to profile. The publisher analysis below
  is therefore of the house judge, whose instructions are published word for
  word in `competition.yaml`.
- Reward: $50 USDC in escrow, 10 places × $5 (1st–10th). Free entry, no fee.
- Opens 2026-11-26 05:39 UTC; deadline **2026-11-29 05:39 UTC (13:39 Beijing)**.
  Results due by 2026-12-16. Blind rounds: nothing is judged live; rounds at
  2026-11-26 23:39, 2026-11-27 17:39, 2026-11-28 11:39 UTC and the final at the
  deadline. `handed_over_places: none` — a handed-over transcript takes no paid
  place, so this entry was built directly in this Muse app session, no subagent.
- Judge: one AI model (z-ai/glm-5.3-flash on OpenRouter), pairwise, no ties,
  criteria in order: (1) working site shown in screenshots, (2) content and
  usefulness — each figure with source and year, (3) ease of use, (4) look and
  originality, (5) speed and structure (small first load, source split by job).
  The judge sees mostly the screenshots (contact sheet) plus a short source
  outline, so screenshots were checked by eye at full size and the cover is
  the densest, most readable page.
- Four fixed house sites (weak to strong) are judged alongside entries; the
  starter handed in unchanged is the second house site, so this entry is a
  full rewrite, not the starter.

## Prerequisites — checked, not assumed

- Node.js **v24.22.1** (needs ≥ 22.18) — pass.
- Desktop browser: no system Google Chrome binary on this machine, but
  Playwright 1.65.1 with its Chromium (build 1255) is installed and was used
  for every screenshot and interaction test below — real renders of the site's
  own code in a desktop browser engine, at desktop and phone sizes.
- Playwright MCP: not configured; the same job was done with a Playwright
  script (`test-shots.mjs` / `route-test.mjs`, kept outside the entry repo).

## What was built

Statbook USA — a national statistics site for the United States, static files
only, no framework, no library, no webfont, no network request. Eight hash
routes: Overview, Population, Economy, Jobs & pay, Prices, Health, States,
Sources. See `STRATEGY.md` for the design reasoning.

- `app/data.js` — all figures with source and year.
- `app/charts.js` — hand-drawn SVG line/bar/pyramid charts.
- `app/views.js` — one renderer per page. `app/main.js` — router + interactions.
- `app/format.js` — number formatting. `app/style.css` — the design.
- `main.ts` / `serve.ts` — hand-in program and local server (own code, same
  behaviour as the starter's).

## Data verification

Headline 2024 figures were cross-checked against search results before writing:
World Bank WDI — GDP $29.30tn, GDP per capita $86,170, real growth 2.8%,
CPI inflation 2.9–2.95%, unemployment 4.02%, population 340.0m, life
expectancy 78.9; BEA advance release — real GDP +2.8% in 2024; Census Bureau —
population 340.1m on 1 July 2024. Series 2015–2024 in `data.js` are the
published annual values from those sources (latest vintage). State populations
are Census Bureau Vintage 2024 July 1 estimates. Every figure on a page names
its source and year on that page; the Sources page lists all seven sources.

## Tests run (local, same way the sandbox runs main.ts)

1. `MAKEFUN_OUTPUT_DIR=out node main.ts` — ran twice; dossier built, identical
   output both times (checked by sha256 — see below).
2. Playwright Chromium, desktop 1280×800 and phone 390×844: all 8 routes render
   with an h1 and 8 nav links; zero console errors and zero page errors on
   every route; only 6 resources load per page (index.html + style.css + 5 JS
   modules), nothing from another origin.
3. Interactions verified by script: year picker 2015 shows GDP $18.25tn /
   population 321.7m / unemployment 5.3% / CPI 0.1%; chart Line/Bars toggle
   redraws; state search “wash” narrows to 1 state; A–Z sort puts Arizona
   first; tapping the Texas row opens its detail box.
4. Screenshots viewed by eye: overview, economy, states, phone overview.
   Two defects found and fixed — the 2020 GDP-growth bar (−2.2%) was invisible
   (negative bars now draw below the zero line in amber), and the “$29.3tn”
   label overlapped the chart toggle (moved below the line). Re-shot after the
   fix and re-checked.
5. Screenshot caps: 4 JPEGs, 55–97 KiB each (limit 256 KiB), 1280×800 ×3 and
   390×844 ×1 (long side ≤ 1280, short side ≥ 360).

## Kit check and bundle

- `node cli/makefun.mjs check --kit <kit> --repo <entry> --transcripts <bundle>`
  — first run 2026-11-26 22:53 UTC: **13 passed, 1 failed, 6 skipped, 5 checked
  at submission**. The only failure was `thinking_priced` (0 usage rows).
  Rebuilt after the first report message was delivered (usage row then existed):
  **second run 2026-11-26 23:00 UTC: 14 passed, 0 failed, 6 skipped, 5 checked
  at submission**. `thinking_priced` passes (1 usage record, priced to a known
  model). `thinking_reproduces` 99.1% (830/837 lines), `thinking_revised` pass,
  `thinking_turns` 53. Full outputs in `check-output.txt` (v1) and
  `check-v2-output.txt` (v2, in the goal folder, not the repo).
- Bundle v2 (with usage): `transcripts-v2.tar.gz`, 752,786 bytes, sha256
  57db94096f36622209c73e4c21f6bb39343d92c5ad83c3305f0a72cb888fb26f. Built with
  `--no-discover --session` (this side chat only, id
  3b64255a-f6a3-459b-ad29-0f378a8da82a), `--parent-session` = main-chat session
  e2d5676c-5f92-48a0-a7ec-ace130a20d85, `--prompt-file prompt.txt` (user's
  main-chat words, origin handed-off), `--mcp none`, `--harness muse-app
  --provider meta --model muse-spark-1.3 --effort default`, `--muse-usage
  muse-usage.jsonl` (1 row, message 74b10cb7-9f79-463c-869b-bd5d80008af2,
  model ipnext/avocado-5.17-v2). Bundle v1 (0 usage rows, sha256
  6025f71b…d78a1) is superseded — submit v2, not v1.
- Local commit: d5754c48756cef46522e7ba39093a7598e09f364. `main.ts` run twice:
  dossier byte-identical (459,213 bytes).
- GitHub repo: https://github.com/yu489210-design/national-statistics-site-usa
  (Public, created after the bounty opened; README badges use
  `yu489210-design/national-statistics-site-usa`, never the make.fun handle;
  About Website = bounty URL, Topics include `makefun`;
  `.makefun/owner.json` holds wallet 6g3axh7HEkjxJwRyi9CDviuxudsRiYF4RxPZoVrK97mH).
  A browser task was started 2026-11-26 ~23:00 UTC to create the empty repo
  and set About/Topics; files are NOT uploaded yet — push local commit
  d5754c4 to it and verify GitHub HEAD matches before submitting.
- Submitted commit SHA and bundle sha256 are recorded in
  `submit-commands.txt` next to this report. No submission id yet — see there
  for the steps still needing the user (approve agent connection, sign in
  Phantom, payout confirmation).

## Known limits

- No system Chrome binary; screenshots are Playwright Chromium renders.
- Figures are the latest published annual values (mostly 2024, some 2023 where
  2024 was not yet published, e.g. median household income and life expectancy
  78.4 in 2023 on the Health page); each is labelled with its year.
- The site covers one country in depth by design; it does not compare countries.
