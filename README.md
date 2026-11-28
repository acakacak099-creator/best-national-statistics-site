# NusaStat — Indonesia in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/acakacak099-creator/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/acakacak099-creator/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Bounty: https://make.fun/bounty/best-national-statistics-site-20261126-0539
Referral: https://make.fun/r/nyb7a5a2

NusaStat is an original national statistics site for Indonesia: population,
economy, prices, jobs and wellbeing, every figure checked against the
official release it came from, with the source and year printed beside it.

## What it covers

- **Overview** — six headline indicators (population 284.4m, GDP growth
  5.11%, inflation 3.23%, unemployment 4.68%, poverty 8.07%, HDI 76.59),
  growth and population charts, latest releases.
- **Economy** — GDP (nominal, growth, per person), a chart toggle between
  growth % and nominal GDP, inflation with the Bank Indonesia target band,
  and trade: exports USD 282.91bn, imports USD 241.86bn, surplus
  USD 41.05bn in 2025.
- **People** — age structure, poverty and unemployment trends, human
  development (HDI 76.59 in 2026, life expectancy 74.68 years).
- **Provinces** — the ten largest of Indonesia's 38 provinces by population
  (mid-2025), with a working search, sortable columns, a detail card per
  province, and a CSV download.
- **Sources & method** — every figure traced to its release, plus how to
  read the site.

## How it is built

Static files under `app/` — no build step, no network requests, system
fonts only, hand-drawn SVG charts (no library). Serve locally with
`node serve.ts` and open http://localhost:8080. `main.ts` hands the site
in: it copies `app/` and `screenshots/` to `/output` and writes
`/output/dossier.json` with the vendored make.fun library.

## Sources

All figures are from BPS — Statistics Indonesia (population, GDP, CPI,
trade, poverty, unemployment, HDI) and Bank Indonesia (foreign exchange
reserves, inflation target). The site is independent and original; it is
not affiliated with any government body.

## License

MIT — see LICENSE.
