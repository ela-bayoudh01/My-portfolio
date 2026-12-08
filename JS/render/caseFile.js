/* ═══════════════════════════════════════════
   render/caseFile.js — Case-file view in a native <dialog> (focus trap, Esc, inert page)
   Deep-linkable: #case/<id>. Opening is a hash navigation, so Back closes it.
═══════════════════════════════════════════ */

import { projects } from '../../data/projects.js';
import { ui } from '../../data/ui.js';
import { getLocale, tr } from '../i18n.js';
import { diagramSVG } from './diagram.js';
import { icon } from './icons.js';
import { datacenterHTML, mountDatacenter } from './dcTopology.js';

let dialog, body, current = null, openedByClick = false, unmount = null;

const LINK_ICON = { repo: 'github', 'team-repo': 'github', video: 'play' };

function linkHTML(l) {
  return `<li><a class="cf-link" href="${l.url}" target="_blank" rel="noopener noreferrer">
    ${icon(LINK_ICON[l.kind] || 'external', 16)}<span>${tr(l.label)}</span>${icon('external', 12)}</a></li>`;
}

function imageHTML(img) {
  return `<li><figure class="cf-shot">
    <a href="${img.src}" target="_blank" rel="noopener">
      <img src="${img.src}" width="${img.w}" height="${img.h}" alt="${tr(img.alt).replace(/"/g, '&quot;')}" loading="lazy" decoding="async"/></a>
    <figcaption>${tr(img.caption)}</figcaption></figure></li>`;
}

function evidenceHTML(list) {
  const images = list.filter(e => e.kind === 'image');
  const others = list.filter(e => e.kind !== 'image');
  return `${others.length ? `<ul class="cf-links">${others.map(linkHTML).join('')}</ul>` : ''}
    ${images.length ? `<ul class="cf-gallery">${images.map(imageHTML).join('')}</ul>` : ''}`;
}

function caseHTML(p) {
  const t = ui[getLocale()].caseFile;
  const states = ui[getLocale()].state;
  const block = (label, html, cls = '') => `<section class="cf-section${cls}"><h3 class="cf-label">${label}</h3>${html}</section>`;
  const mine = p.diagram.nodes.some(n => n.kind === 'mine');
  const approach = tr(p.approach);
  const approachHTML = Array.isArray(approach)
    ? `<ul class="cf-list">${approach.map(a => `<li>${a}</li>`).join('')}</ul>`
    : `<p>${approach}</p>`;
  const figure = p.topology
    ? ''
    : `<figure class="cf-diagram">${diagramSVG(p.diagram)}${mine ? `<figcaption>${t.mine}</figcaption>` : ''}</figure>`;

  return `
    <header class="cf-head">
      <p class="meta-line">CASE-${p.number} · ${tr(p.meta)} ·
        <span class="badge" data-state="${p.state === 'done' ? 'ok' : 'live'}">${states[p.state]}</span></p>
      <h2 class="cf-title" id="case-file-title">${tr(p.title)}</h2>
    </header>
    ${block(t.context, `<p>${tr(p.context)}</p><p class="cf-role"><strong>${t.role}</strong> ${tr(p.role)}</p>`)}
    ${block(t.problem, `<p>${tr(p.problem)}</p>`)}
    ${block(t.approach, `${approachHTML}${figure}`)}
    ${p.topology ? block(t.architecture, datacenterHTML(p), ' cf-section--wide') : ''}
    ${p.evidence.length ? block(t.evidence, evidenceHTML(p.evidence), p.evidence.some(e => e.kind === 'image') ? ' cf-section--wide' : '') : ''}
    ${block(t.results, `<ul class="cf-results">${tr(p.results).map(r => `<li>${r}</li>`).join('')}</ul>`)}
    ${p.next ? block(t.next, `<p>${tr(p.next)}</p>`) : ''}
    ${p.links.length ? block(t.links, `<ul class="cf-links">${p.links.map(linkHTML).join('')}</ul>`) : ''}
    ${block(t.stack, `<ul class="chips">${p.stack.map(s => `<li>${s}</li>`).join('')}</ul>
      ${p.mitre ? `<p class="cf-mitre"><span class="meta-line">${t.mitre}</span> ${p.mitre.map(m => `<span class="badge" data-sev="info">${m}</span>`).join(' ')}</p>` : ''}`)}
  `;
}

function render(project) {
  unmount?.();
  body.innerHTML = caseHTML(project);
  unmount = project.topology ? mountDatacenter(body) : null;
}

function show(project) {
  current = project;
  dialog.classList.toggle('case-file--wide', !!project.topology);
  render(project);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function route() {
  const id = location.hash.match(/^#case\/([\w-]+)$/)?.[1];
  const project = id && projects.find(p => p.id === id);
  if (project) show(project);
  else if (dialog.open) {
    openedByClick = false;
    dialog.close();
  }
}

/* View Transitions: the clicked tile morphs into the panel, and back on close.
   Unsupported browsers and reduced motion get the plain open/close. */
const canMorph = () => 'startViewTransition' in document && !matchMedia('(prefers-reduced-motion: reduce)').matches;
const setName = (el, name = '') => { if (el) el.style.viewTransitionName = name; };
const inView = el => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };

function openFromTile(link, tile) {
  const project = projects.find(p => `#case/${p.id}` === link.hash);
  if (!project) return false;
  const panel = dialog.querySelector('.cf-panel');
  setName(tile, 'case');
  document.startViewTransition(() => {
    setName(tile);
    history.pushState(null, '', link.hash);
    show(project);
    setName(panel, 'case');
  }).finished.finally(() => setName(panel));
  return true;
}

function requestClose() {
  const tile = current && document.querySelector(`.case[data-id="${current.id}"]`);
  if (!tile || !canMorph() || !inView(tile)) return dialog.close();
  const panel = dialog.querySelector('.cf-panel');
  setName(panel, 'case');
  document.startViewTransition(() => {
    setName(panel);
    dialog.close();
    setName(tile, 'case');
  }).finished.finally(() => setName(tile));
}

function onClose() {
  const id = current?.id;
  unmount?.();
  unmount = null;
  current = null;
  if (location.hash.startsWith('#case/')) {
    // Opened from a link on the page → step back in history; opened from a shared URL → just clean the hash.
    if (openedByClick) history.back();
    else history.replaceState(null, '', '#cases');
  }
  openedByClick = false;
  document.querySelector(`.case[data-id="${id}"] .case-link`)?.focus({ preventScroll: true });
}

export function initCaseFile() {
  dialog = document.getElementById('case-file');
  if (!dialog) return;
  body = dialog.querySelector('.cf-body');
  dialog.querySelector('[data-close]').addEventListener('click', requestClose);
  dialog.addEventListener('click', e => { if (e.target === dialog) requestClose(); }); // backdrop
  dialog.addEventListener('cancel', e => { e.preventDefault(); requestClose(); }); // Esc
  dialog.addEventListener('close', onClose);
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#case/"]');
    if (!link) return;
    openedByClick = true;
    const tile = link.closest('.case');
    if (tile && canMorph() && openFromTile(link, tile)) e.preventDefault();
  });
  window.addEventListener('hashchange', route);
  route();
}

export function refreshCaseFile() {
  if (current && body) render(current);
}
