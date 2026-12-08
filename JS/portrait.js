/* ═══════════════════════════════════════════
   portrait.js — ASCII portrait generated once from profile.webp.
   The real <img> stays underneath; hover / focus / tap reveals it (CSS).
═══════════════════════════════════════════ */

// Glyphs sorted by ink density (dark → bright).
const RAMP = ' .`-:\'_,^=;><+!rc*/z?sLTv)J7(|Fi{C}fI31tlu[neoZ5Yxjya]2ESwqkP6h9d4VpOGbUAKXHm8RD#$Bg0MNWQ%&@';
const COLS = 60;
const CHAR_ASPECT = 0.6;        // mono glyph width / height
const BG_CUT = 0.2;             // darker than this = background → blank
const LUM_HI = 0.6;
const LOCAL_GAIN = 0.45;        // local contrast: features vs their neighbourhood
const OTHER_WEIGHT = 0.4;       // non-skin areas (hijab, clothes) dimmed so the face leads
// Face oval in the cropped profile.webp (fractions of width / height). Re-check if the photo changes.
const FACE = { cx: 0.5, cy: 0.36, rx: 0.22, ry: 0.25 };

const clamp01 = v => Math.min(1, Math.max(0, v));

function hue(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (!d) return 0;
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}

// 1 inside the face oval, easing to 0 over `fade` (in oval radii) outside it.
function faceOval(x, y, cols, rows, fade) {
  const nx = (x / cols - FACE.cx) / FACE.rx, ny = (y / rows - FACE.cy) / FACE.ry;
  return 1 - clamp01((Math.hypot(nx, ny) - 1) / fade);
}

// Skin hues sit around 10–35°; the pink scarf (~355°) and blue clothes (~210°) do not.
function skinWeight(r, g, b, inOval) {
  const max = Math.max(r, g, b), sat = max ? (max - Math.min(r, g, b)) / max : 0;
  if (sat < 0.15) return inOval > 0.9 ? 1 : 0; // teeth / highlights inside the face only
  const h = hue(r, g, b);
  if (h >= 9 && h <= 35) return 1;
  if (h >= 5 && h < 9) return (h - 5) / 4;
  if (h > 35 && h <= 40) return (40 - h) / 5;
  return 0;
}

function toneMap(px, cols, rows) {
  const lum = [];
  for (let i = 0; i < px.length; i += 4) lum.push((0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255);

  return lum.map((l, i) => {
    const x = i % cols, y = Math.floor(i / cols);
    const r = px[i * 4] / 255, g = px[i * 4 + 1] / 255, b = px[i * 4 + 2] / 255;
    const core = faceOval(x, y, cols, rows, 0.2);
    const soft = faceOval(x, y, cols, rows, 0.7);

    // Background = dark navy outside the face. Dark features inside the face are never blanked.
    const h = hue(r, g, b);
    if (core < 0.5 && l < BG_CUT && h > 190 && h < 245) return 0;

    let sum = 0, n = 0;
    for (let dy = -3; dy <= 3; dy++) {
      for (let dx = -3; dx <= 3; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && ny >= 0 && nx < cols && ny < rows) { sum += lum[ny * cols + nx]; n++; }
      }
    }
    const global = (l - BG_CUT) / (LUM_HI - BG_CUT);
    let v = Math.pow(clamp01(global + LOCAL_GAIN * 4 * (l - sum / n)), 0.75);
    // Inside the face, lift the floor: eyes and brows become light strokes, not holes.
    v = v * (1 - 0.3 * core) + 0.3 * core;
    // Eyes, brows and lips aren't skin-hued: never dim them inside the face.
    const skin = Math.max(core, skinWeight(r, g, b, core));
    return v * (OTHER_WEIGHT + (1 - OTHER_WEIGHT) * skin) * (0.65 + 0.35 * soft);
  });
}

async function draw(button, img, canvas) {
  await img.decode();
  try { await document.fonts.load('10px "Geist Mono"'); } catch {}

  const w = button.clientWidth, h = button.clientHeight;
  const cellW = w / COLS, cellH = cellW / CHAR_ASPECT;
  const rows = Math.floor(h / cellH);

  const sample = document.createElement('canvas');
  sample.width = COLS;
  sample.height = rows;
  const sctx = sample.getContext('2d', { willReadFrequently: true });
  sctx.imageSmoothingQuality = 'high';
  sctx.drawImage(img, 0, 0, COLS, rows);
  const tones = toneMap(sctx.getImageData(0, 0, COLS, rows).data, COLS, rows); // throws if cross-origin

  const styles = getComputedStyle(document.documentElement);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.fillStyle = styles.getPropertyValue('--ink').trim();
  ctx.fillRect(0, 0, w, h);
  ctx.font = `${cellH}px "Geist Mono", monospace`;
  ctx.textBaseline = 'top';
  ctx.fillStyle = styles.getPropertyValue('--violet').trim();

  // Brightness is carried by glyph density and, more strongly, by glyph opacity.
  const offsetY = (h - rows * cellH) / 2;
  tones.forEach((t, i) => {
    const ch = RAMP[Math.min(RAMP.length - 1, Math.floor(t * RAMP.length))];
    if (ch === ' ') return;
    ctx.globalAlpha = 0.25 + 0.75 * t;
    ctx.fillText(ch, (i % COLS) * cellW, offsetY + Math.floor(i / COLS) * cellH);
  });
  ctx.globalAlpha = 1;

  button.classList.add('ascii-ready');
}

export function initPortrait(button) {
  if (!button) return;
  const img = button.querySelector('img');
  const canvas = button.querySelector('canvas');

  button.addEventListener('click', () => {
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
  });

  // Off the critical path; if anything fails the real photo simply stays visible.
  const run = () => draw(button, img, canvas).catch(() => {});
  if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 1500 });
  else setTimeout(run, 300);
}
