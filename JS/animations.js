/* ═══════════════════════════════════════════
   js/animations.js — Reveals, count-ups, decrypt labels, scroll progress, card spotlight
   Every effect is skipped under prefers-reduced-motion; elements then render in their final state.
═══════════════════════════════════════════ */

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const GLYPHS = '01<>/\\{}[]#*+=-_:;$%&@!?';
const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
const easeOut = t => 1 - Math.pow(1 - t, 3);

// Runs fn once per element, the first time it is visible enough.
function onceVisible(selector, fn, threshold) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    fn(e.target);
  }), { threshold });
  document.querySelectorAll(selector).forEach(el => io.observe(el));
}

// Stagger index for reveals: data-i → --i, set through the CSSOM so the CSP needs no inline styles.
export function applyStagger(scope = document) {
  scope.querySelectorAll('[data-i]').forEach(el => el.style.setProperty('--i', el.dataset.i));
}

/* ── Reveals: CSS scroll-driven (animation-timeline: view()) where supported;
      otherwise this IntersectionObserver fallback toggles .is-in on each .rv ── */
let revealIO;

export function initReveal() {
  if (reduced() || CSS.supports('animation-timeline: view()')) return;
  document.documentElement.classList.add('js-reveal');
  revealIO = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    revealIO.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  const observe = () => document.querySelectorAll('.rv:not(.is-in)').forEach(el => revealIO.observe(el));
  observe();
  // Filters and language switches re-render markup: pick up the new elements too.
  new MutationObserver(observe).observe(document.getElementById('main'), { childList: true, subtree: true });
}

// A language switch rebuilds content in place: show it as-is instead of replaying reveals.
export function markAllRevealed() {
  if (revealIO) document.querySelectorAll('.rv').forEach(el => el.classList.add('is-in'));
}

/* ── Metric count-up (900ms, once). "81% → 0.5%" counts the second figure down from the first. ── */
function countUp(el) {
  const final = el.textContent;
  const nums = final.match(/\d+(?:\.\d+)?/g);
  if (!nums) return;
  const isChange = final.includes('→') && nums.length === 2;
  const from = isChange ? [parseFloat(nums[0]), parseFloat(nums[0])] : nums.map(() => 0);
  const to = nums.map(parseFloat);
  const decimals = nums.map(n => (n.split('.')[1] || '').length);
  const start = performance.now();

  const frame = now => {
    if (!el.isConnected) return; // re-rendered by a language switch
    const k = easeOut(Math.min(1, (now - start) / 900));
    let i = 0;
    el.textContent = final.replace(/\d+(?:\.\d+)?/g, () => {
      const v = from[i] + (to[i] - from[i]) * k;
      return v.toFixed(decimals[i++]);
    });
    if (k < 1) requestAnimationFrame(frame);
    else el.textContent = final;
  };
  requestAnimationFrame(frame);
}

export function initCountUp() {
  if (!reduced()) onceVisible('.metric-value', countUp, 0.6);
}

/* ── Section labels: random mono glyphs resolve into the label (350ms, once) ── */
function decrypt(el) {
  const final = el.textContent;
  const start = performance.now();
  const frame = now => {
    if (!el.isConnected) return;
    const t = Math.min(1, (now - start) / 350);
    const shown = Math.floor(t * final.length);
    el.textContent = final.slice(0, shown) + [...final.slice(shown)].map(c => (c === ' ' ? c : glyph())).join('');
    if (t < 1) requestAnimationFrame(frame);
    else el.textContent = final;
  };
  requestAnimationFrame(frame);
}

export function initDecrypt() {
  if (!reduced()) onceVisible('.section-label-text', decrypt, 1);
}

/* ── Scroll progress: CSS scroll(root) timeline where supported, else this listener ── */
export function initScrollProgress() {
  if (!reduced() && CSS.supports('animation-timeline: scroll()')) return;
  const bar = document.querySelector('.scroll-progress');
  if (!bar) return;
  let queued = false;
  const update = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty('--progress', max > 0 ? (scrollY / max).toFixed(4) : 0);
  };
  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

/* ── Pointer-tracked spotlight on every .card (one delegated listener). Fine pointers only. ── */
export function initSpotlight() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.addEventListener('pointermove', e => {
    const card = e.target.closest?.('.card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
    card.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
  }, { passive: true });
}
