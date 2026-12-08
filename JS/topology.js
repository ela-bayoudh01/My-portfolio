/* topology.js — Hero network diagram (EDGE → CORE → SOC). SVG draws itself in via CSS;
   JS sends one packet every ~2.5s. Generic nodes; addresses are RFC 5737 documentation ranges. */

const NS = 'http://www.w3.org/2000/svg';
const NODES = {
  e1: [48, 100], e2: [32, 214], e3: [56, 328], gw: [150, 214],
  c1: [262, 124], c2: [292, 232], c3: [258, 344], core: [376, 234],
  s1: [470, 146], soc: [508, 242], s3: [466, 340],
};
const KEY = ['gw', 'core', 'soc'];
const LINKS = [
  ['e1', 'gw'], ['e2', 'gw'], ['e3', 'gw'],
  ['gw', 'c1'], ['gw', 'c2'], ['gw', 'c3'],
  ['c1', 'c2'], ['c2', 'c3'], ['c1', 'core'], ['c2', 'core'], ['c3', 'core'],
  ['core', 's1'], ['core', 'soc'], ['core', 's3'], ['s1', 'soc'], ['s3', 'soc'],
];
const ZONES = [[12, 68, 176, 300, 'ZONE · EDGE'], [226, 92, 184, 288, 'ZONE · CORE'], [440, 112, 108, 262, 'ZONE · SOC']];
const NOTES = [[150, 240, 'GW · 192.0.2.1', 'middle'], [376, 260, 'CORE · 198.51.100.1', 'middle'], [546, 364, 'SOC · 203.0.113.10', 'end']];

const el = (tag, attrs, parent) => {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  parent?.appendChild(node);
  return node;
};
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const key = (a, b) => [a, b].sort().join('|');

export function initTopology(host) {
  if (!host) return;
  const svg = el('svg', { viewBox: '0 0 560 440', focusable: 'false' });
  const links = new Map();

  ZONES.forEach(([x, y, w, h, label]) => {
    el('rect', { class: 'topo-zone topo-anno', x, y, width: w, height: h, rx: 2 }, svg);
    el('text', { class: 'topo-text zone topo-anno', x, y: y - 10 }, svg).textContent = label;
  });

  LINKS.forEach(([a, b], i) => {
    const [x1, y1] = NODES[a], [x2, y2] = NODES[b];
    const path = el('path', { class: 'topo-link', d: `M${x1} ${y1}L${x2} ${y2}`, pathLength: 1 }, svg);
    path.style.setProperty('--i', i);
    links.set(key(a, b), path);
  });

  const nodeEls = {};
  Object.entries(NODES).forEach(([id, [x, y]], i) => {
    const s = KEY.includes(id) ? 10 : 8;
    nodeEls[id] = el('rect', { class: `topo-node${s > 8 ? ' key' : ''}`, x: x - s / 2, y: y - s / 2, width: s, height: s, rx: 2 }, svg);
    nodeEls[id].style.setProperty('--i', i);
  });
  NOTES.forEach(([x, y, text, anchor]) => {
    el('text', { class: 'topo-text topo-anno', x, y, 'text-anchor': anchor }, svg).textContent = text;
  });

  // Dimension mark along the bottom, technical-drawing style
  el('path', { class: 'topo-dim topo-anno', d: 'M12 404H548M12 398V410M548 398V410' }, svg);
  el('text', { class: 'topo-text topo-anno', x: 280, y: 428, 'text-anchor': 'middle' }, svg)
    .textContent = '3 ZONES · 11 NODES · 16 LINKS';

  const flash = el('text', { class: 'topo-flash', x: NODES.soc[0], y: NODES.soc[1] - 16, 'text-anchor': 'middle' }, svg);
  host.appendChild(svg);

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let colorToggle = false;
  function sendPacket() {
    const route = [pick(['e1', 'e2', 'e3']), 'gw', pick(['c1', 'c2', 'c3']), 'core', 'soc'];
    const pts = route.map(id => NODES[id]);
    const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    const total = segs.reduce((s, d) => s + d, 0);
    const hot = route.slice(1).map((id, i) => links.get(key(route[i], id)));
    hot.forEach(p => p.classList.add('hot'));

    colorToggle = !colorToggle;
    const dot = el('circle', { class: `topo-packet${colorToggle ? '' : ' ice'}`, r: 2.5 }, svg);
    const start = performance.now(), duration = 1500;

    const step = now => {
      let d = Math.min((now - start) / duration, 1) * total, i = 0;
      while (i < segs.length - 1 && d > segs[i]) d -= segs[i++];
      const t = segs[i] ? d / segs[i] : 1;
      dot.setAttribute('cx', pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t);
      dot.setAttribute('cy', pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t);
      if (now - start < duration) return requestAnimationFrame(step);
      dot.remove();
      hot.forEach(p => p.classList.remove('hot'));
      decide();
    };
    requestAnimationFrame(step);
  }

  function decide() {
    nodeEls.soc.classList.add('ping');
    flash.textContent = 'QUALIFIED';
    flash.classList.remove('decided');
    flash.classList.add('on');
    setTimeout(() => { flash.textContent = 'DECIDED'; flash.classList.add('decided'); }, 450);
    setTimeout(() => { flash.classList.remove('on'); nodeEls.soc.classList.remove('ping'); }, 1100);
  }

  // Loop only once drawn, while the hero is on screen and the tab is visible
  let ready = false, inView = true, timer = null;
  const update = () => {
    const run = ready && inView && !document.hidden;
    if (run && !timer) { sendPacket(); timer = setInterval(sendPacket, 2500); }
    if (!run && timer) { clearInterval(timer); timer = null; }
  };
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; update(); }).observe(host);
  document.addEventListener('visibilitychange', update);
  setTimeout(() => { ready = true; update(); }, 1800);
}
