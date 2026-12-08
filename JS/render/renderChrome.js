/* ═══════════════════════════════════════════
   render/renderChrome.js — Fixed UI text, section headers, CV links
═══════════════════════════════════════════ */

import { ui, sections } from '../../data/ui.js';
import { tr } from '../i18n.js';

function getPath(obj, path) {
  return path.split('.').reduce((o, key) => (o == null ? o : o[key]), obj);
}

const CV_FILES = { en: 'CV_Ela-Bayoudh_EN.pdf', fr: 'CV_Ela-Bayoudh_FR.pdf' };

export function applyCvLinks(locale) {
  const file = CV_FILES[locale] || CV_FILES.en;
  document.querySelectorAll('[data-cv-download]').forEach(el => el.setAttribute('href', file));
}

export function applyUiStrings(locale) {
  const dict = ui[locale];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = getPath(dict, el.dataset.i18n);
    if (value != null) el.textContent = value;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const value = getPath(dict, el.dataset.i18nAria);
    if (value != null) el.setAttribute('aria-label', value);
  });
}

// <header data-head="cases"> → "02 —— UNDERSTAND" + h2 + optional intro, from the sections map.
export function renderSectionHeads() {
  document.querySelectorAll('[data-head]').forEach(el => {
    const s = sections.find(x => x.id === el.dataset.head);
    if (!s) return;
    el.innerHTML = `
      <div class="section-label">
        <span class="section-label-num">${s.num}</span>
        <span class="section-label-line"></span>
        <span class="section-label-text">${tr(s.label)}</span>
      </div>
      <h2 class="section-title" id="${s.id}-title">${tr(s.title)}</h2>
      ${s.intro ? `<p class="section-intro">${tr(s.intro)}</p>` : ''}
    `;
  });
}
