/* ═══════════════════════════════════════════
   navigation.js — Nodes rail: active section, travelling packet, mobile menu
   Rail links are re-rendered on a language switch, so they're always looked up live.
═══════════════════════════════════════════ */

import { sections } from '../data/ui.js';

let nav, activeId = 'home';

const links = () => [...nav.querySelectorAll('a[href^="#"]')];

// Lights the line up to the active node and moves the packet onto it (CSS transitions).
function placePacket() {
  const dot = nav.querySelector('a.active .node-dot');
  if (dot) nav.style.setProperty('--node-y', `${dot.offsetTop + dot.offsetHeight / 2}px`);
}

function setActive(id) {
  activeId = id;
  links().forEach(link => {
    const on = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('active', on);
    if (on) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  placePacket();
}

export function initNav() {
  const rail = document.getElementById('rail');
  const toggle = document.getElementById('nav-toggle');
  nav = rail.querySelector('.rail-nav');

  /* Mobile menu: the rail itself slides in */
  const setOpen = open => {
    rail.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  };
  toggle.addEventListener('click', () => setOpen(!rail.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && rail.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  matchMedia('(min-width: 1024px)').addEventListener('change', () => setOpen(false));

  /* Active section = the one crossing a thin band at mid-viewport */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
  }, { rootMargin: '-45% 0px -54% 0px' });
  sections
    .map(s => document.getElementById(s.id))
    .filter(Boolean)
    .forEach(section => observer.observe(section));

  setActive(activeId);
  window.addEventListener('resize', placePacket, { passive: true });
  document.fonts?.ready.then(placePacket); // web-font swap shifts node positions
}

// After a language switch the rail is re-rendered: restore the active node and re-measure.
export function refreshNav() {
  if (nav) setActive(activeId);
}
