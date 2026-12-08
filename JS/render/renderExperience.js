/* ═══════════════════════════════════════════
   render/renderExperience.js — 03 · TRACE: the internship route
   Wide screens: nodes along a route (ARIA tabs) + one detail panel.
   Small screens: the same entries as a vertical timeline.
═══════════════════════════════════════════ */

import { experience } from '../../data/experience.js';
import { ui } from '../../data/ui.js';
import { getLocale, tr } from '../i18n.js';

let selected = experience.length - 1; // the route opens on its last node
let routeDrawn = false;

function detailHTML(e, s) {
  return `
    <p class="meta-line">${tr(e.date)}</p>
    <h3 class="exp-role">${tr(e.role)}</h3>
    <p class="exp-company">${e.company} · ${tr(e.place)}</p>
    <ul class="exp-bullets">${tr(e.bullets).map(b => `<li>${b}</li>`).join('')}</ul>
    ${e.caseId ? `<a class="exp-case" href="#case/${e.caseId}">${s.openCase} →</a>` : ''}`;
}

function syncRoute(root, focus = false) {
  const s = ui[getLocale()].experience;
  root.querySelectorAll('.route-node').forEach((tab, i) => {
    const on = i === selected;
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
    if (on && focus) tab.focus();
  });
  const panel = root.querySelector('#exp-panel');
  panel.setAttribute('aria-labelledby', `exp-tab-${experience[selected].id}`);
  panel.innerHTML = detailHTML(experience[selected], s);
}

export function renderExperience() {
  const root = document.getElementById('experience-body');
  if (!root) return;
  const s = ui[getLocale()].experience;
  const last = experience.length - 1;

  // Once drawn, a re-render (language switch) keeps the route drawn instead of replaying it.
  const drawn = routeDrawn ? ' is-drawn' : '';
  root.innerHTML = `
    <div class="route rv${drawn}">
      <span class="route-packet" aria-hidden="true"></span>
      <div class="route-nodes" role="tablist" aria-label="${s.routeLabel}">
        ${experience.map((e, i) => `
          <button type="button" role="tab" class="route-node${i === last ? ' is-last' : ''}" id="exp-tab-${e.id}"
                  aria-controls="exp-panel" data-index="${i}">
            <span class="route-dot" aria-hidden="true"></span>
            <span class="route-year">${e.year}</span>
            <span class="route-company">${e.short}</span>
          </button>`).join('')}
      </div>
      <div class="route-panel card bracketed" id="exp-panel" role="tabpanel"></div>
    </div>
    <ol class="route-list${drawn}">
      ${experience.map((e, i) => `
        <li class="route-item rv${i === last ? ' is-last' : ''}">
          <span class="route-dot" aria-hidden="true"></span>
          <div class="route-item-body">${detailHTML(e, s)}</div>
        </li>`).join('')}
    </ol>`;
  syncRoute(root);
}

export function initExperience() {
  const root = document.getElementById('experience-body');
  if (!root) return;

  // First view: the route draws itself, a packet travels it, the final node pulses (CSS, motion-safe only).
  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    routeDrawn = true;
    root.querySelectorAll('.route, .route-list').forEach(el => el.classList.add('is-drawn'));
  }, { threshold: 0.35 });
  io.observe(root);

  root.addEventListener('click', e => {
    const tab = e.target.closest('.route-node');
    if (!tab) return;
    selected = +tab.dataset.index;
    syncRoute(root);
  });
  root.addEventListener('keydown', e => {
    if (!e.target.closest('.route-node')) return;
    const max = experience.length - 1;
    const next = { ArrowRight: selected + 1, ArrowLeft: selected - 1, Home: 0, End: max }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    selected = Math.min(max, Math.max(0, next));
    syncRoute(root, true);
  });
}

// From the skills matrix: open a given internship on the route.
export function selectExperience(id) {
  const i = experience.findIndex(e => e.id === id);
  const root = document.getElementById('experience-body');
  if (i < 0 || !root) return;
  selected = i;
  syncRoute(root);
}
