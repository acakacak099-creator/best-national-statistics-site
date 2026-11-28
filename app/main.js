// NusaStat router and controls. Hash routes: #/ (overview), #/economy,
// #/people, #/provinces, #/sources. Every control on every page works:
// the province search, the sortable table, the province detail card, the
// CSV download and the GDP chart toggle.
import { overviewView, economyView, peopleView, provincesView, sourcesView } from "./views.js";
import { PROVINCES, SERIES } from "./data.js";
import { barChart } from "./charts.js";

const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll("nav a")];

const ROUTES = {
  "/": overviewView,
  "/economy": economyView,
  "/people": peopleView,
  "/provinces": provincesView,
  "/sources": sourcesView,
};

function route() {
  const path = location.hash.replace(/^#/, "") || "/";
  const view = ROUTES[path] || overviewView;
  app.innerHTML = view();
  navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + path));
  if (path === "/economy") wireEconomy();
  if (path === "/provinces") wireProvinces();
  window.__shotReady = true;
  window.scrollTo(0, 0);
}

function wireEconomy() {
  const chart = document.getElementById("gdp-chart");
  const buttons = [...document.querySelectorAll(".toggle-btn")];
  buttons.forEach((b) => b.addEventListener("click", () => {
    buttons.forEach((x) => x.classList.toggle("active", x === b));
    if (b.dataset.metric === "nominal") {
      chart.innerHTML = barChart(SERIES.gdpNominal, { unit: "", color: "#155e75" });
    } else {
      chart.innerHTML = barChart(SERIES.gdpGrowth, { unit: "%" });
    }
  }));
}

function provinceRows(rows) {
  return rows.map((p) => `<tr data-name="${p.name}">
    <td><button class="rowlink" data-name="${p.name}">${p.name}</button></td>
    <td>${p.capital}</td><td>${p.island}</td>
    <td class="num">${p.pop.toFixed(2)}</td>
    <td class="num">${p.density.toLocaleString("en-US")}</td>
  </tr>`).join("");
}

function wireProvinces() {
  const body = document.getElementById("prov-body");
  const count = document.getElementById("prov-count");
  const detail = document.getElementById("prov-detail");
  const q = document.getElementById("prov-q");
  let rows = [...PROVINCES];
  let sortKey = "pop";
  let sortDir = -1;

  function render() {
    const term = q.value.trim().toLowerCase();
    let list = rows.filter((p) =>
      !term || p.name.toLowerCase().includes(term) || p.capital.toLowerCase().includes(term) || p.island.toLowerCase().includes(term));
    list = [...list].sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      return (typeof av === "string" ? av.localeCompare(bv) : av - bv) * sortDir;
    });
    body.innerHTML = list.length ? provinceRows(list)
      : `<tr><td colspan="5">No province matches “${q.value.trim()}”. Try another name.</td></tr>`;
    count.textContent = `Showing ${list.length} of ${PROVINCES.length} provinces in this table.`;
    body.querySelectorAll(".rowlink").forEach((b) => b.addEventListener("click", () => showDetail(b.dataset.name)));
  }

  function showDetail(name) {
    const p = PROVINCES.find((x) => x.name === name);
    if (!p) return;
    const share = ((p.pop / 284.44) * 100).toFixed(1);
    detail.hidden = false;
    detail.innerHTML = `<h3>${p.name}</h3>
      <p>Capital <strong>${p.capital}</strong>, on ${p.island}. Population <strong>${p.pop.toFixed(2)} million</strong> in mid-2025 — ${share}% of Indonesia — with a density of <strong>${p.density.toLocaleString("en-US")} people per km&sup2;</strong>. It ranks <strong>#${PROVINCES.findIndex((x) => x.name === name) + 1}</strong> of the 38 provinces by population.</p>
      <p class="muted">Source: BPS, provincial population tables, mid-2025.</p>`;
    detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  document.querySelectorAll(".sort").forEach((b) => b.addEventListener("click", () => {
    if (sortKey === b.dataset.key) sortDir *= -1;
    else { sortKey = b.dataset.key; sortDir = b.dataset.key === "pop" || b.dataset.key === "density" ? -1 : 1; }
    render();
  }));
  q.addEventListener("input", render);
  document.getElementById("dl-csv").addEventListener("click", () => {
    const head = "Province,Capital,Island,Population (million),Density per km2\n";
    const lines = PROVINCES.map((p) => `${p.name},${p.capital},${p.island},${p.pop},${p.density}`).join("\n");
    const blob = new Blob([head + lines + "\n"], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "nusastat-provinces-2025.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  });
  render();
}

window.addEventListener("hashchange", route);
route();
