/* ═══════════════════════════════════════════
   kinetic.js — Hero headline: scattered mono glyphs resolve into the sentence.
   Runs once on first load (≤700ms). Skipped under reduced motion.
   The real text is never split: each word only toggles a class and shows an overlay
   glyph string (CSS ::after), so shaping and line wrapping never change.
═══════════════════════════════════════════ */

const GLYPHS = '01<>/\\{}[]#*+=-_:;$%&@!?';
const scramble = length => Array.from({ length }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join('');

export function playHeadline(h1) {
  if (!h1 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const words = [...h1.querySelectorAll('.kinetic .w')];
  const resolveAt = words.map((word, i) => {
    word.classList.add('scr');
    word.dataset.g = scramble(word.textContent.length);
    word.style.setProperty('--dx', `${(Math.random() - 0.5) * 0.4}em`);
    word.style.setProperty('--dy', `${(Math.random() - 0.5) * 0.5}em`);
    return 100 + (i / words.length) * 450 + Math.random() * 150;
  });

  const start = performance.now();
  let lastShuffle = start;
  const frame = now => {
    const shuffle = now - lastShuffle > 45;
    if (shuffle) lastShuffle = now;
    let pending = 0;
    words.forEach((word, i) => {
      if (!word.classList.contains('scr')) return;
      if (now - start >= resolveAt[i]) return word.classList.remove('scr');
      pending++;
      if (shuffle) word.dataset.g = scramble(word.textContent.length);
    });
    if (pending) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  // rAF is throttled in background tabs; never leave the headline scrambled.
  setTimeout(() => words.forEach(word => word.classList.remove('scr')), 900);
}
