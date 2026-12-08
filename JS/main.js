/* ═══════════════════════════════════════════
   js/main.js — Entry point
   Renders data-driven sections, then boots interactive modules
═══════════════════════════════════════════ */

import { initNav, refreshNav } from './navigation.js';
import { initReveal, initSpotlight, markAllRevealed, initCountUp, initDecrypt, initScrollProgress, applyStagger } from './animations.js';
import { initTopology }     from './topology.js';
import { playHeadline }     from './kinetic.js';
import { initPortrait }     from './portrait.js';

import { renderHero, renderRail, renderContact, initContact, renderFooter } from './render/renderProfile.js';
import { renderStatus }      from './render/renderStatus.js';
import { renderCases, initCases } from './render/renderCases.js';
import { initCaseFile, refreshCaseFile } from './render/caseFile.js';
import { renderExperience, initExperience } from './render/renderExperience.js';
import { renderSkills, initSkills } from './render/renderSkills.js';
import { renderRecognition } from './render/renderRecognition.js';
import { renderEducation }   from './render/renderEducation.js';
import { renderNotes }       from './render/renderNotes.js';
import { applyUiStrings, applyCvLinks, renderSectionHeads } from './render/renderChrome.js';
import { getLocale, setLocale, onLocaleChange } from './i18n.js';

function renderContent() {
  renderRail();
  renderHero();
  renderSectionHeads();
  renderStatus();
  renderCases();
  renderExperience();
  renderSkills();
  renderRecognition();
  renderEducation();
  renderNotes();
  renderContact();
  renderFooter();
  refreshCaseFile();
  // Last: fills [data-i18n] text and CV links, including those inside freshly rendered markup
  applyUiStrings(getLocale());
  applyCvLinks(getLocale());
  applyStagger();
}

function updateLangButtons() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === getLocale();
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.lang = getLocale();

  // Inject data-driven content first, so nav and interactions can bind to it
  renderContent();
  initCases();
  initExperience();
  initSkills();
  initContact();
  initCaseFile();

  // Hero: headline resolves once, topology draws itself, portrait is generated off the critical path
  playHeadline(document.getElementById('hero-headline'));
  initTopology(document.getElementById('hero-topo'));
  initPortrait(document.querySelector('.portrait'));

  initNav();
  initReveal();
  initCountUp();
  initDecrypt();
  initScrollProgress();
  initSpotlight();

  // Language switcher
  updateLangButtons();
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLocale(btn.dataset.lang));
  });

  onLocaleChange(() => {
    renderContent();         // hero re-renders static: the headline effect plays once per visit
    markAllRevealed();
    updateLangButtons();
    refreshNav();
  });
});
