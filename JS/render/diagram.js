/* ═══════════════════════════════════════════
   render/diagram.js — Blueprint-style SVG architecture diagrams from data
   spec: { alt, nodes: [{ id, x, y, label, kind }], links: [[from, to, kind]], zones: [[x, y, w, h, label]] }
═══════════════════════════════════════════ */

import { tr } from '../i18n.js';

const CHAR_W = 6.1;   // Geist Mono at 9px + letter-spacing, in viewBox units
const PAD_X = 16;
const NODE_H = 22;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

export function diagramSVG(spec, { decorative = false } = {}) {
  const nodes = spec.nodes.map(n => ({ ...n, text: tr(n.label) }));
  const byId = Object.fromEntries(nodes.map(n => [n.id, n]));

  const zones = (spec.zones || []).map(([x, y, w, h, label]) => `
    <rect class="dg-zone" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>
    <text class="dg-zone-label" x="${x + 8}" y="${y + 14}">${esc(tr(label))}</text>`).join('');

  const links = spec.links.map(([a, b, kind = '']) => {
    const p = byId[a], q = byId[b];
    return `<line class="dg-link ${kind}" x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}"/>`;
  }).join('');

  const boxes = nodes.map(n => {
    const w = Math.round(n.text.length * CHAR_W + PAD_X);
    return `<g class="dg-node ${n.kind || ''}">
      <rect x="${n.x - w / 2}" y="${n.y - NODE_H / 2}" width="${w}" height="${NODE_H}" rx="2"/>
      <text x="${n.x}" y="${n.y + 3}" text-anchor="middle">${esc(n.text)}</text></g>`;
  }).join('');

  const a11y = decorative ? 'aria-hidden="true" focusable="false"' : `role="img" aria-label="${esc(tr(spec.alt))}"`;
  return `<svg class="diagram" viewBox="0 0 400 220" ${a11y}>${zones}${links}${boxes}</svg>`;
}
