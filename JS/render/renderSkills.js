/* ═══════════════════════════════════════════
   render/renderSkills.js — 04 · QUALIFY: ATT&CK-style skills matrix with evidence
═══════════════════════════════════════════ */

import { skillGroups } from '../../data/skills.js';
import { projects, moreWork } from '../../data/projects.js';
import { experience } from '../../data/experience.js';
import { awards } from '../../data/awards.js';
import { ui } from '../../data/ui.js';
import { getLocale, tr } from '../i18n.js';
import { filterBySkill } from './renderCases.js';
import { selectExperience } from './renderExperience.js';

const LEVELS = ['confirmed', 'working', 'notions'];
const CASES = [...projects, ...moreWork];

// 'flow-guard' → case file · 'exp:pura' → internship · 'award:mini-ctf' → recognition
function resolve(ref) {
  const [kind, id] = ref.includes(':') ? ref.split(':') : ['case', ref];
  if (kind === 'exp') return { kind, id, name: experience.find(e => e.id === id).short };
  if (kind === 'award') return { kind, id, name: tr(awards.find(a => a.id === id).short) };
  return { kind, id, name: tr(CASES.find(c => c.id === id).short) };
}

function cellHTML(item, key, s) {
  const refs = item.evidence.map(resolve);
  const tip = refs.length ? `${s.usedIn} ${refs.map(r => r.name).join(', ')}` : s.noEvidence;
  const level = `<span class="sr-only"> — ${s[item.level]}</span>`;
  const tipEl = `<span class="cell-tip" id="tip-${key}" aria-hidden="true">${tip}</span>`;
  if (!refs.length) {
    return `<li><span class="cell" data-level="${item.level}">${tr(item.name)}${level}${tipEl}</span></li>`;
  }
  return `<li><button type="button" class="cell" data-level="${item.level}" data-skill="${key}" aria-describedby="tip-${key}">
    ${tr(item.name)}${level}${tipEl}</button></li>`;
}

export function renderSkills() {
  const root = document.getElementById('skills-body');
  if (!root) return;
  const s = ui[getLocale()].skills;

  root.innerHTML = `
    <ul class="matrix-legend" aria-label="${s.legend}">
      ${LEVELS.map(l => `<li><span class="legend-swatch" data-level="${l}" aria-hidden="true"></span>${s[l]}</li>`).join('')}
    </ul>
    <div class="matrix">
      ${skillGroups.map((g, gi) => `
        <section class="matrix-col rv" data-i="${gi}" aria-labelledby="matrix-head-${gi}">
          <h3 class="matrix-head" id="matrix-head-${gi}">${tr(g.category)}</h3>
          <ul class="matrix-cells">${g.items.map((item, ii) => cellHTML(item, `${gi}-${ii}`, s)).join('')}</ul>
        </section>`).join('')}
    </div>`;
}

const evidenceOf = cell => {
  const [gi, ii] = cell.dataset.skill.split('-').map(Number);
  return skillGroups[gi].items[ii].evidence;
};

// Hover / focus a cell: it glows, cells sharing at least one piece of evidence stay lit, the rest dim.
function focusCell(root, cell) {
  const matrix = root.querySelector('.matrix');
  root.querySelectorAll('.cell.is-related').forEach(c => c.classList.remove('is-related'));
  matrix.classList.toggle('is-focusing', !!cell);
  if (!cell) return;
  const refs = evidenceOf(cell);
  root.querySelectorAll('.cell[data-skill]').forEach(c => {
    if (c === cell || evidenceOf(c).some(r => refs.includes(r))) c.classList.add('is-related');
  });
}

export function initSkills() {
  const root = document.getElementById('skills-body');
  if (!root) return;
  root.addEventListener('pointerover', e => focusCell(root, e.target.closest('button.cell')));
  root.addEventListener('pointerleave', () => focusCell(root, null));
  root.addEventListener('focusin', e => focusCell(root, e.target.closest('button.cell')));
  root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget)) focusCell(root, null); });
  root.addEventListener('click', e => {
    const cell = e.target.closest('[data-skill]');
    if (!cell) return;
    const [gi, ii] = cell.dataset.skill.split('-').map(Number);
    const item = skillGroups[gi].items[ii];
    const refs = item.evidence.map(resolve);
    const caseIds = refs.filter(r => r.kind === 'case').map(r => r.id);
    const exp = refs.find(r => r.kind === 'exp');

    if (caseIds.length) filterBySkill(item.name, caseIds);
    else if (exp) {
      selectExperience(exp.id);
      document.getElementById('experience')?.scrollIntoView();
    } else document.getElementById('recognition')?.scrollIntoView();
  });
}
