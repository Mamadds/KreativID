// Generates KreativID logo SVGs with text converted to outlines (Space Grotesk, OFL).
// Usage: node gen.cjs <fontDir> <outDir>
const fs = require('fs');
const path = require('path');
const opentype = require('opentype.js');

const [fontDir, outDir] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const Medium = opentype.loadSync(path.join(fontDir, 'SpaceGrotesk-Medium.ttf'));
const Bold = opentype.loadSync(path.join(fontDir, 'SpaceGrotesk-Bold.ttf'));

const C = { blue: '#414cf1', lime: '#e5f2ac', ink: '#1d2027', paper: '#faf9f5', white: '#ffffff' };
const r = (n) => Math.round(n * 100) / 100;

// Lay out text like CSS: kerning on, letter-spacing added after every character.
function layout(font, text, size, tracking, x0, baseline) {
  const glyphs = font.stringToGlyphs(text);
  const scale = size / font.unitsPerEm;
  let x = x0;
  const items = [];
  for (let i = 0; i < glyphs.length; i++) {
    const g = glyphs[i];
    const p = g.getPath(x, baseline, size);
    items.push({ ch: text[i], path: p, bbox: p.getBoundingBox() });
    let adv = g.advanceWidth * scale;
    if (i < glyphs.length - 1) adv += font.getKerningValue(g, glyphs[i + 1]) * scale;
    x += adv + tracking;
  }
  return { items, endX: x };
}
const pathD = (items) => items.map((it) => it.path.toPathData(2)).join('');
function union(boxes) {
  return boxes.reduce((a, b) => ({ x1: Math.min(a.x1, b.x1), y1: Math.min(a.y1, b.y1), x2: Math.max(a.x2, b.x2), y2: Math.max(a.y2, b.y2) }));
}
// Rounded rect with per-corner radii (tl, tr, br, bl).
function rrect(x, y, w, h, [tl, tr, br, bl]) {
  return `M${r(x + tl)} ${r(y)}H${r(x + w - tr)}A${tr} ${tr} 0 0 1 ${r(x + w)} ${r(y + tr)}V${r(y + h - br)}A${br} ${br} 0 0 1 ${r(x + w - br)} ${r(y + h)}H${r(x + bl)}A${bl} ${bl} 0 0 1 ${r(x)} ${r(y + h - bl)}V${r(y + tl)}A${tl} ${tl} 0 0 1 ${r(x + tl)} ${r(y)}Z`;
}
const svg = (vb, body, title) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(r).join(' ')}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;

// ---------- Wordmark: "KreativID." (header: 37px, 700, letter-spacing -2.8px, dot 7px, margin 3px)
function wordmark(colKreativ, colID) {
  const size = 100;
  const k = size / 37;
  const { items, endX } = layout(Bold, 'KreativID', size, -2.8 * k, 0, 0);
  const dotD = 7 * k;
  const cx = endX + 3 * k + dotD / 2;
  const cy = -dotD / 2;
  const box = union([...items.map((i) => i.bbox), { x1: cx - dotD / 2, y1: cy - dotD / 2, x2: cx + dotD / 2, y2: cy + dotD / 2 }]);
  const pad = 2;
  const vb = [box.x1 - pad, box.y1 - pad, box.x2 - box.x1 + 2 * pad, box.y2 - box.y1 + 2 * pad];
  const body = `<path fill="${colKreativ}" d="${pathD(items.slice(0, 7))}"/><path fill="${colID}" d="${pathD(items.slice(7))}"/><circle fill="${colID}" cx="${r(cx)}" cy="${r(cy)}" r="${r(dotD / 2)}"/>`;
  return { vb, body };
}

// ---------- "iD" monogram with arrow (hero badge: iD 66px 500 tracking -7px; arrow heavier than the site's 32px)
function monogram(x0, baseline, size, opts = {}) {
  const k = size / 66;
  const font = opts.bold ? Bold : Medium;
  const { items, endX } = layout(font, 'iD', size, (opts.tracking ?? -7) * k, x0, baseline);
  const parts = [{ d: pathD(items), box: union(items.map((i) => i.bbox)) }];
  if (opts.arrow !== false) {
    const aSize = (opts.arrowSize ?? 40) * k;
    const a = layout(Bold, '↗', aSize, 0, 0, 0).items[0];
    // place: left edge just after D, top aligned slightly above the cap height of D
    const dBox = items[1].bbox;
    const dx = endX + (opts.arrowGap ?? 1) * k - a.bbox.x1;
    const dy = dBox.y1 - (opts.arrowRise ?? 1) * k - a.bbox.y1;
    const ap = layout(Bold, '↗', aSize, 0, dx, dy).items[0];
    parts.push({ d: ap.path.toPathData(2), box: ap.bbox });
  }
  return { d: parts.map((p) => p.d).join(''), box: union(parts.map((p) => p.box)) };
}
// Build a monogram centred on (cx, cy) by its visual bounding box.
function centredMonogram(cx, cy, size, opts) {
  const m0 = monogram(0, 0, size, opts);
  const w = m0.box.x2 - m0.box.x1, h = m0.box.y2 - m0.box.y1;
  const x0 = cx - w / 2 - m0.box.x1 + (opts.nudgeX ?? 0);
  const b0 = cy - h / 2 - m0.box.y1 + (opts.nudgeY ?? 0);
  return monogram(x0, b0, size, opts);
}

const out = {};
// Wordmarks
const wm = [
  ['kreativid-wordmark.svg', C.ink, C.blue, 'KreativID'],
  ['kreativid-wordmark-on-dark.svg', C.paper, C.lime, 'KreativID'],
  ['kreativid-wordmark-black.svg', C.ink, C.ink, 'KreativID'],
  ['kreativid-wordmark-white.svg', C.white, C.white, 'KreativID'],
];
for (const [name, a, b, t] of wm) { const w = wordmark(a, b); out[name] = svg(w.vb, w.body, t); }

// Badge (as on the site, unrotated): 133 box, radii 12/12/45/12, lime fill, blue hairline border
{
  const S = 133, bw = 1.25, pad = 2;
  const m = centredMonogram(S / 2, S / 2, 66, { nudgeX: -1 });
  const body = `<path fill="${C.lime}" stroke="${C.blue}" stroke-width="${bw}" d="${rrect(0, 0, S, S, [12, 12, 45, 12])}"/><path fill="${C.blue}" d="${m.d}"/>`;
  out['kreativid-badge.svg'] = svg([-pad, -pad, S + 2 * pad, S + 2 * pad], body, 'KreativID iD');
}
// Square avatar / app icon: full-bleed lime square, monogram centred (for profile pictures and apple-touch-icon)
{
  const S = 1024;
  const m = centredMonogram(S / 2, S / 2, 66 * 8.3, { nudgeX: -10 });
  out['kreativid-avatar.svg'] = svg([0, 0, S, S], `<rect width="${S}" height="${S}" fill="${C.lime}"/><path fill="${C.blue}" d="${m.d}"/>`, 'KreativID');
}
// Favicon: 32 grid, lime rounded square, bold "iD" without arrow for legibility at 16-48 px
{
  const S = 32;
  const m = centredMonogram(S / 2, S / 2 + 0.3, 27, { bold: true, arrow: false, tracking: -4 });
  out['favicon.svg'] = svg([0, 0, S, S], `<path fill="${C.lime}" d="${rrect(0, 0, S, S, [4, 4, 11, 4])}"/><path fill="${C.blue}" d="${m.d}"/>`, 'KreativID');
}
for (const [name, content] of Object.entries(out)) fs.writeFileSync(path.join(outDir, name), content);
console.log(Object.keys(out).join('\n'));
