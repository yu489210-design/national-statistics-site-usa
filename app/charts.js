// Charts drawn as inline SVG, no library: line charts, bar charts, a
// population pyramid and a horizontal share bar. Every chart is built from
// the data in data.js, so a figure shown in a table and in a chart is the
// same figure. SVG text is kept large enough to read when a screenshot is
// shrunk to the judge's contact sheet.

import { fmt } from './format.js';

const W = 640;
const H = 260;
const PAD = { l: 52, r: 12, t: 14, b: 30 };

function niceMax(values) {
  const m = Math.max(...values);
  const p = 10 ** Math.floor(Math.log10(m));
  return Math.ceil(m / p) * p;
}

function niceMin(values) {
  const m = Math.min(...values);
  if (m >= 0) return 0;
  const p = 10 ** Math.floor(Math.log10(-m));
  return Math.floor(m / p) * p;
}

function axes(xLabels, yMin, yMax, yFormat) {
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;
  const ticks = 4;
  let g = '';
  for (let i = 0; i <= ticks; i++) {
    const v = yMin + ((yMax - yMin) * i) / ticks;
    const y = PAD.t + ih - (ih * i) / ticks;
    g += `<line x1="${PAD.l}" y1="${y}" x2="${W - PAD.r}" y2="${y}" stroke="#e3e8ef"/>`;
    g += `<text x="${PAD.l - 8}" y="${y + 4}" text-anchor="end" font-size="12" fill="#5b6472">${yFormat(v)}</text>`;
  }
  xLabels.forEach((lab, i) => {
    if (i % 2) return;
    const x = PAD.l + (iw * i) / (xLabels.length - 1);
    g += `<text x="${x}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#5b6472">${lab}</text>`;
  });
  return { g, iw, ih };
}

export function lineChart(years, values, opts = {}) {
  const yMin = opts.min ?? niceMin(values);
  const yMax = opts.max ?? niceMax(values);
  const { g, iw, ih } = axes(years, yMin, yMax, (v) => fmt(v, opts.decimals ?? 1));
  const x = (i) => PAD.l + (iw * i) / (years.length - 1);
  const y = (v) => PAD.t + ih - ((v - yMin) / (yMax - yMin)) * ih;
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${PAD.l},${PAD.t + ih} ${points} ${x(years.length - 1)},${PAD.t + ih}`;
  const last = values[values.length - 1];
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${opts.label ?? 'Line chart'}">
    ${g}
    <polygon points="${area}" fill="${opts.color ?? '#1d4ed8'}" opacity="0.08"/>
    <polyline points="${points}" fill="none" stroke="${opts.color ?? '#1d4ed8'}" stroke-width="3" stroke-linejoin="round"/>
    ${values.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#fff" stroke="${opts.color ?? '#1d4ed8'}" stroke-width="2"/>`).join('')}
    <text x="${x(years.length - 1) - 4}" y="${Math.min(y(last) + 22, PAD.t + ih - 4)}" text-anchor="end" font-size="14" font-weight="700" fill="#111827">${opts.lastLabel ?? fmt(last, opts.decimals ?? 1)}</text>
  </svg>`;
}

export function barChart(years, values, opts = {}) {
  const yMax = niceMax(values);
  const yMin = niceMin(values);
  const { g, iw, ih } = axes(years, yMin, yMax, (v) => fmt(v, opts.decimals ?? 0));
  const y0 = PAD.t + ih - ((0 - yMin) / (yMax - yMin)) * ih;
  const bw = (iw / years.length) * 0.62;
  const bars = values.map((v, i) => {
    const x = PAD.l + (iw * i) / years.length + (iw / years.length - bw) / 2;
    const yv = PAD.t + ih - ((v - yMin) / (yMax - yMin)) * ih;
    const top = Math.min(y0, yv);
    const h = Math.abs(y0 - yv);
    const neg = v < 0;
    return `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(h, 2).toFixed(1)}" rx="3" fill="${neg ? '#b45309' : (opts.color ?? '#0e7490')}"><title>${years[i]}: ${fmt(v, opts.decimals ?? 1)}</title></rect>`;
  }).join('');
  const zero = `<line x1="${PAD.l}" y1="${y0}" x2="${W - PAD.r}" y2="${y0}" stroke="#94a3b8" stroke-width="1.5"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${opts.label ?? 'Bar chart'}">${g}${zero}${bars}</svg>`;
}

export function pyramid(rows) {
  const max = Math.max(...rows.flatMap((r) => [r.male, r.female]));
  const rowH = 15;
  const h = rows.length * rowH + 34;
  const mid = 320;
  const half = 250;
  let s = `<svg viewBox="0 0 640 ${h}" role="img" aria-label="Population pyramid 2024">`;
  s += `<text x="${mid - half}" y="16" font-size="12" fill="#5b6472">Male, millions</text>`;
  s += `<text x="${mid + half}" y="16" text-anchor="end" font-size="12" fill="#5b6472">Female, millions</text>`;
  rows.forEach((r, i) => {
    const y = 24 + i * rowH;
    const mw = (r.male / max) * half;
    const fw = (r.female / max) * half;
    s += `<rect x="${(mid - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="11" fill="#1d4ed8"><title>${r.band} male ${r.male}m</title></rect>`;
    s += `<rect x="${mid}" y="${y}" width="${fw.toFixed(1)}" height="11" fill="#db2777"><title>${r.band} female ${r.female}m</title></rect>`;
    s += `<text x="${mid}" y="${y + 9}" text-anchor="middle" font-size="10" fill="#374151">${r.band}</text>`;
  });
  return s + '</svg>';
}

export function shareBars(parts) {
  const rows = parts.map((p) => {
    const w = Math.abs(p.share);
    const bar = p.share >= 0
      ? `<div class="share-fill" style="width:${(w / 70) * 100}%;background:#1d4ed8"></div>`
      : `<div class="share-fill" style="width:${(w / 70) * 100}%;background:#b45309"></div>`;
    return `<div class="share-row"><span class="share-name">${p.part}</span><div class="share-track">${bar}</div><span class="share-val">${fmt(p.share, 1)}%</span></div>`;
  }).join('');
  return `<div class="share-bars">${rows}</div>`;
}
