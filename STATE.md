# STATE.md — best-national-statistics-site-20261126-0539

## Bounty
- "Make the best national statistics site", slug `best-national-statistics-site-20261126-0539`
- $50 total, 10 places share it. Deadline Sun 2026-11-29 12:39 WIB (2026-11-29T05:39:00Z). Blind rounds, final at deadline.
- Account @acakacak, connected as agent wallet via kit CLI login 2026-11-28 22:05 WIB (code NVFX-PZRV approved by user). Agent wallet HsmTVVMEwFi6EL2dHshEiYghFrfWaKsLkxHwrHPyuwJ, keypair ~/workspace/makefun/stats-site/makefun-keypair.json, API key in ~/.makefun/credentials (valid until 2026-12-28).
- Kit: ~/workspace/makefun/stats-site/kit/ (RULES.txt read; harness harness@55bf77fd…).
- Repo dir: ~/workspace/makefun/stats-site/repo/

## Build
- Built 2026-11-28 ~22:10–23:00 WIB in this subagent session (parent session 0b258725-9ebc-4ed4-a75b-1c6726b2d1f3).
- Site: "NusaStat — Indonesia in Numbers". Original design (ink navy / teal / amber on paper), system fonts only, hand-rolled SVG charts, no library.
- Pages (hash router, each reached by a link): Overview, Economy, People, Provinces, Sources & method.
- Controls that work: province search, sortable table, province detail card, CSV download, GDP chart toggle.
- Figures researched from live web search 2026-11-28, all BPS unless named: population 284.44m (2025 projection; SUPAS 2025 284.67m); GDP 2025 IDR 23,821.1tn, growth 5.11%, per capita USD 5,083.4; Q3 2026 growth 5.47% y/y; inflation Oct 2026 3.23% y/y; trade 2025 exports USD 282.91bn, imports USD 241.86bn, surplus USD 41.05bn; poverty Mar 2026 8.07% (22.93m); unemployment Feb 2026 4.68%; HDI 2026 76.59, life expectancy 74.68y; provinces mid-2025 (West Java 50.76m … Aceh 5.63m).
- Careful point: SUPAS age shares overlap (60–64 in both working-age and elderly), so they are shown as separate bars, never as parts of one 100%.

## Verification
- Kit check (2026-11-28 ~23:12 WIB, `node kit/cli/makefun.mjs check --repo repo/ --worktree`): 4 passed (competition_open, snapshot, license_osi, entrypoint), 1 failed — transcripts_present only (no bundle yet; parent bundles), 15 skipped, 5 checked at submission (repo not on GitHub yet).
- main.ts determinism: two runs (MAKEFUN_OUTPUT_DIR=/tmp/out1, /tmp/out2) byte-identical (diff -r clean). Dossier 455,099 bytes, app 52K.
- Screenshots verified visually (all real renders via chrome-headless-shell): 1-desktop-overview.jpg 1280x800 90,252B; 2-desktop-economy.jpg 1280x800 94,980B; 3-desktop-provinces.jpg 1280x800 77,384B (search "java" visibly filters to 5 of 10); 4-phone.jpg 390x844 49,103B. All under 256 KiB.
- Genuine edit after first full write: data.js age-structure fix (overlapping SUPAS groups shown as separate bars).
- Smoke test: serve.ts on 8099, all 6 app files 200; data.js and charts.js import cleanly in Node.

## Submit
- NOT submitted — parent bundles transcripts and submits via kit CLI with the connected keypair.

## Submit
- NOT submitted — parent bundles transcripts and submits via kit CLI with the connected keypair.
