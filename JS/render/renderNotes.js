/* ═══════════════════════════════════════════
   render/renderNotes.js — 07 · NOTES: LinkedIn posts
═══════════════════════════════════════════ */

import { notes } from '../../data/notes.js';
import { ui } from '../../data/ui.js';
import { getLocale, tr } from '../i18n.js';
import { icon } from './icons.js';

export function renderNotes() {
  const root = document.getElementById('notes-body');
  if (!root) return;
  const s = ui[getLocale()].notes;

  root.innerHTML = `
    <ul class="notes-grid">
      ${notes.map((n, i) => `
        <li class="note card rv" data-i="${i}">
          <p class="meta-line">${tr(n.tag)}${n.date ? ` · ${tr(n.date)}` : ''}</p>
          <h3 class="note-title"><a class="note-link" href="${n.url}" target="_blank" rel="noopener noreferrer">${tr(n.title)}<span class="sr-only"> — ${s.read}</span></a></h3>
          <span class="note-cta" aria-hidden="true">${s.read} ${icon('external', 12)}</span>
        </li>`).join('')}
    </ul>`;
}
