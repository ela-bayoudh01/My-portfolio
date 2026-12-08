/* ═══════════════════════════════════════════
   render/renderProfile.js — Hero, rail, contact, footer
═══════════════════════════════════════════ */

import { hero, rail, contact, footer } from '../../data/profile.js';
import { sections, ui } from '../../data/ui.js';
import { icon } from './icons.js';
import { getLocale, tr } from '../i18n.js';

const external = href => (href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : '');

function socialLinks(keys) {
  return contact.links
    .filter(l => keys.includes(l.icon))
    .map(l => `<a class="icon-link" href="${l.href}"${external(l.href)} aria-label="${tr(l.label)}">${icon(l.icon, 18)}</a>`)
    .join('');
}

// Words become spans so the kinetic effect can scramble them; one screen-reader copy carries the sentence.
function headlineHTML(text) {
  const words = text.split(' ');
  const spans = words
    .map((w, i) => `<span class="w${i === words.length - 1 ? ' accent' : ''}">${w}</span>`)
    .join(' ');
  return `<span class="sr-only">${text}</span><span class="kinetic" aria-hidden="true">${spans}</span>`;
}

export function renderHero() {
  const headline = document.getElementById('hero-headline');
  if (!headline) return;

  document.getElementById('hero-label').textContent = tr(sections[0].label);
  document.getElementById('hero-eyebrow').textContent = tr(hero.eyebrow);
  headline.innerHTML = headlineHTML(tr(hero.headline));
  document.getElementById('hero-sub').textContent = tr(hero.sub);
  document.getElementById('hero-icons').innerHTML = socialLinks(['github', 'linkedin']);
  document.getElementById('hero-metrics').innerHTML = hero.metrics.map(m => `
    <li class="metric card bracketed">
      <span class="metric-ref">${tr(m.ref)}</span>
      <span class="metric-value tabular-nums">${m.value}</span>
      <span class="metric-label">${tr(m.label)}</span>
    </li>
  `).join('');
}

export function renderRail() {
  const role = document.getElementById('rail-role');
  if (!role) return;
  role.textContent = tr(rail.role);
  document.getElementById('rail-socials').innerHTML = socialLinks(['email', 'linkedin', 'github']);
  document.getElementById('rail-nodes').innerHTML = sections.map(s => `
    <li><a href="#${s.id}">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="node-num" aria-hidden="true">${s.num}</span>
      <span class="node-label">${tr(s.label)}</span>
      <span class="node-name">${tr(s.name)}</span>
    </a></li>`).join('');
}

export function renderContact() {
  const root = document.getElementById('contact-body');
  if (!root) return;
  const s = ui[getLocale()].contact;
  const cv = ui[getLocale()].hero.downloadCv;

  root.innerHTML = `
    <p class="contact-lead">${tr(contact.lead)}</p>
    <div class="contact-grid">
      <ul class="contact-list">
        ${contact.links.map((l, i) => `
          <li class="contact-row card rv" data-i="${i}">
            <span class="contact-icon" aria-hidden="true">${icon(l.icon, 18)}</span>
            <span class="contact-label">${tr(l.label)}</span>
            <a class="contact-value" href="${l.href}"${external(l.href)}>${l.value}</a>
            ${l.copy ? `<button type="button" class="icon-link contact-copy" data-copy="${l.value}" aria-label="${s.copy}">${icon('copy', 16)}</button>` : ''}
          </li>`).join('')}
      </ul>
      <a href="CV_Ela-Bayoudh_EN.pdf" download data-cv-download class="btn-primary contact-cv">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        <span>${cv}</span>
      </a>
    </div>`;
}

// One delegated listener; the toast is a polite live region so the result is announced.
export function initContact() {
  const toast = document.getElementById('toast');
  let timer;
  const show = msg => {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
  };
  document.addEventListener('click', async e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const s = ui[getLocale()].contact;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      show(s.copied);
    } catch {
      show(s.copyFailed);
    }
  });
}

export function renderFooter() {
  const copy = document.getElementById('footer-copy');
  const links = document.getElementById('footer-links');
  if (!copy) return;
  copy.textContent = tr(footer.copy);
  links.innerHTML = footer.links.map(l => `<a href="${l.href}"${external(l.href)}>${tr(l.label)}</a>`).join('');
}
