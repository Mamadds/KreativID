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

// ---------- "KID." monogram (Kreative IDentity): K in ink, ID and the full stop in blue, as in "KreativID."
// Sizes are in em of the monogram's font size.
function monogram(x0, baseline, size, opts = {}) {
  const font = opts.bold ? Bold : Medium;
  const { items, endX } = layout(font, 'KID', size, (opts.tracking ?? -0.03) * size, x0, baseline);
  const ink = { d: items[0].path.toPathData(2), box: items[0].bbox };
  const blue = [{ d: pathD(items.slice(1)), box: union(items.slice(1).map((i) => i.bbox)) }];
  if (opts.arrow === true) {
    const aSize = (opts.arrowSize ?? 0.5) * size;
    const a = layout(Bold, '\u2197', aSize, 0, 0, 0).items[0];
    const dBox = items[2].bbox;
    // left edge just after the D, top aligned with the top of the D
    const dx = endX + (opts.arrowGap ?? 0.06) * size - a.bbox.x1;
    const dy = dBox.y1 - (opts.arrowRise ?? 0) * size - a.bbox.y1;
    const ap = layout(Bold, '\u2197', aSize, 0, dx, dy).items[0];
    blue.push({ d: ap.path.toPathData(2), box: ap.bbox });
  }
  let dot = null;
  if (opts.dot !== false) {
    // round full stop on the baseline, like the wordmark's dot (scaled for the Medium weight)
    const dd = (opts.dotSize ?? 0.17) * size;
    const cx = endX + (opts.dotGap ?? 0.07) * size + dd / 2;
    dot = { cx, cy: baseline - dd / 2, r: dd / 2 };
    blue.push({ d: '', box: { x1: cx - dd / 2, y1: baseline - dd, x2: cx + dd / 2, y2: baseline } });
  }
  return { ink: ink.d, blue: blue.map((p) => p.d).join(''), dot, box: union([ink.box, ...blue.map((p) => p.box)]) };
}
// Fit the monogram inside maxW x maxH and centre it on (cx, cy) by its visual bounding box.
function fittedMonogram(cx, cy, maxW, maxH, opts = {}) {
  const m100 = monogram(0, 0, 100, opts);
  const w100 = m100.box.x2 - m100.box.x1, h100 = m100.box.y2 - m100.box.y1;
  const size = 100 * Math.min(maxW / w100, maxH / h100);
  const m0 = monogram(0, 0, size, opts);
  const w = m0.box.x2 - m0.box.x1, h = m0.box.y2 - m0.box.y1;
  return monogram(cx - w / 2 - m0.box.x1 + (opts.nudgeX ?? 0), cy - h / 2 - m0.box.y1 + (opts.nudgeY ?? 0), size, opts);
}
const monoPaths = (m, inkCol = C.ink, blueCol = C.blue) => `<path fill="${inkCol}" d="${m.ink}"/><path fill="${blueCol}" d="${m.blue}"/>` + (m.dot ? `<circle fill="${blueCol}" cx="${r(m.dot.cx)}" cy="${r(m.dot.cy)}" r="${r(m.dot.r)}"/>` : '');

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
  const m = fittedMonogram(S / 2, S / 2, 98, 62, { nudgeX: -1 });
  const body = `<path fill="${C.lime}" stroke="${C.blue}" stroke-width="${bw}" d="${rrect(0, 0, S, S, [12, 12, 45, 12])}"/>${monoPaths(m)}`;
  out['kreativid-badge.svg'] = svg([-pad, -pad, S + 2 * pad, S + 2 * pad], body, 'KreativID KID.');
}
// Square avatar / app icon: full-bleed lime square, monogram centred and kept inside the circle crop
{
  const S = 1024;
  const m = fittedMonogram(S / 2, S / 2, 660, 400, {});
  out['kreativid-avatar.svg'] = svg([0, 0, S, S], `<rect width="${S}" height="${S}" fill="${C.lime}"/>${monoPaths(m)}`, 'KreativID');
}
// Favicon: 32 grid, lime rounded square, bold "KID" without the full stop for legibility at 16-48 px
{
  const S = 32;
  const m = fittedMonogram(S / 2, S / 2, 28.5, 22, { bold: true, dot: false, tracking: 0.01 });
  out['favicon.svg'] = svg([0, 0, S, S], `<path fill="${C.lime}" d="${rrect(0, 0, S, S, [4, 4, 11, 4])}"/>${monoPaths(m)}`, 'KreativID');
}
for (const [name, content] of Object.entries(out)) fs.writeFileSync(path.join(outDir, name), content);
console.log(Object.keys(out).join('\n'));
