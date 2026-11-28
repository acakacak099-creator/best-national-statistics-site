// View renderers for NusaStat. Each function returns the HTML for one page;
// main.js wires the controls after the HTML is in the document.
import { KPIS, SERIES, ECONOMY, PEOPLE, PROVINCES, RELEASES, SOURCES, META } from "./data.js";
import { barChart, lineChart, shareBars } from "./charts.js";

function kpiCards() {
  return `<section class="kpis" aria-label="Key indicators">` + KPIS.map((k) => `
    <article class="kpi">
      <p class="kpi-label">${k.label}</p>
      <p class="kpi-value">${k.value}</p>
      <p class="kpi-note">${k.note}</p>
      <p class="kpi-src">${k.source}</p>
    </article>`).join("") + `</section>`;
}

function srcLine(text) {
  return `<p class="src">Source: ${text}</p>`;
}

export function overviewView() {
  return `
  <section class="hero">
    <p class="eyebrow">Indonesia &middot; Updated ${META.updated}</p>
    <h1>Indonesia in numbers.</h1>
    <p class="lede">The country's population, economy, prices, jobs and wellbeing — every figure checked against the official release it came from, with the source and year printed beside it.</p>
    <div class="hero-links">
      <a class="btn" href="#/economy">Explore the economy &rarr;</a>
      <a class="btn ghost" href="#/people">People &amp; provinces &rarr;</a>
    </div>
  </section>
  ${kpiCards()}
  <section class="grid2">
    <article class="card">
      <h2>Growth has held above 5%</h2>
      <p>Real GDP grew 5.11% in 2025, up from 5.03% in 2024, and 5.47% year on year in the third quarter of 2026.</p>
      ${barChart(SERIES.gdpGrowth, { unit: "%" })}
      ${srcLine("BPS, Economic Growth releases, 2025–2026.")}
    </article>
    <article class="card">
      <h2>A nation of 284 million</h2>
      <p>Indonesia's population rose from 88.7 million in 1960 to 284.4 million in 2025 — the world's fourth largest.</p>
      ${barChart(SERIES.population, { unit: "m", color: "#155e75" })}
      ${srcLine("BPS, census counts and mid-year population projection 2025.")}
    </article>
  </section>
  <section class="card">
    <h2>Latest releases</h2>
    <ul class="releases">${RELEASES.map((r) => `<li><span class="rel-date">${r.date}</span><span>${r.title}</span><span class="muted">${r.source}</span></li>`).join("")}</ul>
    <p class="muted">Figures on this site are the latest published at the time of writing; older annual series stay on their own pages.</p>
  </section>`;
}

export function economyView() {
  return `
  <section class="pagehead">
    <h1>The economy</h1>
    <p class="lede">Growth, prices and trade — the numbers that move first, with the release behind each one.</p>
  </section>
  <section class="grid2">
    <article class="card">
      <h2>Gross domestic product</h2>
      <dl class="facts">
        <div><dt>2025, current prices</dt><dd>${ECONOMY.gdp2025.nominal}</dd></div>
        <div><dt>Growth 2025</dt><dd>${ECONOMY.gdp2025.growth} (2024: ${ECONOMY.gdp2024.growth})</dd></div>
        <div><dt>GDP per person</dt><dd>${ECONOMY.gdp2025.perCapita}</dd></div>
        <div><dt>Latest quarter</dt><dd>${ECONOMY.latestQuarter.label}: ${ECONOMY.latestQuarter.growth} — ${ECONOMY.latestQuarter.janSep}</dd></div>
      </dl>
      <div class="toggle" role="group" aria-label="Chart metric">
        <button class="toggle-btn active" data-metric="growth">Growth %</button>
        <button class="toggle-btn" data-metric="nominal">Nominal GDP (IDR tn)</button>
      </div>
      <div id="gdp-chart">${barChart(SERIES.gdpGrowth, { unit: "%" })}</div>
      ${srcLine(ECONOMY.gdp2025.source + "; " + ECONOMY.latestQuarter.source + ".")}
    </article>
    <article class="card">
      <h2>Prices: inflation is inside target</h2>
      <dl class="facts">
        <div><dt>October 2026</dt><dd>${ECONOMY.inflation.oct2026} year on year</dd></div>
        <div><dt>September 2026</dt><dd>${ECONOMY.inflation.sep2026} year on year</dd></div>
        <div><dt>Core inflation</dt><dd>${ECONOMY.inflation.core} year on year</dd></div>
        <div><dt>Target band</dt><dd>${ECONOMY.inflation.target}</dd></div>
      </dl>
      ${lineChart(SERIES.inflation, { unit: "%", color: "#b45309" })}
      ${srcLine(ECONOMY.inflation.source + ". Annual average CPI inflation, 2021–2025.")}
    </article>
  </section>
  <section class="card">
    <h2>Trade: a record export year</h2>
    <div class="trade">
      <div><p class="kpi-label">Exports 2025</p><p class="big">${ECONOMY.trade.exports}</p><p class="muted">${ECONOMY.trade.exportsGrowth}</p></div>
      <div><p class="kpi-label">Imports 2025</p><p class="big">${ECONOMY.trade.imports}</p><p class="muted">${ECONOMY.trade.importsGrowth}</p></div>
      <div><p class="kpi-label">Trade surplus 2025</p><p class="big">${ECONOMY.trade.surplus}</p><p class="muted">${ECONOMY.trade.streak}</p></div>
    </div>
    <p>Non-oil and gas exports reached ${ECONOMY.trade.nonOilExports}. ${ECONOMY.trade.topExports}.</p>
    <p>Foreign exchange reserves stood at ${ECONOMY.reserves.value} in ${ECONOMY.reserves.when}.</p>
    ${srcLine(ECONOMY.trade.source + "; reserves: " + ECONOMY.reserves.source + ".")}
  </section>`;
}

export function peopleView() {
  return `
  <section class="pagehead">
    <h1>People</h1>
    <p class="lede">Who lives here, how they live, and whether life is getting better — in the official counts.</p>
  </section>
  <section class="grid2">
    <article class="card">
      <h2>Population: 284.44 million</h2>
      <p>${PEOPLE.population2025.note}. Growth runs at ${PEOPLE.population2025.growth} a year, and ${PEOPLE.javaShare.value} of Indonesians live on Java.</p>
      ${shareBars(PEOPLE.age)}
      <p class="muted">The two shares overlap — people aged 60–64 sit in both groups — so they are shown as separate bars, not as parts of one whole. Fertility is ${PEOPLE.fertility.value} children per woman.</p>
      ${srcLine(PEOPLE.population2025.source + "; " + PEOPLE.javaShare.source + "; " + PEOPLE.fertility.source + ".")}
    </article>
    <article class="card">
      <h2>Poverty keeps falling</h2>
      <dl class="facts">
        <div><dt>March 2026</dt><dd>${PEOPLE.poverty.mar2026} — ${PEOPLE.poverty.people} people</dd></div>
        <div><dt>Change in a year</dt><dd>${PEOPLE.poverty.change}</dd></div>
        <div><dt>Extreme poverty</dt><dd>${PEOPLE.poverty.extreme}</dd></div>
      </dl>
      ${barChart(SERIES.poverty, { unit: "%", color: "#155e75" })}
      ${srcLine(PEOPLE.poverty.source + ". Poverty rate, 2021–2025.")}
    </article>
  </section>
  <section class="grid2">
    <article class="card">
      <h2>Jobs: unemployment under 5%</h2>
      <p>Open unemployment was ${PEOPLE.unemployment.feb2026} in February 2026 — ${PEOPLE.unemployment.note}.</p>
      ${lineChart(SERIES.unemployment, { unit: "%" })}
      ${srcLine(PEOPLE.unemployment.source + ". Open unemployment rate, 2021–2025.")}
    </article>
    <article class="card">
      <h2>Human development: 76.59</h2>
      <dl class="facts">
        <div><dt>HDI 2026</dt><dd>${PEOPLE.hdi.value2026} (${PEOPLE.hdi.change})</dd></div>
        <div><dt>Life expectancy</dt><dd>${PEOPLE.hdi.life} at birth</dd></div>
        <div><dt>Schooling</dt><dd>${PEOPLE.hdi.expectedSchool} expected, ${PEOPLE.hdi.meanSchool} mean years</dd></div>
        <div><dt>Spending per person</dt><dd>${PEOPLE.hdi.spending} a year</dd></div>
        <div><dt>Widest gap</dt><dd>${PEOPLE.hdi.top}; ${PEOPLE.hdi.bottom}</dd></div>
      </dl>
      ${barChart(SERIES.hdi, { unit: "", color: "#0f766e" })}
      ${srcLine(PEOPLE.hdi.source + ".")}
    </article>
  </section>`;
}

export function provincesView() {
  return `
  <section class="pagehead">
    <h1>Provinces</h1>
    <p class="lede">Indonesia has 38 provinces. These are the ten largest by population, mid-2025 — search them, sort them, tap one for its details.</p>
  </section>
  <section class="card">
    <div class="controls">
      <label class="search">Search provinces
        <input id="prov-q" type="search" placeholder="Type a province, capital or island…" autocomplete="off">
      </label>
      <button class="btn small" id="dl-csv">Download table (CSV)</button>
    </div>
    <div class="table-wrap">
      <table id="prov-table">
        <thead><tr>
          <th><button class="sort" data-key="name">Province</button></th>
          <th><button class="sort" data-key="capital">Capital</button></th>
          <th><button class="sort" data-key="island">Island</button></th>
          <th class="num"><button class="sort" data-key="pop">Population (m)</button></th>
          <th class="num"><button class="sort" data-key="density">Density /km&sup2;</button></th>
        </tr></thead>
        <tbody id="prov-body"></tbody>
      </table>
    </div>
    <p id="prov-count" class="muted" aria-live="polite"></p>
    <div id="prov-detail" class="detail" hidden></div>
    ${srcLine("BPS, provincial population tables, mid-2025. Populations are mid-year counts; density is people per square kilometre.")}
  </section>`;
}

export function sourcesView() {
  return `
  <section class="pagehead">
    <h1>Sources &amp; method</h1>
    <p class="lede">Every figure on this site comes from the official release named beside it. Nothing here is estimated by this site, and no figure is copied from another statistics site.</p>
  </section>
  <section class="card">
    <h2>Figure by figure</h2>
    <ul class="sources">${SOURCES.map((s) => `<li><strong>${s.figure}</strong><span>${s.source}</span></li>`).join("")}</ul>
  </section>
  <section class="card">
    <h2>How to read this site</h2>
    <ul class="bullets">
      <li><strong>Growth rates</strong> are year-on-year changes unless marked c-to-c (cumulative to the same period last year).</li>
      <li><strong>GDP</strong> is at current market prices unless marked constant (2010) prices.</li>
      <li><strong>Population</strong> figures are BPS mid-year projections or the SUPAS 2025 survey count — the label on each figure says which.</li>
      <li><strong>Provincial populations</strong> are mid-2025 counts; the full country has 38 provinces and this table shows the ten largest.</li>
      <li><strong>Money</strong> is in rupiah (IDR) or US dollars (USD) as printed; per-person GDP uses the year's average exchange rate.</li>
    </ul>
  </section>
  <section class="card">
    <h2>About NusaStat</h2>
    <p>NusaStat is an independent, original site built for the make.fun national statistics bounty. It is not affiliated with BPS — Statistics Indonesia, Bank Indonesia, or any government body; those institutions are cited only as the sources of the figures, as any statistics site must. All words, design and charts on this site are its own.</p>
    <p class="muted">Built November 2026. Figures are the latest published at the time of writing.</p>
  </section>`;
}
