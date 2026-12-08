/* ═══════════════════════════════════════════
   render/dcTopology.js — Mini Data Center: interactive blueprint of the final GNS3 topology
   Rendered from data/datacenter-topology.js. Three views (architecture / high availability /
   security flows), a CORE-1 failure replay, node tooltips, a text alternative, and a
   full-screen zoomable viewer on small screens. No library: SVG + CSS + one rAF loop.
═══════════════════════════════════════════ */

import { VIEW, zones, nodes, links, notes, legend, flows, haRoutes, vlanTable } from '../../data/datacenter-topology.js';
import { ui } from '../../data/ui.js';
import { getLocale, tr } from '../i18n.js';
import { diagramSVG } from './diagram.js';
import { icon } from './icons.js';

const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const noteText = n => tr(n.text);
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Geometry ─────────────────────────────── */

const findLink = (a, b) => links.find(l => (l.a === a && l.b === b) || (l.a === b && l.b === a));

// Points of a link, oriented from `from` to the other end.
function linkPoints(link, from = link.a) {
  const A = byId[link.a], B = byId[link.b];
  let pts;
  if (link.bus) pts = [[A.x, A.y], [A.x, B.y], [B.x, B.y]];
  else if (link.via) pts = [[A.x, A.y], ...link.via, [B.x, B.y]];
  else pts = [[A.x, A.y], [B.x, B.y]];
  return from === link.a ? pts : pts.slice().reverse();
}

function chainPoints(ids) {
  const out = [];
  for (let i = 1; i < ids.length; i++) {
    const link = findLink(ids[i - 1], ids[i]);
    const pts = link ? linkPoints(link, ids[i - 1]) : [[byId[ids[i - 1]].x, byId[ids[i - 1]].y], [byId[ids[i]].x, byId[ids[i]].y]];
    out.push(...(out.length ? pts.slice(1) : pts));
  }
  return out;
}

// Pull the last point back along the final segment (a denied flow stops short of its target).
function stopShort(pts, by) {
  const [x1, y1] = pts[pts.length - 2], [x2, y2] = pts[pts.length - 1];
  const d = Math.hypot(x2 - x1, y2 - y1) || 1, k = Math.max(0, d - by) / d;
  return [...pts.slice(0, -1), [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k]];
}

const pathD = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join('');

function measure(pts) {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  return { pts, segs, total: segs.reduce((s, d) => s + d, 0) };
}

function pointAt({ pts, segs }, dist) {
  let i = 0;
  while (i < segs.length - 1 && dist > segs[i]) dist -= segs[i++];
  const t = segs[i] ? Math.min(dist / segs[i], 1) : 1;
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t];
}

/* ── Icons: 1px line glyphs in a ±8 box ───── */

const ICONS = {
  router: 'M-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0M-4-4l8 8M4-4l-8 8',
  firewall: 'M-7-6h14v12h-14zM-7 0h14M-1-6v6M-4 0v6M3 0v6',
  core: 'M-7-7h14v14h-14zM-4 0h8M0-4v8M2-2l2 2-2 2M-2-2l-2 2 2 2',
  switch: 'M-8-4h16v8h-16zM-5-1h8M1-3l2 2-2 2M5 1.5h-8M-1-.5l-2 2 2 2',
  server: 'M-5-7h10v14h-10zM-3-4h6M-3-1h6M-.5 4h1',
  db: 'M-6-4a6 2.2 0 1 0 12 0a6 2.2 0 1 0-12 0v8a6 2.2 0 0 0 12 0v-8M-6 0a6 2.2 0 0 0 12 0',
  nas: 'M-7-6h14v5h-14zM-7 1h14v5h-14zM3-3.5h1.5M3 3.5h1.5',
  ldap: 'M-2-7h4v3h-4zM0-4v3M-5-1h10M-5-1v3M5-1v3M-7 2h4v4h-4zM3 2h4v4h-4z',
  pdu: 'M-8-2.5h16v5h-16zM-5 0h1.5M-1 0h1.5M3 0h1.5',
  ups: 'M-5-7h10v14h-10zM1-4l-3 4h3l-2 4',
  camera: 'M-7-4h9v7h-9zM2-1.5l5-2.5v8l-5-2.5',
  nvr: 'M-7-5h14v10h-14zM-4-1h4M-4 2h4M4 .5a1.5 1.5 0 1 0 .01 0',
  sensor: 'M-1.5 3a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0M-4.5-1a5 5 0 0 1 9 0M-7.5-4a9 9 0 0 1 15 0',
  reader: 'M-6 5v-2a6 6 0 0 1 12 0v2M-3.5 6v-3a3.5 3.5 0 0 1 7 0v3M0 6v-3',
  pc: 'M-7-6h14v9h-14zM-3 6.5h6M0 3v3.5',
  client: 'M-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0M-7 0h14M0-7a10 10 0 0 1 0 14M0-7a10 10 0 0 0 0 14',
  cloud: 'M-6 4h12a3.5 3.5 0 0 0 0-7a5 5 0 0 0-9.4-1A3.5 3.5 0 0 0-6 4z',
};

/* ── SVG markup ───────────────────────────── */

const LINE_H = 15;

function labelHTML(n) {
  const lines = n.lines.map(tr);
  const count = lines.length;
  const pos = i => {
    switch (n.lp) {
      case 'l': return [-18, (i - (count - 1) / 2) * LINE_H + 4, 'end'];
      case 't': return [0, -20 - (count - 1 - i) * LINE_H, 'middle'];
      case 'b': return [0, 28 + i * LINE_H, 'middle'];
      default: return [18, (i - (count - 1) / 2) * LINE_H + 4, 'start'];
    }
  };
  return lines.map((text, i) => {
    const [x, y, anchor] = pos(i);
    const cls = i === 0 ? 'dc-name' : i === 2 ? 'dc-state' : 'dc-ip';
    return `<text class="dc-label ${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${esc(text)}</text>`;
  }).join('');
}

// '30' → 'VLAN 30'; a phrase ('all routed VLANs') stays as is.
const vlanText = v => (v ? (typeof v === 'string' ? `VLAN ${v}` : tr(v)) : '');

function nodeLabel(n) {
  const t = n.tip;
  return [n.lines[0], tr(t.sw), tr(t.ip), vlanText(t.vlan), tr(t.role)].filter(Boolean).join(', ');
}

function nodeHTML(n, i) {
  const flowIds = flows.filter(f => f.paths.some(p => p.includes(n.id))).length;
  return `<g class="dc-node${n.ha ? ' is-ha' : ''}${flowIds ? ' is-flow' : ''}" data-node="${n.id}" transform="translate(${n.x} ${n.y})"
      tabindex="${i === 0 ? 0 : -1}" role="img" aria-label="${esc(nodeLabel(n))}">
    <rect class="dc-box" x="-12" y="-12" width="24" height="24" rx="3"/>
    <path class="dc-icon" d="${ICONS[n.icon] || ICONS.server}"/>
    <path class="dc-x" d="M-9-9L9 9M9-9L-9 9"/>
    ${labelHTML(n)}
  </g>`;
}

function zoneHTML(z) {
  const label = esc(tr(z.label));
  const cls = `dc-zone dc-zone--${z.kind}${z.ha ? ' is-ha' : ''}`;
  if (z.kind === 'band') {
    return `<g class="${cls}" aria-hidden="true">
      <rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="2"/>
      <text class="dc-band-label" x="${z.x + 28}" y="${z.y + 16}">${label}</text>
      ${z.note ? `<text class="dc-band-note" x="${z.x + 28}" y="${z.y + 31}">${esc(tr(z.note))}</text>` : ''}</g>`;
  }
  const bracket = 10, { x, y, w, h } = z;
  const corners = z.kind === 'tier'
    ? `<path class="dc-bracket" d="M${x} ${y + bracket}V${y}H${x + bracket}M${x + w - bracket} ${y}H${x + w}V${y + bracket}M${x + w} ${y + h - bracket}V${y + h}H${x + w - bracket}M${x + bracket} ${y + h}H${x}V${y + h - bracket}"/>`
    : '';
  const lx = z.kind === 'rack' && z.end ? x + w - 12 : x + 12;
  const ly = z.kind === 'rack' ? y + h - 12 : y + 20;
  return `<g class="${cls}" aria-hidden="true">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${z.kind === 'building' ? 4 : 2}"/>${corners}
    <text class="dc-zone-label" x="${lx}" y="${ly}" text-anchor="${z.kind === 'rack' && z.end ? 'end' : 'start'}">${label}</text></g>`;
}

function linkHTML(l) {
  const pts = linkPoints(l);
  const touches = `${l.a} ${l.b}`;
  const cls = `dc-link dc-link--${l.kind}${l.ha ? ' is-ha' : ''}`;
  if (l.kind === 'bond') {
    const [[x1, y1], [x2, y2]] = pts;
    return `<g class="${cls}" data-touch="${touches}" aria-hidden="true">
      <path d="M${x1 + 12} ${y1 - 3}H${x2 - 12}"/><path d="M${x1 + 12} ${y1 + 3}H${x2 - 12}"/></g>`;
  }
  let extra = '';
  if (l.kind === 'repl') {
    const [x, y] = pts[pts.length - 1];
    extra = `<path class="dc-arrow" d="M${x - 4} ${y + 21}L${x} ${y + 13}L${x + 4} ${y + 21}z"/>`;
    pts[pts.length - 1] = [x, y + 14];
    pts[0] = [pts[0][0], pts[0][1] + 14];
  }
  return `<g class="${cls}" data-touch="${touches}" aria-hidden="true"><path d="${pathD(pts)}"/>${extra}</g>`;
}

function noteHTML(n) {
  return `<text class="dc-note${n.tone ? ` dc-note--${n.tone}` : ''}${n.mode === 'ha' || n.ha ? ' is-ha' : ''}" ${n.mode ? `data-only="${n.mode}"` : ''}
    x="${n.x}" y="${n.y}" text-anchor="${n.anchor}" aria-hidden="true">${esc(noteText(n))}</text>`;
}

function legendHTML() {
  const rows = legend.map((item, i) => {
    const y = 56 + i * 22;
    return `<path class="dc-link dc-link--${item.kind} dc-legend-line" d="M20 ${y}H46"/>
      <text class="dc-legend-text" x="56" y="${y + 4}">${esc(tr(item.text))}</text>`;
  }).join('');
  return `<g class="dc-legend" aria-hidden="true"><text class="dc-zone-label" x="20" y="34">${esc(ui[getLocale()].datacenter.legend)}</text>${rows}</g>`;
}

function flowHTML(f) {
  const parts = f.paths.map(ids => {
    let pts = chainPoints(ids);
    if (!f.allow) pts = stopShort(pts, 20);
    const end = pts[pts.length - 1];
    return `<path class="dc-flow-line" d="${pathD(pts)}"/>${f.allow ? '' :
      `<path class="dc-flow-x" d="M${end[0] - 6} ${end[1] - 6}l12 12m0-12l-12 12"/>`}`;
  }).join('');
  return `<g class="dc-flow ${f.allow ? 'is-allow' : 'is-deny'}" data-flow="${f.id}" aria-hidden="true">${parts}</g>`;
}

export function datacenterSVG() {
  const s = ui[getLocale()].datacenter;
  const order = ['building', 'rack', 'band', 'tier'];
  const zoneMarkup = order.map(k => zones.filter(z => z.kind === k).map(zoneHTML).join('')).join('');
  return `<svg class="dc-svg" viewBox="0 0 ${VIEW.w} ${VIEW.h}" role="group" aria-labelledby="dc-title" aria-describedby="dc-desc">
    <title id="dc-title">${esc(s.svgTitle)}</title>
    <desc id="dc-desc">${esc(s.svgDesc)}</desc>
    ${zoneMarkup}
    ${legendHTML()}
    <g class="dc-links">${links.map(linkHTML).join('')}</g>
    <g class="dc-flows">${flows.map(flowHTML).join('')}</g>
    <g class="dc-packets" aria-hidden="true"></g>
    <g class="dc-notes">${notes.map(noteHTML).join('')}</g>
    <g class="dc-nodes">${nodes.map(nodeHTML).join('')}</g>
    <text class="dc-lost" x="296" y="452" aria-hidden="true"></text>
  </svg>`;
}

/* ── Case-file block ──────────────────────── */

function tableHTML(s) {
  return `<details class="dc-table">
    <summary>${esc(s.table)}</summary>
    <div class="dc-table-scroll"><table>
      <thead><tr><th scope="col">VLAN</th><th scope="col">${esc(s.use)}</th><th scope="col">${esc(s.subnet)}</th><th scope="col">${esc(s.hosts)}</th></tr></thead>
      <tbody>${vlanTable.map(r => `<tr><th scope="row">${r.vlan}</th><td>${esc(tr(r.name))}</td><td>${r.subnet}</td><td>${esc(tr(r.hosts))}</td></tr>`).join('')}</tbody>
    </table></div>
    <p class="dc-table-note">${esc(s.tableNote)}</p>
  </details>`;
}

export function datacenterHTML(project) {
  const s = ui[getLocale()].datacenter;
  return `
    <div class="dc-mobile">
      <figure class="cf-diagram">${diagramSVG(project.diagram)}</figure>
      <button type="button" class="btn-ghost dc-open">${icon('external', 14)}<span>${esc(s.viewFull)}</span></button>
    </div>
    <div class="dc-home">
      <div class="dc" data-mode="arch">
        <div class="dc-toolbar">
          <div class="dc-modes" role="group" aria-label="${esc(s.views)}">
            <button type="button" class="chip" data-mode="arch" aria-pressed="true">${esc(s.arch)}</button>
            <button type="button" class="chip" data-mode="ha" aria-pressed="false">${esc(s.ha)}</button>
            <button type="button" class="chip" data-mode="flows" aria-pressed="false">${esc(s.flows)}</button>
          </div>
          <div class="dc-sim" data-only="ha" hidden>
            <button type="button" class="chip chip--alert" data-sim>${esc(s.simulate)}</button>
            <button type="button" class="chip" data-reset disabled>${esc(s.reset)}</button>
          </div>
        </div>
        <p class="dc-hint" data-for="arch">${esc(s.hintArch)}</p>
        <p class="dc-hint" data-for="ha" hidden>${esc(s.hintHa)}</p>
        <ul class="dc-flowlist" data-only="flows" hidden>
          ${flows.map(f => `<li><button type="button" data-flow="${f.id}" class="${f.allow ? 'is-allow' : 'is-deny'}" aria-pressed="false">
            <span class="dc-mark" aria-hidden="true">${f.allow ? '✔' : '✕'}</span>
            <span class="sr-only">${esc(f.allow ? s.allowed : s.denied)}:</span> ${esc(tr(f.label))}</button></li>`).join('')}
        </ul>
        <p class="dc-status" role="status" aria-live="polite"></p>
        <div class="dc-scroll">
          <div class="dc-canvas">
            ${datacenterSVG()}
            <div class="dc-tip" aria-hidden="true" hidden></div>
          </div>
        </div>
      </div>
    </div>
    ${tableHTML(s)}
    <dialog class="dc-viewer" aria-label="${esc(s.svgTitle)}">
      <div class="dc-viewer-bar">
        <p class="dc-viewer-title">${esc(s.svgTitle)}</p>
        <button type="button" class="icon-link" data-zoom="-1" aria-label="${esc(s.zoomOut)}">−</button>
        <button type="button" class="icon-link" data-zoom="1" aria-label="${esc(s.zoomIn)}">+</button>
        <button type="button" class="icon-link" data-close-viewer aria-label="${esc(s.closeFull)}">${icon('close', 16)}</button>
      </div>
      <div class="dc-viewer-body"></div>
    </dialog>`;
}

/* ── Behaviour ────────────────────────────── */

const SPEED = 0.2;     // px per ms
const SPACING = 650;   // ms between packets on one route
const SIM_OUTAGE = 1800;

export function mountDatacenter(root) {
  const dc = root.querySelector('.dc');
  if (!dc) return () => {};
  const s = ui[getLocale()].datacenter;
  const svg = dc.querySelector('.dc-svg');
  const packetLayer = svg.querySelector('.dc-packets');
  const status = dc.querySelector('.dc-status');
  const lost = svg.querySelector('.dc-lost');
  const tip = dc.querySelector('.dc-tip');
  const canvas = dc.querySelector('.dc-canvas');
  const nodeEls = [...svg.querySelectorAll('.dc-node')];
  const core2State = svg.querySelector('[data-node="core2"] .dc-state');
  const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); };

  /* Packets: one loop, routes depend on the view */
  let routes = [], raf = 0, visible = false, t0 = performance.now();

  function setRoutes(list) {
    routes.forEach(r => r.dots.forEach(d => d.remove()));
    routes = reduced() ? [] : list.map(({ pts, cls, parent }) => {
      const m = measure(pts);
      const dur = m.total / SPEED;
      const count = Math.max(1, Math.ceil(dur / SPACING));
      const host = parent || packetLayer;
      const dots = Array.from({ length: count }, () => {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('r', '3.5');
        c.setAttribute('class', `dc-packet ${cls}`);
        c.setAttribute('visibility', 'hidden');
        host.appendChild(c);
        return c;
      });
      return { m, dur, cycle: count * SPACING, dots };
    });
    t0 = performance.now();
    sync();
  }

  function clearRoutes() {
    routes.forEach(r => r.dots.forEach(d => d.remove()));
    routes = [];
    sync();
  }

  function frame(now) {
    if (!dc.isConnected) return stop();
    for (const r of routes) {
      r.dots.forEach((dot, i) => {
        const age = ((now - t0) + i * SPACING) % r.cycle;
        if (age > r.dur) return dot.setAttribute('visibility', 'hidden');
        const [x, y] = pointAt(r.m, age * SPEED);
        dot.setAttribute('cx', x.toFixed(1));
        dot.setAttribute('cy', y.toFixed(1));
        dot.setAttribute('visibility', 'visible');
      });
    }
    raf = requestAnimationFrame(frame);
  }
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  function sync() {
    const run = visible && !document.hidden && routes.length > 0;
    if (run && !raf) raf = requestAnimationFrame(frame);
    if (!run && raf) stop();
  }
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
  io.observe(svg);
  document.addEventListener('visibilitychange', sync);

  /* Views */
  const haRoute = (chains, cls) => chains.map(ids => ({ pts: chainPoints(ids), cls }));
  const flowRoutes = () => flows.flatMap(f => f.paths.map(ids => ({
    pts: f.allow ? chainPoints(ids) : stopShort(chainPoints(ids), 20),
    cls: f.allow ? 'is-allow' : 'is-deny',
    parent: svg.querySelector(`.dc-flow[data-flow="${f.id}"]`),
  })));

  let mode = 'arch', simState = 'normal';

  function setMode(next) {
    if (mode === 'ha' && next !== 'ha') resetSim(true);
    mode = next;
    dc.dataset.mode = next;
    dc.querySelectorAll('.dc-modes [data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === next)));
    dc.querySelectorAll('[data-only]').forEach(el => { if (!(el instanceof SVGElement)) el.hidden = el.dataset.only !== next; });
    dc.querySelectorAll('.dc-hint').forEach(el => { el.hidden = el.dataset.for !== next; });
    focusFlow(null);
    status.textContent = '';
    if (next === 'ha') setRoutes(haRoute(haRoutes.normal, 'is-core1'));
    else if (next === 'flows') setRoutes(flowRoutes());
    else clearRoutes();
  }

  /* HIGH AVAILABILITY: replay of test "CORE-1 shut down during a continuous ping" */
  const simBtn = dc.querySelector('[data-sim]');
  const resetBtn = dc.querySelector('[data-reset]');

  function markCore1(down) {
    svg.querySelector('[data-node="core1"]').classList.toggle('is-down', down);
    svg.querySelectorAll('.dc-link[data-touch]').forEach(l => {
      if (l.dataset.touch.split(' ').includes('core1')) l.classList.toggle('is-down', down);
    });
  }

  function failover() {
    simState = 'failover';
    svg.querySelector('[data-node="core2"]').classList.add('is-master');
    if (core2State) core2State.textContent = 'MASTER';
    setRoutes(haRoute(haRoutes.failover, 'is-core2'));
    lost.textContent = `48 ${s.lost}`;
    status.textContent = s.simResult;
    resetBtn.disabled = false;
  }

  function simulate() {
    if (simState !== 'normal') return;
    simState = 'outage';
    simBtn.disabled = true;
    markCore1(true);
    clearRoutes();
    if (reduced()) return failover();
    status.textContent = s.simOutage;
    // Compressed replay of the ~50 s outage: lost packets tick up to the measured 48
    const start = performance.now();
    const tick = () => {
      if (simState !== 'outage') return;
      const k = Math.min((performance.now() - start) / (SIM_OUTAGE - 200), 1);
      lost.textContent = `${Math.round(k * 48)} ${s.lost}`;
      if (k < 1) later(tick, 40);
    };
    tick();
    later(failover, SIM_OUTAGE);
  }

  function resetSim(silent = false) {
    timers.forEach(clearTimeout);
    timers.clear();
    markCore1(false);
    lost.textContent = '';
    svg.querySelector('[data-node="core2"]').classList.remove('is-master');
    if (core2State) core2State.textContent = 'BACKUP';
    const wasFailed = simState !== 'normal';
    simState = 'normal';
    simBtn.disabled = false;
    resetBtn.disabled = true;
    if (silent) return;
    setRoutes(haRoute(haRoutes.normal, 'is-core1'));
    status.textContent = wasFailed ? s.simBack : '';
  }

  /* SECURITY FLOWS: isolate one flow on hover / focus, pin it on click */
  let pinned = null;
  function focusFlow(id) {
    dc.classList.toggle('has-focus', !!id);
    svg.querySelectorAll('.dc-flow').forEach(g => g.classList.toggle('is-focus', g.dataset.flow === id));
  }
  const flowList = dc.querySelector('.dc-flowlist');
  flowList.addEventListener('pointerover', e => { const b = e.target.closest('[data-flow]'); if (b) focusFlow(b.dataset.flow); });
  flowList.addEventListener('pointerleave', () => focusFlow(pinned));
  flowList.addEventListener('focusin', e => { const b = e.target.closest('[data-flow]'); if (b) focusFlow(b.dataset.flow); });
  flowList.addEventListener('focusout', () => focusFlow(pinned));
  flowList.addEventListener('click', e => {
    const b = e.target.closest('[data-flow]');
    if (!b) return;
    pinned = pinned === b.dataset.flow ? null : b.dataset.flow;
    flowList.querySelectorAll('[data-flow]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.flow === pinned)));
    focusFlow(pinned);
  });

  dc.querySelector('.dc-modes').addEventListener('click', e => {
    const b = e.target.closest('[data-mode]');
    if (b && b.dataset.mode !== mode) { pinned = null; setMode(b.dataset.mode); }
  });
  simBtn.addEventListener('click', simulate);
  resetBtn.addEventListener('click', () => resetSim());

  /* Tooltips: hover, focus (roving tabindex + arrow keys) or tap */
  let tipFor = null;
  function showTip(el) {
    const n = byId[el.dataset.node], t = n.tip;
    const head = [n.lines[0], tr(t.sw)].filter(Boolean).map(esc).join(' · ');
    const addr = [tr(t.ip), vlanText(t.vlan)].filter(Boolean).map(esc).join(' · ');
    tip.innerHTML = `<strong>${head}</strong>${addr ? `<span>${addr}</span>` : ''}<span>${esc(tr(t.role))}</span>`;
    tip.hidden = false;
    const c = canvas.getBoundingClientRect(), r = el.querySelector('.dc-box').getBoundingClientRect();
    const x = Math.min(Math.max(r.left + r.width / 2 - c.left, 130), c.width - 130);
    tip.style.left = `${x}px`;
    tip.style.top = `${r.top - c.top}px`;
    tip.classList.toggle('below', r.top - c.top < 90);
    if (tip.classList.contains('below')) tip.style.top = `${r.bottom - c.top}px`;
    tipFor = el;
  }
  function hideTip() { tip.hidden = true; tipFor = null; }

  svg.addEventListener('pointerover', e => { const el = e.target.closest('.dc-node'); if (el && e.pointerType === 'mouse') showTip(el); });
  svg.addEventListener('pointerout', e => {
    const el = e.target.closest('.dc-node');
    if (el && e.pointerType === 'mouse' && !el.contains(e.relatedTarget) && document.activeElement !== el) hideTip();
  });
  svg.addEventListener('click', e => {
    const el = e.target.closest('.dc-node');
    if (el) { el.focus({ preventScroll: true }); showTip(el); } else hideTip();
  });
  svg.addEventListener('focusin', e => { const el = e.target.closest('.dc-node'); if (el) showTip(el); });
  svg.addEventListener('focusout', () => hideTip());
  svg.addEventListener('keydown', e => {
    const el = e.target.closest('.dc-node');
    if (!el) return;
    const i = nodeEls.indexOf(el);
    const keys = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: nodeEls.length - 1 };
    if (e.key === 'Escape' && tipFor) { e.stopPropagation(); e.preventDefault(); return hideTip(); }
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = nodeEls[(keys[e.key] + nodeEls.length) % nodeEls.length];
    el.tabIndex = -1;
    next.tabIndex = 0;
    next.focus();
  });

  /* Small screens: the live diagram moves into a full-screen, scrollable, zoomable viewer */
  const viewer = root.querySelector('.dc-viewer');
  const home = root.querySelector('.dc-home');
  const vbody = viewer.querySelector('.dc-viewer-body');
  let zoom = 0.8;
  const applyZoom = () => canvas.style.setProperty('--dc-zoom', zoom);
  root.querySelector('.dc-open').addEventListener('click', () => {
    vbody.appendChild(dc);
    applyZoom();
    viewer.showModal();
  });
  viewer.addEventListener('click', e => {
    const z = e.target.closest('[data-zoom]');
    if (z) { zoom = Math.min(1.6, Math.max(0.5, Math.round((zoom + 0.2 * Number(z.dataset.zoom)) * 10) / 10)); applyZoom(); }
    if (e.target.closest('[data-close-viewer]')) viewer.close();
  });
  viewer.addEventListener('close', () => {
    home.appendChild(dc);
    canvas.style.removeProperty('--dc-zoom');
    root.querySelector('.dc-open').focus({ preventScroll: true });
  });

  setMode('arch');

  return function destroy() {
    stop();
    timers.forEach(clearTimeout);
    io.disconnect();
    document.removeEventListener('visibilitychange', sync);
    if (viewer.open) viewer.close();
  };
}
