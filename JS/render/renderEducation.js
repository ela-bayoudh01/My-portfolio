/* ═══════════════════════════════════════════
   render/renderEducation.js — 06 · SOURCE: degrees, leadership, languages
═══════════════════════════════════════════ */

import { education, leadership, languages } from '../../data/education.js';
import { ui } from '../../data/ui.js';
import { getLocale, tr } from '../i18n.js';

export function renderEducation() {
  const root = document.getElementById('education-body');
  if (!root) return;
  const s = ui[getLocale()].education;

  root.innerHTML = `
    <ul class="edu-rows">
      ${education.map((e, i) => `
        <li class="edu-row rv${e.current ? ' is-current' : ''}" data-i="${i}">
          <span class="edu-years">${e.years}</span>
          <span class="edu-school">${e.school}</span>
          <span class="edu-degree">${tr(e.degree)}</span>
        </li>`).join('')}
    </ul>
    <dl class="edu-extra">
      <div><dt>${s.leadership}</dt><dd>${tr(leadership).join(' · ')}</dd></div>
      <div><dt>${s.languages}</dt><dd>${tr(languages).join(' · ')}</dd></div>
    </dl>`;
}
