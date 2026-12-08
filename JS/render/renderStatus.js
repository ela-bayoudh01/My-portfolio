/* ═══════════════════════════════════════════
   render/renderStatus.js — 01 · STATUS: console-style panel
═══════════════════════════════════════════ */

import { status } from '../../data/status.js';
import { tr } from '../i18n.js';

export function renderStatus() {
  const root = document.getElementById('status-body');
  if (!root) return;
  root.innerHTML = `
    <dl class="status-panel card bracketed rv">
      ${status.map(row => `
        <div class="status-row">
          <dt>${tr(row.key)}</dt>
          <dd>${row.live ? '<span class="status-dot" aria-hidden="true"></span>' : ''}${tr(row.value)}</dd>
        </div>`).join('')}
    </dl>`;
}
