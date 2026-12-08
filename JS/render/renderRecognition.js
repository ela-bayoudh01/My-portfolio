/* ═══════════════════════════════════════════
   render/renderRecognition.js — 05 · VALIDATED: awards as validated alerts + certifications
═══════════════════════════════════════════ */

import { awards, certifications, courses } from '../../data/awards.js';
import { ui } from '../../data/ui.js';
import { getLocale, tr } from '../i18n.js';

function listHTML(items) {
  return items.map(c => `
    <li class="cert-row">
      <span class="cert-title">${tr(c.title)}</span>
      <span class="cert-issuer">${tr(c.issuer)}</span>
      <span class="cert-date">${tr(c.date)}</span>
    </li>`).join('');
}

export function renderRecognition() {
  const root = document.getElementById('recognition-body');
  if (!root) return;
  const s = ui[getLocale()].recognition;

  root.innerHTML = `
    <div class="alerts">
      ${awards.map((a, i) => {
        const sev = a.place === 1 ? 'critical' : 'high';
        return `
          <article class="alert-card card bracketed rv" data-i="${i}" data-sev="${sev}">
            <p class="meta-line">
              <span class="badge" data-sev="${sev}">${s[sev]}</span>
              ${a.place === 1 ? s.first : s.second} · ${tr(a.date)}
            </p>
            <h3 class="alert-title">${tr(a.title)}</h3>
            <p class="alert-org">${a.org}</p>
            <p class="alert-line">${tr(a.line)}</p>
          </article>`;
      }).join('')}
    </div>
    <div class="certs">
      <h3 class="certs-title">${s.certifications}</h3>
      <ul class="cert-list">${listHTML(certifications)}</ul>
      <h3 class="certs-title certs-title--minor">${s.courses}</h3>
      <ul class="cert-list cert-list--minor">${listHTML(courses)}</ul>
    </div>`;
}
