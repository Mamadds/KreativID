// KreativID landscape videos for X and YouTube: the four animated videos of facebook-motion.cjs,
// laid out for 16:9 (1920x1080, 30 fps), FR + EN, same text, same timing, same motion system.
// Writes one animated HTML page per video plus motion-jobs.json; render-motion.cjs turns them into MP4.
// Usage: node landscape-motion.cjs <fontDir> <brandDir> <outDir>
//   fontDir : SpaceGrotesk-Medium/Bold.ttf + Manrope-Regular/SemiBold/Bold.ttf (Google Fonts, OFL)
//   brandDir: the brand/ folder (kreativid-wordmark*.svg, kreativid-badge.svg)
// Safe area: key text stays between x=120 and x=1800, y=100 and y=980, clear of the YouTube player
// title (top) and controls (bottom).
// Because each video lasts exactly as long as its vertical version, the four can be joined into one
// 61-second presentation video (videos start at 0, 13.5, 29.7 and 46.7 s: chapters 0:00, 0:14, 0:30, 0:47,
// see social/youtube/README.md).
'use strict';
const fs = require('fs');
const path = require('path');
const { C, NB, icon, SERVICE_ICONS, baseCss, d, lines, scene, wordmark, smoothPath, copyAssets, videoWriter } = require('./facebook-motion.cjs');

const W = 1920, H = 1080, FPS = 30;
const BASE = baseCss(W, H, 0) + `
.lbl{left:120px;top:110px}
.count{right:120px;top:108px}
`;
let video;

// Two-line version of a four-line heading: ['Pas de', 'copier-coller.', ...] -> ['Pas de copier-coller.', ...]
const pairs = (arr) => [arr[0] + ' ' + arr[1], arr[2] + ' ' + arr[3]];

// ============ 01 · KID. (13.5 s) ============
function kid(lang) {
  const t = C[lang];
  const css = `
.kid{position:absolute;left:0;right:0;top:205px;text-align:center;font-family:SG;font-weight:500;font-size:400px;line-height:1;letter-spacing:-.03em;color:var(--blue);white-space:nowrap}
.kid .ri{display:inline-block;animation:rise 800ms var(--out) var(--d) both}
.kid .k{color:var(--ink)}
.kid .dot{display:inline-block;width:.17em;height:.17em;border-radius:50%;background:var(--blue);margin-left:.07em;animation:pop 650ms var(--back) var(--d) both}
.kw{position:absolute;left:0;right:0;top:650px;text-align:center;font-family:SG;font-weight:500;font-size:88px;letter-spacing:-.045em;white-space:nowrap;color:var(--quiet)}
.kw b{font-weight:500;color:var(--blue)}
.kw b.k{color:var(--ink)}
.kw .fade{display:inline-block}
.kl{position:absolute;left:0;right:0;top:810px;text-align:center;font-size:36px;margin:0;color:var(--ink)}
.hl{left:120px;top:320px;font-size:150px}
.pitch{position:absolute;left:120px;top:750px;width:1200px;font-size:38px;line-height:1.5;margin:0;color:rgba(250,249,245,.92)}
.wm{position:absolute;left:120px;top:104px;height:60px}
.badge{position:absolute;right:130px;top:92px;width:150px}
.badge img{display:block;width:100%;transform:rotate(7deg)}
.list{position:absolute;left:120px;right:120px;top:290px;margin:0;padding:0;list-style:none}
.list li{display:flex;align-items:baseline;gap:28px;border-top:1.5px solid var(--line);padding:22px 0 20px;font-family:SG;font-weight:500;font-size:36px;letter-spacing:-.02em;white-space:nowrap}
.list li:last-child{border-bottom:1.5px solid var(--line)}
.list li b{color:var(--blue);font-weight:500;font-size:26px;letter-spacing:1px;width:40px;flex:none}
.url{position:absolute;left:120px;top:810px;font-family:SG;font-weight:700;font-size:72px;letter-spacing:-.01em;white-space:nowrap}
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
<h1 class="h abs hl" data-fit="1680">${lines(pairs(t.hero), 5050, 220)}</h1>
<p class="pitch rise"${d(6200)}>${t.pitch}</p>`) +
    scene('paper', 8800, 4700, `
<img class="wm rise" src="${wordmark('paper')}" alt=""${d(9200)}>
<div class="badge pop"${d(9500)}><img src="assets/kreativid-badge.svg" alt=""></div>
<ul class="list" data-fit="1680">${t.names.map((n, i) => `<li class="rise"${d(9450 + i * 130)}><b>0${i + 1}</b>${n}</li>`).join('')}</ul>
<div class="url rise"${d(10400)}>kreativid.com<i>↗</i></div>`);
  video('01-kid', lang, 13500, 3900, css, body);
}

// ============ 02 · Five disciplines (16.2 s) ============
function disciplines(lang) {
  const t = C[lang];
  const css = `
.hl{left:120px;top:270px;font-size:160px}
.intro{position:absolute;left:120px;top:700px;width:1300px;font-size:40px;line-height:1.45;margin:0;color:rgba(250,249,245,.92)}
.tile{position:absolute;left:126px;top:250px;width:230px;height:230px}
.tile>div{width:100%;height:100%;background:var(--lime);border:2.5px solid var(--blue);border-radius:20px 20px 76px 20px;display:grid;place-items:center;transform:rotate(-5deg)}
.lime .tile>div{background:var(--paper)}
.num{position:absolute;right:104px;top:120px;font-family:SG;font-weight:500;font-size:400px;line-height:1;letter-spacing:-.07em;color:var(--blue)}
.ttl{left:120px;top:545px;font-size:112px}
.tags{position:absolute;left:120px;width:1680px;top:830px;display:flex;flex-wrap:wrap;gap:14px}
.tags span{background:var(--bl);color:var(--blue);font-family:MR;font-weight:600;font-size:28px;padding:14px 28px;border-radius:999px;white-space:nowrap}
.lime .tags span{background:var(--paper)}
.prog{position:absolute;left:120px;right:120px;top:960px;display:flex;gap:12px}
.prog i{flex:1;height:6px;border-radius:3px;background:rgba(29,32,39,.12)}
.prog i.on{background:var(--blue)}
.strip{position:absolute;left:0;right:0;top:500px;text-align:center;font-family:SG;font-weight:500;font-size:30px;letter-spacing:2px;color:rgba(250,249,245,.88);white-space:nowrap}
.strip b{color:var(--lime);font-weight:500}
`;
  let body = scene('blue', 0, 2800, `
<div class="lbl fade"${d(150)}><i></i>${t.discLabel}</div>
<h1 class="h abs hl" data-fit="1680">${lines(pairs(t.disc), 250, 200)}</h1>
<p class="intro rise"${d(1200)}>${t.discIntro}</p>`, { first: true });
  t.services.forEach((s, i) => {
    const s0 = 2800 + i * 2200;
    const theme = i % 2 ? 'lime' : 'paper';
    body += scene(theme, s0, 2200, `
<div class="lbl fade"${d(s0 + 350)}><i></i>${s.cat}</div>
<div class="num rise"${d(s0 + 300)}>0${i + 1}</div>
<div class="tile pop"${d(s0 + 420)}><div>${icon(SERVICE_ICONS[i], 120, '#414cf1', 1.4)}</div></div>
<h2 class="h abs ttl" data-fit="1500">${lines(s.title, s0 + 520, 150)}</h2>
<div class="tags">${s.tags.map((x, k) => `<span class="rise"${d(s0 + 880 + k * 90)}>${x}</span>`).join('')}</div>
<div class="prog">${t.services.map((_, k) => (k < i ? '<i class="on"></i>' : k === i ? `<i class="on growx"${d(s0 + 400, 1200)}></i>` : '<i></i>')).join('')}</div>`, { right: true });
  });
  body += scene('ink', 13800, 2400, `
<div class="end-wm rise" style="top:330px;--d:14200ms"><img src="${wordmark('ink')}" alt="" style="height:90px"></div>
<div class="strip fade"${d(14500)}>${t.short.map((x, k) => `<b>0${k + 1}</b>${NB}${x}`).join('&emsp;&ensp;')}</div>
<div class="end-url rise" style="top:620px;font-size:76px;color:var(--lime);--d:14700ms">kreativid.com</div>`);
  video('02-disciplines', lang, 16200, 2500, css, body);
}

// ============ 03 · Signal, for example (17 s) ============
// Text on the left (x 120-800), the example graphic in a card on the right (x 900-1800).
function signal(lang) {
  const t = C[lang];
  const ch = t.chart;
  const TOP = 340; // card top
  const css = `
.hl{left:120px;top:200px;font-size:150px}
.sub{left:120px;top:740px;font-size:64px;letter-spacing:-.04em}
.sub span{color:var(--lime)}
.ttl{left:120px;top:${TOP}px;font-size:96px}
.txt{position:absolute;left:120px;top:${TOP + 170}px;width:680px;font-size:42px;line-height:1.38;margin:0}
.card{position:absolute;left:900px;width:900px;top:${TOP}px;height:430px;background:#fff;border:1.5px solid var(--line);border-radius:28px}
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
.posts{position:absolute;left:900px;width:900px;top:${TOP + 20}px;height:240px;display:flex;justify-content:space-between}
.post{position:relative;width:190px;height:236px;background:#fff;border:1.5px solid var(--line);border-radius:22px}
.post .img{position:absolute;left:14px;right:14px;top:14px;height:124px;border-radius:14px;background:var(--lav)}
.post .ln1,.post .ln2{position:absolute;left:16px;height:11px;border-radius:6px;background:#e6e6df}
.post .ln1{top:160px;width:130px}.post .ln2{top:184px;width:90px}
.post .hlimg{position:absolute;left:14px;right:14px;top:14px;height:124px;border-radius:14px;background:var(--lime)}
.post .frame{position:absolute;inset:-8px;border:6px solid var(--blue);border-radius:28px}
.arrow{position:absolute;left:0;top:0}
.pill{position:absolute;top:${TOP + 340}px;height:100px;padding:0 40px 0 30px;border-radius:50px;background:var(--lime);display:flex;align-items:center;gap:18px;font-family:SG;font-weight:500;font-size:42px;letter-spacing:-.02em;white-space:nowrap}
.big{left:120px;top:170px;font-size:250px}
.endt{left:120px;top:520px;font-size:84px;letter-spacing:-.05em}
.endt span{color:var(--lime)}
.eurl{position:absolute;left:120px;top:800px;font-family:SG;font-weight:700;font-size:66px;letter-spacing:-.01em}
`;
  let body = scene('ink', 0, 3600, `
<div class="lbl fade"${d(150)}><i></i>${t.sigLabel}</div>
<h1 class="h abs hl" data-fit="1680">${lines(t.sigHead, 300, 170)}</h1>
<div class="h abs sub" data-fit="1680">${lines([`<span>${t.sigSub}</span>`], 1500, 0)}</div>`, { first: true });

  const exScene = (j, theme, graphic) => {
    const s0 = 3600 + j * 3600;
    return scene(theme, s0, 3600, `
<div class="lbl fade"${d(s0 + 300)}><i></i>${t.exLabel}</div>
<div class="count fade"${d(s0 + 300)}>${j + 1} / 3</div>
<h2 class="h abs ttl" data-fit="700">${lines([t.ex[j].title], s0 + 350, 0)}</h2>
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
  const cx0 = 900 + 36, cw = 900 - 72, cyBase = TOP + 330, chH = 228;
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
  const ax = 900 + hi * (postW + gap) + postW / 2;
  const ay = TOP + 20 + 256; // just under the posts
  body += exScene(2, 'paper', (s0) => `
<div class="posts">${[0, 1, 2, 3].map((k) => `<div class="post rise"${d(s0 + 550 + k * 100)}><div class="img"></div><div class="ln1"></div><div class="ln2"></div>${k === hi ? `<div class="hlimg fade"${d(s0 + 1350, 400)}></div><div class="frame pop"${d(s0 + 1350)}></div>` : ''}</div>`).join('')}</div>
<svg class="arrow" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <path class="draw" d="M${ax} ${ay} L${ax} ${ay + 48}" pathLength="1" fill="none" stroke="#414cf1" stroke-width="6" stroke-linecap="round"${d(s0 + 1600, 400)}/>
  <path class="fade" d="M${ax - 14} ${ay + 38} L${ax} ${ay + 54} L${ax + 14} ${ay + 38}" fill="none" stroke="#414cf1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"${d(s0 + 1900, 200)}/>
</svg>
<div class="pill pop" style="left:${ax - 170}px;--d:${s0 + 1950}ms">${icon('users', 46, '#1d2027', 1.8)}${ch.customers}</div>`);

  body += scene('blue', 14400, 2600, `
<div class="lbl fade"${d(14750)}><i></i>${t.sigEnd}</div>
<div class="h abs big">${lines(['Signal<b>.</b>'], 14800, 0)}</div>
<div class="h abs endt" data-fit="1680">${lines(t.sigTitle.map((x) => `<span>${x}</span>`), 15050, 150)}</div>
<div class="eurl rise"${d(15500)}>kreativid.com</div>`);
  video('03-signal', lang, 17000, 3300, css, body);
}

// ============ 04 · Process (14.4 s) ============
// The four steps side by side, one every 2 s; the previous ones dim.
function process_(lang) {
  const t = C[lang];
  const css = `
.hl{left:120px;top:250px;font-size:190px}
.sub{left:120px;top:560px;font-size:96px;letter-spacing:-.055em}
.sub span{color:var(--blue)}
.steps{position:absolute;left:120px;right:120px;top:290px;display:grid;grid-template-columns:repeat(4,1fr);gap:48px}
.step{position:relative;padding-top:34px}
.step .rule{position:absolute;left:0;right:0;top:0;height:2px;background:rgba(29,32,39,.16)}
.step .n{display:block;font-family:SG;font-weight:500;font-size:130px;line-height:.9;letter-spacing:-.06em;color:var(--blue)}
.step h3{margin:36px 0 0;font-family:SG;font-weight:500;font-size:52px;letter-spacing:-.04em;line-height:1.08}
.step p{margin:18px 0 0;font-size:30px;line-height:1.45;color:#2b2e36}
.orbit{position:absolute;left:0;right:0;top:500px;text-align:center;font-family:SG;font-weight:500;font-size:30px;letter-spacing:4px;color:var(--lime)}
`;
  let body = scene('lime', 0, 3200, `
<div class="lbl fade"${d(150)}><i></i>${t.processLabel}</div>
<h1 class="h abs hl" data-fit="1680">${lines([t.pHead.join(' ')], 300, 0)}</h1>
<div class="h abs sub" data-fit="1680">${lines([`<span>${t.pSub.join(' ')}</span>`], 1100, 0)}</div>`, { first: true });
  body += scene('paper', 3200, 8600, `
<div class="lbl fade"${d(3550)}><i></i>${t.stepsLabel}</div>
<div class="steps">${t.steps.map((s, k) => {
    const sk = 3600 + k * 2000;
    const inner = `<div class="step"><i class="rule growx"${d(sk)}></i><span class="n rise"${d(sk + 100)}>0${k + 1}</span><h3 class="rise"${d(sk + 200)}>${s.title}</h3><p class="fade"${d(sk + 450)}>${s.desc}</p></div>`;
    return k < 3 ? `<div class="dim"${d(sk + 2000)}>${inner}</div>` : `<div>${inner}</div>`;
  }).join('')}</div>`);
  body += scene('ink', 11800, 2600, `
<div class="end-wm rise" style="top:340px;--d:12200ms"><img src="${wordmark('ink')}" alt="" style="height:90px"></div>
<div class="orbit fade"${d(12500)}>${t.orbit}</div>
<div class="end-url rise" style="top:600px;font-size:76px;--d:12700ms">kreativid.com</div>`);
  video('04-process', lang, 14400, 2900, css, body);
}

const [fontDir, brandDir, outDir] = process.argv.slice(2);
if (!fontDir || !brandDir || !outDir) {
  console.error('Usage: node landscape-motion.cjs <fontDir> <brandDir> <outDir>');
  process.exit(1);
}
const srcDir = path.join(outDir, 'src');
copyAssets(fontDir, brandDir, srcDir);
const jobs = [];
video = videoWriter({ srcDir, jobs, base: BASE, w: W, h: H, fps: FPS, folder: 'videos-16x9' });
for (const lang of ['fr', 'en']) { kid(lang); disciplines(lang); signal(lang); process_(lang); }
fs.writeFileSync(path.join(outDir, 'motion-jobs.json'), JSON.stringify(jobs, null, 1));
console.log(`${jobs.length} animated pages written to ${srcDir}`);
