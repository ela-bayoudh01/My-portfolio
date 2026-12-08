/* ═══════════════════════════════════════════
   render/renderCases.js — 02 · UNDERSTAND: bento of case files, filters, "More work"
═══════════════════════════════════════════ */

import { projects, moreWork } from '../../data/projects.js';
import { ui } from '../../data/ui.js';
import { getLocale, tr } from '../i18n.js';
import { diagramSVG } from './diagram.js';
import { icon } from './icons.js';
import { applyStagger } from '../animations.js';

const CATEGORIES = ['all', 'network', 'soc', 'cloud', 'devsecops', 'appsec'];

// skill: { name: {en,fr}|string, ids: [...] } — set from the skills matrix.
let state = { category: 'all', skill: null };

const matches = item =>
  (state.category === 'all' || item.category.includes(state.category)) &&
  (!state.skill || state.skill.ids.includes(item.id));

function tileHTML(p, states, i) {
  return `
    <article class="case case--${p.size} card bracketed rv" data-i="${i}" data-id="${p.id}">
      <p class="meta-line">CASE-${p.number} · ${tr(p.meta)} ·
        <span class="badge" data-state="${p.state === 'done' ? 'ok' : 'live'}">${states[p.state]}</span></p>
      <h3 class="case-title"><a class="case-link" href="#case/${p.id}">${tr(p.title)}</a></h3>
      <p class="case-outcome">${tr(p.outcome)}</p>
      ${p.size === 'xl' ? `<ul class="case-points">${tr(p.results).map(r => `<li>${r}</li>`).join('')}</ul>` : ''}
      <div class="case-visual">${diagramSVG(p.diagram, { decorative: true })}</div>
      <ul class="chips">${p.stack.slice(0, 5).map(t => `<li>${t}</li>`).join('')}</ul>
    </article>`;
}

function rowHTML(m, s, i) {
  let link = '';
  if (m.link?.kind === 'anchor') link = `<a class="more-link" href="${m.link.url}">${s.seeAwards} →</a>`;
  else if (m.link) link = `<a class="more-link" href="${m.link.url}" target="_blank" rel="noopener noreferrer">GitHub ${icon('external', 12)}</a>`;
  return `
    <li class="more-row rv" data-i="${i}">
      <span class="more-name">${tr(m.title)}</span>
      <span class="more-desc">${tr(m.desc)}</span>
      ${m.period ? `<span class="more-period">${tr(m.period)}</span>` : ''}
      ${link}
    </li>`;
}

export function renderCases() {
  const root = document.getElementById('cases-body');
  if (!root) return;
  const s = ui[getLocale()].cases;
  const states = ui[getLocale()].state;
  const tiles = projects.filter(matches);
  const rows = moreWork.filter(matches);

  root.innerHTML = `
    <div class="filters" role="group" aria-label="${s.filters}">
      ${CATEGORIES.map(c => `<button type="button" class="chip" data-category="${c}" aria-pressed="${!state.skill && state.category === c}">${s[c]}</button>`).join('')}
      ${state.skill ? `<button type="button" class="chip chip--skill" data-clear-skill aria-pressed="true" aria-label="${s.clear}: ${tr(state.skill.name)}">${s.skill} · ${tr(state.skill.name)} ${icon('close', 12)}</button>` : ''}
    </div>
    ${tiles.length ? `<div class="bento">${tiles.map((p, i) => tileHTML(p, states, i)).join('')}</div>` : ''}
    ${rows.length ? `
      <div class="more">
        <h3 class="more-title">${s.more}</h3>
        <ul class="more-list">${rows.map((m, i) => rowHTML(m, s, i)).join('')}</ul>
      </div>` : ''}
    ${!tiles.length && !rows.length ? `<p class="cases-empty">${s.empty}</p>` : ''}
  `;
  applyStagger(root);
}

export function initCases() {
  const root = document.getElementById('cases-body');
  if (!root) return;
  root.addEventListener('click', e => {
    const chip = e.target.closest('[data-category], [data-clear-skill]');
    if (!chip) return;
    const category = chip.dataset.category || 'all';
    state = { category, skill: null };
    renderCases();
    root.querySelector(`[data-category="${category}"]`)?.focus(); // re-render replaced the clicked chip
  });
}

// Called from the skills matrix: show only the case files that prove this skill.
export function filterBySkill(name, ids) {
  state = { category: 'all', skill: { name, ids } };
  renderCases();
  document.getElementById('cases')?.scrollIntoView();
  document.querySelector('#cases-body .chip--skill')?.focus({ preventScroll: true });
}
