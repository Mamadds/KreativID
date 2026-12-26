// KreativID Facebook, phase 1: four short animated videos (Reels and feed, 1080x1920, 30 fps), FR + EN.
// Writes one animated HTML page per video plus motion-jobs.json; render-motion.cjs turns them into MP4.
// Usage: node facebook-motion.cjs <fontDir> <brandDir> <outDir> [--tiktok]
//   fontDir : SpaceGrotesk-Medium/Bold.ttf + Manrope-Regular/SemiBold/Bold.ttf (Google Fonts, OFL)
//   brandDir: the brand/ folder (kreativid-wordmark*.svg, kreativid-badge.svg)
//   --tiktok: writes the TikTok and Snapchat version instead (folder videos-9x16/ rather than reels/), see SAFE_CSS.
// Safe area: key text stays between y=380 and y=1390 (every scene is shifted down 90 px), so neither the Reels caption and buttons
// (bottom and right) nor the 4:5 crop of the feed (y 285 to 1635) ever cut it.
// No call to follow, like or join the Page: phase 1 only shows who KreativID is.
'use strict';
const fs = require('fs');
const path = require('path');

// Copies the fonts and logos the animated pages load into <srcDir>/assets.
function copyAssets(fontDir, brandDir, srcDir) {
  const assetDir = path.join(srcDir, 'assets');
  fs.mkdirSync(assetDir, { recursive: true });
  for (const f of ['SpaceGrotesk-Medium.ttf', 'SpaceGrotesk-Bold.ttf', 'Manrope-Regular.ttf', 'Manrope-SemiBold.ttf', 'Manrope-Bold.ttf'])
    fs.copyFileSync(path.join(fontDir, f), path.join(assetDir, f));
  for (const f of ['kreativid-wordmark.svg', 'kreativid-wordmark-on-dark.svg', 'kreativid-wordmark-white.svg', 'kreativid-badge.svg'])
    fs.copyFileSync(path.join(brandDir, f), path.join(assetDir, f));
}

const W = 1080, H = 1920, FPS = 30;
const NB = '\u00a0';

// ---------- icons (Lucide, ISC licence) ----------
const LUCIDE = {
  mobile: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  saas: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
  brand: '<path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"/><path d="m2.3 2.3 7.286 7.286"/><circle cx="11" cy="11" r="2"/>',
  data: '<path d="M12 16v5"/><path d="M16 14v7"/><path d="M20 10v11"/><path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"/><path d="M4 18v3"/><path d="M8 14v7"/>',
  film: '<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
};
const icon = (name, size, color, sw = 1.5) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LUCIDE[name]}</svg>`;
const SERVICE_ICONS = ['mobile', 'saas', 'brand', 'data', 'film'];

// ---------- copy (from the live site, src/lib/i18n.tsx and packages.tsx, and the social kit) ----------
const C = {
  fr: {
    top: 'STUDIO DIGITAL & BRAND INDÉPENDANT',
    orbit: 'PENSER · CRÉER · RÉPÉTER',
    kidLine: 'Une identité créative, pensée et codée.',
    hero: ['Pas de', 'copier-coller.', '<u>Du caractère</u>', 'codé<b>.</b>'],
    pitch: 'Applications mobiles, SaaS, identités de marque, tableaux de bord et films IA. Avec de la logique et du caractère.',
    names: ['Applications mobiles', 'SaaS & produits web', 'Marque & identité visuelle', 'Signal · Data & analyse', 'Off Script · Marketing digital & films IA'],
    short: ['APPS', 'SAAS', 'MARQUE', 'DATA', 'FILMS IA'],
    discLabel: 'NOTRE SAVOIR-FAIRE',
    disc: ['Cinq', 'disciplines.', '<em>Un regard</em>', '<em>commun.</em>'],
    discIntro: 'Nous réunissons le créatif et le technique.',
    services: [
      { cat: 'APPLICATIONS MOBILES', title: ['Le mobile,', 'plus humain.'], tags: ['iOS & Android', 'UX / UI design', 'Prototypage'] },
      { cat: 'SAAS & PRODUITS WEB', title: ['Grande vision.', 'SaaS malin.'], tags: ['Stratégie produit', 'Applications web', 'Design systems'] },
      { cat: 'MARQUE & IDENTITÉ VISUELLE', title: ['Une marque', '100' + NB + '% vous.'], tags: ['Stratégie de marque', 'Identité visuelle', 'Direction artistique'] },
      { cat: 'SIGNAL · DATA & ANALYSE', title: ['Vos données', 'prennent la parole.'], tags: ['Tableaux de bord', 'Analyse de données', 'Stratégie data'] },
      { cat: 'OFF SCRIPT · MARKETING DIGITAL & FILMS IA', title: ['Hors script.', 'À' + NB + 'l’écran.'], tags: ['Vidéos & films IA', 'Réseaux sociaux', 'Campagnes en ligne'] },
    ],
    sigLabel: 'SIGNAL · DATA & ANALYSE',
    sigHead: ['Vos chiffres', 'en savent déjà', 'beaucoup<b>.</b>'],
    sigSub: 'Nous les aidons à parler.',
    exLabel: 'PAR EXEMPLE',
    ex: [
      { title: 'Une boutique', text: 'Les produits qui se vendent le mieux, et quand le stock s’épuise.' },
      { title: 'Un restaurant', text: 'Les heures d’affluence et les plats les plus demandés.' },
      { title: 'Vos réseaux sociaux', text: 'Les publications qui vous amènent vraiment des clients.' },
    ],
    chart: { sales: 'VENTES PAR PRODUIT', best: 'N°' + NB + '1', stock: 'Stock', low: 'Bientôt en rupture', guests: 'CLIENTS PAR HEURE', hours: ['10h', '14h', '18h', '22h'], customers: 'Clients' },
    sigEnd: 'DATA & ANALYSE',
    sigTitle: ['Vos données', 'prennent la parole.'],
    processLabel: 'COMMENT ON SE DÉPLOIE',
    pHead: ['Pas de', 'boîte noire<b>.</b>'],
    pSub: ['Juste une bonne', 'collaboration.'],
    stepsLabel: '4 ÉTAPES',
    steps: [
      { title: 'Trouver l’étincelle.', desc: 'Nous écoutons, posons les bonnes questions et allons au cœur de votre idée.' },
      { title: 'Le rendre concret.', desc: 'Nous explorons, croquons et prototypons. Vous faites partie de la conversation.' },
      { title: 'Bien le construire.', desc: 'Design et développement se rejoignent, les détails recevant l’attention qu’ils méritent.' },
      { title: 'Le faire avancer.', desc: 'Le lancement est un début. Nous vous aidons à apprendre, affiner et préparer la suite.' },
    ],
  },
  en: {
    top: 'INDEPENDENT DIGITAL & BRAND STUDIO',
    orbit: 'THINK · MAKE · REPEAT',
    kidLine: 'A creative identity, designed and coded.',
    hero: ['Not off', 'the shelf.', '<u>Off the</u>', 'script<b>.</b>'],
    pitch: 'Mobile apps, SaaS, brand identities, data dashboards and AI-made films. With logic and character.',
    names: ['Mobile applications', 'SaaS & web products', 'Brand & visual identity', 'Signal · Data & analytics', 'Off Script · Digital marketing & AI film'],
    short: ['APPS', 'SAAS', 'BRAND', 'DATA', 'AI FILM'],
    discLabel: 'WHAT WE DO',
    disc: ['Five', 'disciplines.', '<em>One point</em>', '<em>of view.</em>'],
    discIntro: 'We bring the creative and the technical together.',
    services: [
      { cat: 'MOBILE APPLICATIONS', title: ['Mobile,', 'made human.'], tags: ['iOS & Android', 'UX / UI design', 'Prototyping'] },
      { cat: 'SAAS & WEB PRODUCTS', title: ['Big vision.', 'Smart SaaS.'], tags: ['Product strategy', 'Web applications', 'Design systems'] },
      { cat: 'BRAND & VISUAL IDENTITY', title: ['A brand', 'that’s all you.'], tags: ['Brand strategy', 'Visual identity', 'Art direction'] },
      { cat: 'SIGNAL · DATA & ANALYTICS', title: ['Your data,', 'finally talking.'], tags: ['Dashboards', 'Data analysis', 'Data strategy'] },
      { cat: 'OFF SCRIPT · DIGITAL MARKETING & AI FILM', title: ['Off script.', 'On screen.'], tags: ['AI video & film', 'Social media', 'Online campaigns'] },
    ],
    sigLabel: 'SIGNAL · DATA & ANALYTICS',
    sigHead: ['Your numbers', 'already know', 'a lot<b>.</b>'],
    sigSub: 'We help them speak up.',
    exLabel: 'FOR EXAMPLE',
    ex: [
      { title: 'A shop', text: 'Which products sell best, and when stock runs out.' },
      { title: 'A restaurant', text: 'The busy hours and the most popular dishes.' },
      { title: 'Your social media', text: 'The posts that actually bring in customers.' },
    ],
    chart: { sales: 'SALES BY PRODUCT', best: '#1', stock: 'Stock', low: 'Running low', guests: 'GUESTS PER HOUR', hours: ['10am', '2pm', '6pm', '10pm'], customers: 'Customers' },
    sigEnd: 'DATA & ANALYTICS',
    sigTitle: ['Your data,', 'finally talking.'],
    processLabel: 'HOW WE MAKE IT HAPPEN',
    pHead: ['No black', 'box<b>.</b>'],
    pSub: ['Just good', 'collaboration.'],
    stepsLabel: '4 STEPS',
    steps: [
      { title: 'Find the spark.', desc: 'We listen, ask the right questions, and get to the heart of your idea.' },
      { title: 'Make it tangible.', desc: 'We explore, sketch, and prototype. You’re part of the conversation.' },
      { title: 'Build it right.', desc: 'Design and development come together, with the details getting the attention they deserve.' },
      { title: 'Keep it moving.', desc: 'Launch is a beginning. We help you learn, refine, and make your next move.' },
    ],
  },
};

// ---------- page shell and motion system ----------
// Every element animates with a CSS animation whose delay is --d and duration --t.
// render-motion.cjs pauses them all and calls window.__seek(ms) for each frame.
// w, h: frame size; shift: how far every scene is moved down (90 px in the vertical videos).
const baseCss = (w, h, shift) => `
@font-face{font-family:SG;src:url(assets/SpaceGrotesk-Medium.ttf);font-weight:500}
@font-face{font-family:SG;src:url(assets/SpaceGrotesk-Bold.ttf);font-weight:700}
@font-face{font-family:MR;src:url(assets/Manrope-Regular.ttf);font-weight:400}
@font-face{font-family:MR;src:url(assets/Manrope-SemiBold.ttf);font-weight:600}
@font-face{font-family:MR;src:url(assets/Manrope-Bold.ttf);font-weight:700}
:root{--blue:#414cf1;--lime:#e5f2ac;--ink:#1d2027;--paper:#faf9f5;--line:#deded7;--quiet:#686a70;--lav:#d8d5f4;--bl:#e9eaff;
  --out:cubic-bezier(.16,1,.3,1);--io:cubic-bezier(.77,0,.18,1);--back:cubic-bezier(.34,1.56,.64,1)}
*{box-sizing:border-box;--t:initial}
html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden}
body{position:relative;background:var(--paper);color:var(--ink);font-family:MR;-webkit-font-smoothing:antialiased}
.paper{background:var(--paper);color:var(--ink)}
.blue{background:var(--blue);color:var(--paper)}
.ink{background:var(--ink);color:var(--paper)}
.lime{background:var(--lime);color:var(--ink)}
.abs{position:absolute}
.scene{position:absolute;inset:0;overflow:hidden;animation:wipe var(--t,750ms) var(--io) var(--d,0ms) both}
.scene.right{animation-name:wipeR}
.scene.first{animation:none}
.sc{position:absolute;left:0;right:0;top:${shift}px;height:${h}px;animation:drift var(--len,5000ms) linear var(--d,0ms) both}
.lbl{position:absolute;left:90px;top:300px;font-family:SG;font-weight:500;font-size:22px;letter-spacing:2.6px;text-transform:uppercase;display:flex;align-items:center;gap:13px;white-space:nowrap}
.lbl i{display:block;width:11px;height:11px;border-radius:50%;background:var(--blue);flex:none}
.blue .lbl i,.ink .lbl i{background:var(--lime)}
.count{position:absolute;right:90px;top:298px;font-family:SG;font-weight:500;font-size:24px;letter-spacing:2px}
.h{font-family:SG;font-weight:500;letter-spacing:-.065em;line-height:1.03;margin:0}
.h u{color:var(--blue);text-decoration:underline;text-decoration-thickness:.04em;text-underline-offset:.11em;text-decoration-skip-ink:none}
.h b{color:var(--blue);font-weight:500}
.h em{font-style:normal;color:var(--blue)}
.blue .h u,.blue .h b,.blue .h em,.ink .h u,.ink .h b,.ink .h em{color:var(--lime)}
.m{display:block;overflow:hidden;padding-bottom:.16em;margin-bottom:-.16em;white-space:nowrap}
.m>span{display:inline-block;animation:up var(--t,850ms) var(--out) var(--d,0ms) both}
.fade{animation:fade var(--t,600ms) ease var(--d,0ms) both}
.rise{animation:rise var(--t,750ms) var(--out) var(--d,0ms) both}
.pop{animation:pop var(--t,650ms) var(--back) var(--d,0ms) both}
.grow{transform-origin:bottom;animation:grow var(--t,800ms) var(--out) var(--d,0ms) both}
.growx{transform-origin:left;animation:growx var(--t,700ms) var(--out) var(--d,0ms) both}
.rev{display:inline-block;animation:rev var(--t,700ms) var(--out) var(--d,0ms) both}
.draw{stroke-dasharray:1;animation:draw var(--t,1300ms) cubic-bezier(.65,0,.35,1) var(--d,0ms) both}
.dim{animation:dim var(--t,500ms) ease var(--d,0ms) both}
.svgpop{transform-box:fill-box;transform-origin:center;animation:pop var(--t,600ms) var(--back) var(--d,0ms) both}
@keyframes wipe{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes wipeR{from{clip-path:inset(0 0 0 100%)}to{clip-path:inset(0 0 0 0)}}
@keyframes drift{from{transform:scale(1)}to{transform:scale(1.025)}}
@keyframes up{from{transform:translateY(165%)}to{transform:none}}
@keyframes fade{from{opacity:0}to{opacity:1}}
@keyframes rise{from{opacity:0;transform:translateY(44px)}to{opacity:1;transform:none}}
@keyframes pop{from{transform:scale(0)}to{transform:scale(1)}}
@keyframes grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes growx{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes rev{from{clip-path:inset(-30% 100% -40% -10%);transform:translateX(-14px)}to{clip-path:inset(-30% -20% -40% -10%);transform:none}}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes dim{from{opacity:1}to{opacity:.34}}
.end-wm{position:absolute;left:0;right:0;display:flex;justify-content:center}
.end-wm img{display:block}
.end-url{position:absolute;left:0;right:0;text-align:center;font-family:SG;font-weight:700;letter-spacing:-.01em;white-space:nowrap}
`;
const BASE_CSS = baseCss(W, H, 90);
// TikTok and Snapchat Spotlight show a wider column of buttons on the right than Reels (up to ~170 px from the edge,
// from about y=950 down). Their version shrinks the content of every scene to 88 % and moves it 45 px left, so text
// runs from x=99 to x=891 and from y=460 to y=1350, while the scene backgrounds still fill the frame.
// `scale` and `translate` add to the `transform` of the drift animation instead of replacing it.
const SAFE_CSS = '.sc{scale:.88;translate:-45px 0}';
const SEEK_JS = `<script>
window.__seek=function(ms){
  document.getAnimations().forEach(function(a){a.pause();a.currentTime=ms;});
  return new Promise(function(r){requestAnimationFrame(function(){requestAnimationFrame(function(){r(true);});});});
};
document.fonts.ready.then(function(){
  document.querySelectorAll('[data-fit]').forEach(function(el){
    var max=+el.getAttribute('data-fit');var fs=parseFloat(getComputedStyle(el).fontSize);
    function w(){var m=0;el.querySelectorAll('.m>span').forEach(function(s){m=Math.max(m,s.offsetWidth);});return m||el.scrollWidth;}
    while(w()>max+1&&fs>10){fs-=1;el.style.fontSize=fs+'px';}
  });
  document.body.setAttribute('data-ready','1');
});
</script>`;

// Returns a video(name, lang, durationMs, posterMs, css, body) function that writes the animated page into
// srcDir and adds its render job (MP4 and cover image in <folder>/) to jobs.
function videoWriter({ srcDir, jobs, base, w, h, fps, folder }) {
  return function video(name, lang, durationMs, posterMs, css, body) {
    const file = `${name}-${lang}`;
    const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>${base}${css}</style></head><body>${body}${SEEK_JS}</body></html>`;
    fs.writeFileSync(path.join(srcDir, `${file}.html`), html);
    jobs.push({ html: `${file}.html`, out: `${folder}/${file}.mp4`, poster: `${folder}/${file}-cover.png`, posterMs, w, h, fps, duration: durationMs / 1000 });
  };
}
let video; // set by main()

// helpers: d(ms[, t]) sets delay and duration; lines() writes masked heading lines
const d = (ms, t) => ` style="--d:${ms}ms${t ? `;--t:${t}ms` : ''}"`;
const lines = (arr, start, step) => arr.map((l, i) => `<span class="m"><span${d(start + i * step)}>${l}</span></span>`).join('');
const scene = (theme, start, len, inner, opts = {}) =>
  `<section class="scene ${theme}${opts.first ? ' first' : ''}${opts.right ? ' right' : ''}"${d(start)}><div class="sc" style="--d:${start}ms;--len:${len + 800}ms">${inner}</div></section>`;
const wordmark = (theme) => (theme === 'blue' ? 'assets/kreativid-wordmark-white.svg' : theme === 'ink' ? 'assets/kreativid-wordmark-on-dark.svg' : 'assets/kreativid-wordmark.svg');

// Catmull-Rom spline through points, as an SVG path
function smoothPath(pts) {
  let dStr = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    dStr += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return dStr;
}

// ============ 01 · KID. (13.5 s) ============
// 0.0 KID. builds up · 1.5 "Kreative IDentity" · 4.6 blue: manifesto · 8.8 paper: five disciplines + kreativid.com
function reelKid(lang) {
  const t = C[lang];
  const css = `
.kid{position:absolute;left:0;right:0;top:430px;text-align:center;font-family:SG;font-weight:500;font-size:420px;line-height:1;letter-spacing:-.03em;color:var(--blue);white-space:nowrap}
.kid .ri{display:inline-block;animation:rise 800ms var(--out) var(--d) both}
.kid .k{color:var(--ink)}
.kid .dot{display:inline-block;width:.17em;height:.17em;border-radius:50%;background:var(--blue);margin-left:.07em;animation:pop 650ms var(--back) var(--d) both}
.kw{position:absolute;left:0;right:0;top:960px;text-align:center;font-family:SG;font-weight:500;font-size:104px;letter-spacing:-.045em;white-space:nowrap;color:var(--quiet)}
.kw b{font-weight:500;color:var(--blue)}
.kw b.k{color:var(--ink)}
.kw .fade{display:inline-block}
.kl{position:absolute;left:0;right:0;top:1140px;text-align:center;font-size:38px;margin:0;color:var(--ink)}
.hl{left:90px;top:400px;font-size:160px}
.pitch{position:absolute;left:90px;top:1110px;width:880px;font-size:36px;line-height:1.5;margin:0;color:rgba(250,249,245,.92)}
.wm{position:absolute;left:90px;top:300px;height:72px}
.badge{position:absolute;right:90px;top:282px;width:180px}
.badge img{display:block;width:100%;transform:rotate(7deg)}
.list{position:absolute;left:90px;right:90px;top:500px;margin:0;padding:0;list-style:none}
.list li{display:flex;align-items:baseline;gap:28px;border-top:1.5px solid var(--line);padding:26px 0 24px;font-family:SG;font-weight:500;font-size:36px;letter-spacing:-.02em;white-space:nowrap}
.list li:last-child{border-bottom:1.5px solid var(--line)}
.list li b{color:var(--blue);font-weight:500;font-size:26px;letter-spacing:1px;width:40px;flex:none}
.url{position:absolute;left:90px;top:1130px;font-family:SG;font-weight:700;font-size:72px;letter-spacing:-.01em;white-space:nowrap}
.url i{font-style:normal;color:var(--blue);margin-left:14px}
`;
  const body =
    scene('paper', 0, 4600, `
<div class="lbl fade"${d(200)}><i></i>${t.top}</div>
<div class="kid"><span class="ri k"${d(300)}>K</span><span class="ri"${d(430)}>I</span><span class="ri"${d(560)}>D</span><span class="dot"${d(1000)}></span></div>
<div class="kw"><span class="fade"${d(1500)}><b class="k">K</b></span><span class="rev"${d(1900)}>reative</span> <span class="fade"${d(1500)}><b>ID</b></span><span class="rev"${d(2080)}>entity</span></div>
<p class="kl rise"${d(2800)}>${t.kidLine}</p>`, { first: true }) +
    scene('blue', 4600, 4200, `
<div class="lbl fade"${d(5000)}><i></i>${t.orbit}</div>
<h1 class="h abs hl" data-fit="900">${lines(t.hero, 5050, 170)}</h1>
<p class="pitch rise"${d(6200)}>${t.pitch}</p>`) +
    scene('paper', 8800, 4700, `
<img class="wm rise" src="${wordmark('paper')}" alt=""${d(9200)}>
<div class="badge pop"${d(9500)}><img src="assets/kreativid-badge.svg" alt=""></div>
<ul class="list" data-fit="900">${t.names.map((n, i) => `<li class="rise"${d(9450 + i * 130)}><b>0${i + 1}</b>${n}</li>`).join('')}</ul>
<div class="url rise"${d(10400)}>kreativid.com<i>↗</i></div>`);
  video('01-kid', lang, 13500, 3900, css, body);
}

// ============ 02 · Five disciplines (16.2 s) ============
// 0.0 blue title · 2.8, 5.0, 7.2, 9.4, 11.6 one discipline each · 13.8 ink end card
function reelDisciplines(lang) {
  const t = C[lang];
  const css = `
.hl{left:90px;top:400px;font-size:170px}
.intro{position:absolute;left:90px;top:1130px;width:880px;font-size:38px;line-height:1.45;margin:0;color:rgba(250,249,245,.92)}
.tile{position:absolute;left:96px;top:430px;width:270px;height:270px}
.tile>div{width:100%;height:100%;background:var(--lime);border:2.5px solid var(--blue);border-radius:24px 24px 88px 24px;display:grid;place-items:center;transform:rotate(-5deg)}
.lime .tile>div{background:var(--paper)}
.num{position:absolute;right:76px;top:356px;font-family:SG;font-weight:500;font-size:330px;line-height:1;letter-spacing:-.07em;color:var(--blue)}
.ttl{left:90px;top:780px;font-size:124px}
.tags{position:absolute;left:90px;width:900px;top:1075px;display:flex;flex-wrap:wrap;gap:14px}
.tags span{background:var(--bl);color:var(--blue);font-family:MR;font-weight:600;font-size:28px;padding:14px 28px;border-radius:999px;white-space:nowrap}
.lime .tags span{background:var(--paper)}
.prog{position:absolute;left:90px;right:90px;top:1262px;display:flex;gap:12px}
.prog i{flex:1;height:6px;border-radius:3px;background:rgba(29,32,39,.12)}
.prog i.on{background:var(--blue)}
.strip{position:absolute;left:0;right:0;top:780px;text-align:center;font-family:SG;font-weight:500;font-size:32px;letter-spacing:2px;line-height:1.9;color:rgba(250,249,245,.88)}
.strip b{color:var(--lime);font-weight:500}
`;
  let body = scene('blue', 0, 2800, `
<div class="lbl fade"${d(150)}><i></i>${t.discLabel}</div>
<h1 class="h abs hl" data-fit="900">${lines(t.disc, 250, 140)}</h1>
<p class="intro rise"${d(1200)}>${t.discIntro}</p>`, { first: true });
  t.services.forEach((s, i) => {
    const s0 = 2800 + i * 2200;
    const theme = i % 2 ? 'lime' : 'paper';
    body += scene(theme, s0, 2200, `
<div class="lbl fade"${d(s0 + 350)}><i></i>${s.cat}</div>
<div class="num rise"${d(s0 + 300)}>0${i + 1}</div>
<div class="tile pop"${d(s0 + 420)}><div>${icon(SERVICE_ICONS[i], 140, '#414cf1', 1.4)}</div></div>
<h2 class="h abs ttl" data-fit="900">${lines(s.title, s0 + 520, 150)}</h2>
<div class="tags">${s.tags.map((x, k) => `<span class="rise"${d(s0 + 880 + k * 90)}>${x}</span>`).join('')}</div>
<div class="prog">${t.services.map((_, k) => (k < i ? '<i class="on"></i>' : k === i ? `<i class="on growx"${d(s0 + 400, 1200)}></i>` : '<i></i>')).join('')}</div>`, { right: true });
  });
  body += scene('ink', 13800, 2400, `
<div class="end-wm rise" style="top:560px;--d:14200ms"><img src="${wordmark('ink')}" alt="" style="height:96px"></div>
<div class="strip fade"${d(14500)}>${t.short.slice(0, 3).map((x, k) => `<b>0${k + 1}</b>${NB}${x}`).join('&emsp;')}<br>${t.short.slice(3).map((x, k) => `<b>0${k + 4}</b>${NB}${x}`).join('&emsp;')}</div>
<div class="end-url rise" style="top:1010px;font-size:76px;color:var(--lime);--d:14700ms">kreativid.com</div>`);
  video('02-disciplines', lang, 16200, 2500, css, body);
}

// ============ 03 · Signal, for example (17 s) ============
// 0.0 ink: "your numbers already know a lot" · 3.6 shop · 7.2 restaurant · 10.8 social media · 14.4 blue end card
function reelSignal(lang) {
  const t = C[lang];
  const ch = t.chart;
  const css = `
.hl{left:90px;top:400px;font-size:150px}
.sub{left:90px;top:960px;font-size:66px;letter-spacing:-.04em}
.sub span{color:var(--lime)}
.ttl{left:90px;top:388px;font-size:104px}
.txt{position:absolute;left:90px;top:1062px;width:900px;font-size:42px;line-height:1.38;margin:0}
.card{position:absolute;left:90px;right:90px;top:560px;height:430px;background:#fff;border:1.5px solid var(--line);border-radius:28px}
.lime .card{background:var(--paper);border-color:rgba(29,32,39,.12)}
.cap{position:absolute;left:36px;top:30px;font-family:MR;font-weight:700;font-size:20px;letter-spacing:2.2px;color:var(--quiet)}
.bars{position:absolute;left:36px;right:36px;top:96px;height:210px;display:flex;align-items:flex-end;gap:26px}
.bars>div{position:relative;flex:1;height:100%;display:flex;align-items:flex-end}
.bars>div>i{display:block;width:100%;border-radius:12px 12px 0 0;background:var(--lav)}
.bars>div.top>i{background:var(--blue)}
.best{position:absolute;left:50%;margin-left:-50px;width:100px;text-align:center;background:var(--lime);color:var(--ink);font-family:SG;font-weight:700;font-size:22px;padding:6px 0;border-radius:999px}
.stock{position:absolute;left:36px;right:36px;top:344px;display:flex;align-items:center;gap:20px}
.stock b{font-family:MR;font-weight:700;font-size:22px}
.stock .track{position:relative;flex:1;height:16px;border-radius:8px;background:#eeeee8;overflow:hidden}
.stock .fill{position:absolute;inset:0;background:var(--blue);border-radius:8px;transform-origin:left;animation:deplete 1500ms cubic-bezier(.65,0,.35,1) var(--d) both}
.stock .low{font-family:MR;font-weight:700;font-size:20px;color:var(--blue);white-space:nowrap}
@keyframes deplete{from{transform:scaleX(1)}to{transform:scaleX(.16)}}
.chart{position:absolute;left:0;top:0}
.posts{position:absolute;left:90px;right:90px;top:580px;height:240px;display:flex;justify-content:space-between}
.post{position:relative;width:190px;height:236px;background:#fff;border:1.5px solid var(--line);border-radius:22px}
.post .img{position:absolute;left:14px;right:14px;top:14px;height:124px;border-radius:14px;background:var(--lav)}
.post .ln1,.post .ln2{position:absolute;left:16px;height:11px;border-radius:6px;background:#e6e6df}
.post .ln1{top:160px;width:130px}.post .ln2{top:184px;width:90px}
.post .hlimg{position:absolute;left:14px;right:14px;top:14px;height:124px;border-radius:14px;background:var(--lime)}
.post .frame{position:absolute;inset:-8px;border:6px solid var(--blue);border-radius:28px}
.arrow{position:absolute;left:0;top:0}
.pill{position:absolute;top:900px;height:100px;padding:0 40px 0 30px;border-radius:50px;background:var(--lime);display:flex;align-items:center;gap:18px;font-family:SG;font-weight:500;font-size:42px;letter-spacing:-.02em;white-space:nowrap}
.big{left:90px;top:400px;font-size:240px}
.endt{left:90px;top:730px;font-size:84px;letter-spacing:-.05em}
.endt span{color:var(--lime)}
.eurl{position:absolute;left:90px;top:1120px;font-family:SG;font-weight:700;font-size:66px;letter-spacing:-.01em}
`;
  let body = scene('ink', 0, 3600, `
<div class="lbl fade"${d(150)}><i></i>${t.sigLabel}</div>
<h1 class="h abs hl" data-fit="900">${lines(t.sigHead, 300, 170)}</h1>
<div class="h abs sub" data-fit="900">${lines([`<span>${t.sigSub}</span>`], 1500, 0)}</div>`, { first: true });

  const exScene = (j, theme, graphic) => {
    const s0 = 3600 + j * 3600;
    return scene(theme, s0, 3600, `
<div class="lbl fade"${d(s0 + 300)}><i></i>${t.exLabel}</div>
<div class="count fade"${d(s0 + 300)}>${j + 1} / 3</div>
<h2 class="h abs ttl" data-fit="900">${lines([t.ex[j].title], s0 + 350, 0)}</h2>
${graphic(s0)}
<p class="txt rise"${d(s0 + 1650)}>${t.ex[j].text}</p>`);
  };

  // shop: sales by product, best seller highlighted, stock running down
  const heights = [44, 66, 100, 58, 30, 76];
  body += exScene(0, 'paper', (s0) => `
<div class="card rise"${d(s0 + 450)}>
  <div class="cap">${ch.sales}</div>
  <div class="bars">${heights.map((h, i) => `<div class="${i === 2 ? 'top' : ''}" style="height:${h}%"><i class="grow" style="height:100%;--d:${s0 + 700 + i * 80}ms"></i>${i === 2 ? `<span class="best pop" style="top:-48px;--d:${s0 + 1350}ms">${ch.best}</span>` : ''}</div>`).join('')}</div>
  <div class="stock"><b>${ch.stock}</b><div class="track"><i class="fill"${d(s0 + 1300)}></i></div><span class="low fade"${d(s0 + 2500)}>${ch.low}</span></div>
</div>`);

  // restaurant: guests per hour, two peaks
  const vals = [8, 22, 70, 96, 62, 24, 12, 14, 30, 74, 100, 70, 32, 10];
  const cx0 = 90 + 36, cw = 900 - 72, cyBase = 560 + 330, chH = 228;
  const pts = vals.map((v, i) => [cx0 + (i * cw) / (vals.length - 1), cyBase - (v / 100) * chH]);
  const line = smoothPath(pts);
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)} ${cyBase} L${pts[0][0].toFixed(1)} ${cyBase} Z`;
  const tick = (i, k) => `<text x="${pts[i][0].toFixed(1)}" y="${cyBase + 46}" text-anchor="${i === 0 ? 'start' : 'middle'}" font-family="MR" font-weight="600" font-size="21" fill="#686a70">${ch.hours[k]}</text>`;
  body += exScene(1, 'lime', (s0) => `
<div class="card rise"${d(s0 + 450)}><div class="cap">${ch.guests}</div></div>
<svg class="chart" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <g class="fade"${d(s0 + 600)}><line x1="${cx0}" y1="${cyBase}" x2="${cx0 + cw}" y2="${cyBase}" stroke="rgba(29,32,39,.18)" stroke-width="2"/>${[0, 4, 8, 12].map(tick).join('')}</g>
  <path class="fade" d="${area}" fill="rgba(65,76,241,.12)"${d(s0 + 1800, 700)}/>
  <path class="draw" d="${line}" pathLength="1" fill="none" stroke="#414cf1" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"${d(s0 + 700, 1400)}/>
  <circle class="svgpop" cx="${pts[3][0].toFixed(1)}" cy="${pts[3][1].toFixed(1)}" r="13" fill="#414cf1" stroke="#faf9f5" stroke-width="5"${d(s0 + 1250)}/>
  <circle class="svgpop" cx="${pts[10][0].toFixed(1)}" cy="${pts[10][1].toFixed(1)}" r="13" fill="#414cf1" stroke="#faf9f5" stroke-width="5"${d(s0 + 1950)}/>
</svg>`);

  // social media: four posts, one of them brings the customers
  const postW = 190, gap = (900 - 4 * postW) / 3, hi = 2;
  const ax = 90 + hi * (postW + gap) + postW / 2;
  body += exScene(2, 'paper', (s0) => `
<div class="posts">${[0, 1, 2, 3].map((k) => `<div class="post rise"${d(s0 + 550 + k * 100)}><div class="img"></div><div class="ln1"></div><div class="ln2"></div>${k === hi ? `<div class="hlimg fade"${d(s0 + 1350, 400)}></div><div class="frame pop"${d(s0 + 1350)}></div>` : ''}</div>`).join('')}</div>
<svg class="arrow" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <path class="draw" d="M${ax} 836 L${ax} 884" pathLength="1" fill="none" stroke="#414cf1" stroke-width="6" stroke-linecap="round"${d(s0 + 1600, 400)}/>
  <path class="fade" d="M${ax - 14} 874 L${ax} 890 L${ax + 14} 874" fill="none" stroke="#414cf1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"${d(s0 + 1900, 200)}/>
</svg>
<div class="pill pop" style="left:${ax - 170}px;--d:${s0 + 1950}ms">${icon('users', 46, '#1d2027', 1.8)}${ch.customers}</div>`);

  body += scene('blue', 14400, 2600, `
<div class="lbl fade"${d(14750)}><i></i>${t.sigEnd}</div>
<div class="h abs big">${lines(['Signal<b>.</b>'], 14800, 0)}</div>
<div class="h abs endt" data-fit="900">${lines(t.sigTitle.map((x) => `<span>${x}</span>`), 15050, 150)}</div>
<div class="eurl rise"${d(15500)}>kreativid.com</div>`);
  video('03-signal', lang, 17000, 3300, css, body);
}

// ============ 04 · Process (14.4 s) ============
// 0.0 lime: "no black box" · 3.2 paper: the four steps, one every 2 s · 11.8 ink end card
function reelProcess(lang) {
  const t = C[lang];
  const css = `
.hl{left:90px;top:400px;font-size:190px}
.sub{left:90px;top:880px;font-size:96px;letter-spacing:-.055em}
.sub span{color:var(--blue)}
.steps{position:absolute;left:90px;right:90px;top:390px}
.step{position:relative;display:grid;grid-template-columns:150px 1fr;padding:30px 0 28px}
.step .rule{position:absolute;left:0;right:0;top:0;height:2px;background:rgba(29,32,39,.16)}
.step .n{font-family:SG;font-weight:500;font-size:92px;line-height:.9;letter-spacing:-.06em;color:var(--blue)}
.step h3{margin:0;font-family:SG;font-weight:500;font-size:60px;letter-spacing:-.045em;line-height:1.05}
.step p{margin:12px 0 0;font-size:29px;line-height:1.45;color:#2b2e36}
.orbit{position:absolute;left:0;right:0;top:770px;text-align:center;font-family:SG;font-weight:500;font-size:30px;letter-spacing:4px;color:var(--lime)}
`;
  let body = scene('lime', 0, 3200, `
<div class="lbl fade"${d(150)}><i></i>${t.processLabel}</div>
<h1 class="h abs hl" data-fit="900">${lines(t.pHead, 300, 170)}</h1>
<div class="h abs sub" data-fit="900">${lines(t.pSub.map((x) => `<span>${x}</span>`), 1100, 150)}</div>`, { first: true });
  body += scene('paper', 3200, 8600, `
<div class="lbl fade"${d(3550)}><i></i>${t.stepsLabel}</div>
<div class="steps">${t.steps.map((s, k) => {
    const sk = 3600 + k * 2000;
    const inner = `<div class="step"><i class="rule growx"${d(sk)}></i><span class="n rise"${d(sk + 100)}>0${k + 1}</span><div><h3 class="m"><span${d(sk + 200)}>${s.title}</span></h3><p class="fade"${d(sk + 450)}>${s.desc}</p></div></div>`;
    return k < 3 ? `<div class="dim"${d(sk + 2000)}>${inner}</div>` : inner;
  }).join('')}</div>`);
  body += scene('ink', 11800, 2600, `
<div class="end-wm rise" style="top:590px;--d:12200ms"><img src="${wordmark('ink')}" alt="" style="height:96px"></div>
<div class="orbit fade"${d(12500)}>${t.orbit}</div>
<div class="end-url rise" style="top:1000px;font-size:76px;--d:12700ms">kreativid.com</div>`);
  video('04-process', lang, 14400, 2900, css, body);
}

function main() {
  const args = process.argv.slice(2);
  const tiktok = args.includes('--tiktok');
  const [fontDir, brandDir, outDir] = args.filter((a) => a !== '--tiktok');
  if (!fontDir || !brandDir || !outDir) {
    console.error('Usage: node facebook-motion.cjs <fontDir> <brandDir> <outDir> [--tiktok]');
    process.exit(1);
  }
  const srcDir = path.join(outDir, 'src');
  copyAssets(fontDir, brandDir, srcDir);
  const jobs = [];
  video = videoWriter({ srcDir, jobs, base: tiktok ? BASE_CSS + SAFE_CSS : BASE_CSS, w: W, h: H, fps: FPS, folder: tiktok ? 'videos-9x16' : 'reels' });
  for (const lang of ['fr', 'en']) { reelKid(lang); reelDisciplines(lang); reelSignal(lang); reelProcess(lang); }
  fs.writeFileSync(path.join(outDir, 'motion-jobs.json'), JSON.stringify(jobs, null, 1));
  console.log(`${jobs.length} animated pages written to ${srcDir}`);
}

// The landscape videos (landscape-motion.cjs) reuse the copy, icons, motion system and helpers.
module.exports = { C, NB, icon, SERVICE_ICONS, baseCss, SEEK_JS, d, lines, scene, wordmark, smoothPath, copyAssets, videoWriter };
if (require.main === module) main();
