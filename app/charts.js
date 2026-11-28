// Small SVG chart renderers. No library: each function takes data and
// returns an SVG string, so the pages stay fast and the first load small.

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Vertical bar chart. `series` is [{year, value}], `unit` is the axis unit.
export function barChart(series, { width = 640, height = 260, unit = "%", color = "#0f766e", highlight = "#d97706" } = {}) {
  const padL = 44, padB = 28, padT = 14, padR = 10;
  const max = Math.max(...series.map((d) => d.value)) * 1.12;
  const min = Math.min(0, ...series.map((d) => d.value));
  const iw = width - padL - padR, ih = height - padT - padB;
  const bw = iw / series.length;
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart" class="chart">`;
  // gridlines at 0, 25, 50, 75, 100% of max
  for (let f = 0; f <= 4; f++) {
    const v = min + ((max - min) * f) / 4;
    const yy = y(v);
    out += `<line x1="${padL}" y1="${yy}" x2="${width - padR}" y2="${yy}" class="grid"/>`;
    out += `<text x="${padL - 6}" y="${yy + 4}" class="axis" text-anchor="end">${v.toFixed(v < 10 ? 1 : 0)}${unit}</text>`;
  }
  series.forEach((d, i) => {
    const x = padL + i * bw + bw * 0.18;
    const w = bw * 0.64;
    const last = i === series.length - 1;
    out += `<rect x="${x.toFixed(1)}" y="${y(d.value).toFixed(1)}" width="${w.toFixed(1)}" height="${(y(min) - y(d.value)).toFixed(1)}" rx="4" fill="${last ? highlight : color}"/>`;
    out += `<text x="${(x + w / 2).toFixed(1)}" y="${(y(d.value) - 6).toFixed(1)}" class="barval" text-anchor="middle">${d.value.toFixed(2)}${unit}</text>`;
    out += `<text x="${(x + w / 2).toFixed(1)}" y="${height - 8}" class="axis" text-anchor="middle">${esc(d.year)}</text>`;
  });
  return out + "</svg>";
}

// Line chart with dots. `series` is [{year, value}].
export function lineChart(series, { width = 640, height = 260, unit = "%", color = "#0f766e", fill = true } = {}) {
  const padL = 44, padB = 28, padT = 16, padR = 14;
  const vals = series.map((d) => d.value);
  const max = Math.max(...vals) * 1.08;
  const min = Math.min(...vals) * 0.92;
  const iw = width - padL - padR, ih = height - padT - padB;
  const x = (i) => padL + (i / (series.length - 1)) * iw;
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  const pts = series.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(" ");
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart" class="chart">`;
  for (let f = 0; f <= 3; f++) {
    const v = min + ((max - min) * f) / 3;
    const yy = y(v);
    out += `<line x1="${padL}" y1="${yy}" x2="${width - padR}" y2="${yy}" class="grid"/>`;
    out += `<text x="${padL - 6}" y="${yy + 4}" class="axis" text-anchor="end">${v.toFixed(1)}${unit}</text>`;
  }
  if (fill) out += `<polygon points="${padL},${y(min)} ${pts} ${x(series.length - 1)},${y(min)}" class="area"/>`;
  out += `<polyline points="${pts}" class="line" stroke="${color}"/>`;
  series.forEach((d, i) => {
    out += `<circle cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="4.5" class="dot" fill="${i === series.length - 1 ? "#d97706" : color}"/>`;
    out += `<text x="${x(i).toFixed(1)}" y="${(y(d.value) - 10).toFixed(1)}" class="barval" text-anchor="middle">${d.value.toFixed(2)}${unit}</text>`;
    out += `<text x="${x(i).toFixed(1)}" y="${height - 8}" class="axis" text-anchor="middle">${esc(d.year)}</text>`;
  });
  return out + "</svg>";
}

// Horizontal share bars for two or more labelled shares (0–100 scale).
export function shareBars(rows, { color = "#0f766e" } = {}) {
  let out = `<div class="shares">`;
  for (const r of rows) {
    out += `<div class="share"><div class="share-top"><span>${esc(r.label)}</span><strong>${r.value.toFixed(2)}%</strong></div>`
      + `<div class="share-track"><div class="share-fill" style="width:${r.value}%;background:${color}"></div></div>`
      + `<p class="muted">${esc(r.note)}</p></div>`;
  }
  return out + "</div>";
}
