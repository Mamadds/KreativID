// KreativID social media kit generator.
// Writes one HTML page per visual plus jobs.txt (html|png|width|height),
// then render-social.ps1 screenshots each page with Edge headless.
// Usage: node social-kit.cjs <fontDir> <brandDir> <outDir>
//   fontDir : SpaceGrotesk-Medium/Bold.ttf + Manrope-Regular/SemiBold/Bold.ttf (Google Fonts, OFL)
//   brandDir: the brand/ folder (kreativid-wordmark*.svg, kreativid-badge.svg)
'use strict';
const fs = require('fs');
const path = require('path');

const [fontDir, brandDir, outDir] = process.argv.slice(2);
if (!fontDir || !brandDir || !outDir) {
  console.error('Usage: node social-kit.cjs <fontDir> <brandDir> <outDir>');
  process.exit(1);
}
const srcDir = path.join(outDir, 'src');
const assetDir = path.join(srcDir, 'assets');
fs.mkdirSync(assetDir, { recursive: true });
for (const f of ['SpaceGrotesk-Medium.ttf', 'SpaceGrotesk-Bold.ttf', 'Manrope-Regular.ttf', 'Manrope-SemiBold.ttf', 'Manrope-Bold.ttf'])
  fs.copyFileSync(path.join(fontDir, f), path.join(assetDir, f));
for (const f of ['kreativid-wordmark.svg', 'kreativid-wordmark-on-dark.svg', 'kreativid-wordmark-white.svg', 'kreativid-badge.svg'])
  fs.copyFileSync(path.join(brandDir, f), path.join(assetDir, f));

// ---------- icons (Lucide, ISC licence) ----------
const LUCIDE = {
  mobile: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  saas: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
  brand: '<path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/><path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"/><path d="m2.3 2.3 7.286 7.286"/><circle cx="11" cy="11" r="2"/>',
  data: '<path d="M12 16v5"/><path d="M16 14v7"/><path d="M20 10v11"/><path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"/><path d="M4 18v3"/><path d="M8 14v7"/>',
  film: '<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
};
const WHATSAPP_PATH = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z';
const icon = (name, size, color, sw = 1.5) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LUCIDE[name]}</svg>`;
const waIcon = (size, color) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path fill="${color}" d="${WHATSAPP_PATH}"/></svg>`;

// ---------- copy (taken from the live site, src/lib/i18n.tsx and packages.tsx) ----------
const WHATSAPP = '+44 7378 785551';
const NB = '\u00a0';
const T = {
  fr: {
    top: 'STUDIO DIGITAL & BRAND INDÉPENDANT',
    hero: ['Pas de', 'copier-coller.', '<u>Du caractère</u>', 'codé<b>.</b>'],
    heroWide: ['Pas de copier-coller.', '<u>Du caractère</u> codé<b>.</b>'],
    orbit: 'PENSER · CRÉER · RÉPÉTER',
    pitch: `Applications mobiles, SaaS, identités de marque, tableaux de bord et films IA. Avec de la logique et du caractère.`,
    short: ['APPS', 'SAAS', 'MARQUE', 'DATA', 'FILMS IA'],
    names: ['Applications mobiles', 'SaaS & produits web', 'Marque & identité visuelle', 'Signal · Data & analyse', 'Off Script · Marketing digital & films IA'],
    discLabel: 'NOTRE SAVOIR-FAIRE',
    disc: ['Cinq', 'disciplines.', '<em>Un regard</em>', '<em>commun.</em>'],
    discIntro: 'Nous réunissons le créatif et le technique.',
    swipe: 'Glissez',
    services: [
      { cat: 'APPLICATIONS MOBILES', title: 'Le mobile,<br>plus humain.', desc: 'Du premier tactile à l’habitude quotidienne. Des expériences mobiles pensées avec soin qui rendent les choses complexes simples.', tags: ['iOS & Android', 'UX / UI design', 'Prototypage'] },
      { cat: 'SAAS & PRODUITS WEB', title: 'Grande vision.<br>SaaS malin.', desc: 'Transformez une idée prometteuse en un produit que les gens adorent utiliser. Des plateformes flexibles, des interfaces claires et de la marge pour grandir.', tags: ['Stratégie produit', 'Applications web', 'Design systems'] },
      { cat: 'MARQUE & IDENTITÉ VISUELLE', title: 'Une marque<br>100' + NB + '% vous.', desc: 'Plus qu’un joli logo. Un univers visuel distinct qui donne à votre entreprise une voix, un ressenti et une place à part.', tags: ['Stratégie de marque', 'Identité visuelle', 'Direction artistique'] },
      { cat: 'SIGNAL · DATA & ANALYSE', title: 'Vos données<br>prennent la parole.', desc: 'Vos chiffres en savent déjà beaucoup. Nous les aidons à parler' + NB + ': des données propres, des tableaux de bord clairs et des analyses qui servent vraiment à décider.', tags: ['Tableaux de bord', 'Analyse de données', 'Stratégie data'] },
      { cat: 'OFF SCRIPT · MARKETING DIGITAL & FILMS IA', title: 'Hors script.<br>À' + NB + 'l’écran.', desc: 'Des histoires qui arrêtent le scroll. Vidéos et films réalisés avec l’IA, contenus pour les réseaux sociaux et campagnes en ligne, pour que votre marque soit vue, et retenue.', tags: ['Vidéos & films IA', 'Réseaux sociaux', 'Campagnes en ligne'] },
    ],
    contactLabel: 'À VOUS DE JOUER',
    contact: ['Votre prochain', 'grand projet', '<em>commence par</em>', '<em>un bonjour.</em>'],
    contactCopy: 'Une application mobile' + NB + '? Une nouvelle marque audacieuse' + NB + '? Un film, un tableau de bord' + NB + '? Nous sommes tout ouïe.',
    wa: 'Écrivez-nous sur WhatsApp',
    call: 'Ou réservez un appel découverte sur',
    offersLabel: 'UN POINT DE DÉPART CLAIR',
    offers: ['Commencez petit.', '<em>Grandissez avec intention.</em>'],
    offersStory: ['Commencez', 'petit.', '<em>Grandissez</em>', '<em>avec intention.</em>'],
    offersIntro: 'Des offres de départ ciblées, pensées pour les budgets locaux.',
    from: 'À partir de',
    fromShort: 'dès',
    timeLabel: 'Délai',
    items: [
      { name: 'Prototype SaaS mobile essentiel', price: '250' + NB + '000 XOF', time: '1 à 2 semaines' },
      { name: 'Les essentiels de votre identité', price: '150' + NB + '000 XOF', time: '1 à 2 semaines' },
      { name: 'Pack de lancement essentiel', price: '375' + NB + '000 XOF', time: '2 à 3 semaines' },
      { mod: 'SIGNAL', name: 'Ce que vos chiffres veulent dire', price: '300' + NB + '000 XOF', time: 'selon le besoin' },
      { mod: 'OFF SCRIPT', name: 'Marketing & films IA sur' + NB + 'mesure', price: '300' + NB + '000 XOF', time: 'selon le besoin' },
    ],
    offersNote: 'Estimations de départ, et non devis fermes' + NB + ': le périmètre, le délai et le prix sont confirmés après un appel découverte.',
    processLabel: 'COMMENT ON SE DÉPLOIE',
    process: ['Pas de boîte noire.', '<em>Juste une bonne collaboration.</em>'],
    steps: [
      { title: 'Trouver l’étincelle.', desc: 'Nous écoutons, posons les bonnes questions et allons au cœur de votre idée.' },
      { title: 'Le rendre concret.', desc: 'Nous explorons, croquons et prototypons. Vous faites partie de la conversation.' },
      { title: 'Bien le construire.', desc: 'Design et développement se rejoignent, les détails recevant l’attention qu’ils méritent.' },
      { title: 'Le faire avancer.', desc: 'Le lancement est un début. Nous vous aidons à apprendre, affiner et préparer la suite.' },
    ],
    banner: ['Pas de copier-coller.', '<u>Du caractère</u> codé<b>.</b>'],
    bannerLine: 'Pas de copier-coller. <u>Du caractère</u> codé<b>.</b>',
  },
  en: {
    top: 'INDEPENDENT DIGITAL & BRAND STUDIO',
    hero: ['Not off', 'the shelf.', '<u>Off the</u>', 'script<b>.</b>'],
    heroWide: ['Not off the shelf.', '<u>Off the</u> script<b>.</b>'],
    orbit: 'THINK · MAKE · REPEAT',
    pitch: 'Mobile apps, SaaS, brand identities, data dashboards and AI-made films. With logic and character.',
    short: ['APPS', 'SAAS', 'BRAND', 'DATA', 'AI FILM'],
    names: ['Mobile applications', 'SaaS & web products', 'Brand & visual identity', 'Signal · Data & analytics', 'Off Script · Digital marketing & AI film'],
    discLabel: 'WHAT WE DO',
    disc: ['Five', 'disciplines.', '<em>One point</em>', '<em>of view.</em>'],
    discIntro: 'We bring the creative and the technical together.',
    swipe: 'Swipe',
    services: [
      { cat: 'MOBILE APPLICATIONS', title: 'Mobile,<br>made human.', desc: 'From the first tap to the everyday habit. Thoughtfully designed mobile experiences that make complex things feel simple.', tags: ['iOS & Android', 'UX / UI design', 'Prototyping'] },
      { cat: 'SAAS & WEB PRODUCTS', title: 'Big vision.<br>Smart SaaS.', desc: 'Turn a promising idea into a product people love to use. Flexible platforms, clear interfaces, and room to grow.', tags: ['Product strategy', 'Web applications', 'Design systems'] },
      { cat: 'BRAND & VISUAL IDENTITY', title: 'A brand<br>that’s all you.', desc: 'More than a good-looking logo. A distinct visual world that gives your business a voice, a feeling, and a place of its own.', tags: ['Brand strategy', 'Visual identity', 'Art direction'] },
      { cat: 'SIGNAL · DATA & ANALYTICS', title: 'Your data,<br>finally talking.', desc: 'Your numbers already know a lot. We help them speak up: clean data, clear dashboards and insights you can actually act on.', tags: ['Dashboards', 'Data analysis', 'Data strategy'] },
      { cat: 'OFF SCRIPT · DIGITAL MARKETING & AI FILM', title: 'Off script.<br>On screen.', desc: 'Stories that stop the scroll. AI-made videos and films, social content and online campaigns that get your brand seen, and remembered.', tags: ['AI video & film', 'Social media', 'Online campaigns'] },
    ],
    contactLabel: 'YOUR MOVE',
    contact: ['Your next', 'big thing', '<em>starts with</em>', '<em>hello.</em>'],
    contactCopy: 'A mobile app? A bold new brand? A film, a dashboard? We’re all ears.',
    wa: 'Message us on WhatsApp',
    call: 'Or book a discovery call at',
    offersLabel: 'A CLEAR STARTING POINT',
    offers: ['Start smaller.', '<em>Grow with intention.</em>'],
    offersStory: ['Start', 'smaller.', '<em>Grow with</em>', '<em>intention.</em>'],
    offersIntro: 'Focused entry-level offers, designed with local budgets in mind.',
    from: 'From',
    fromShort: 'from',
    timeLabel: 'Timeline',
    items: [
      { name: 'Mobile SaaS starter prototype', price: '250,000 XOF', time: '1–2 weeks' },
      { name: 'Brand identity essentials', price: '150,000 XOF', time: '1–2 weeks' },
      { name: 'Combined launch starter', price: '375,000 XOF', time: '2–3 weeks' },
      { mod: 'SIGNAL', name: 'What your numbers are telling you', price: '300,000 XOF', time: 'depends on your needs' },
      { mod: 'OFF SCRIPT', name: 'Marketing & AI film, made' + NB + 'to' + NB + 'measure', price: '300,000 XOF', time: 'depends on your needs' },
    ],
    offersNote: 'Starting estimates, not binding quotes: scope, timing and price are confirmed after a discovery call.',
    processLabel: 'HOW WE MAKE IT HAPPEN',
    process: ['No black box.', '<em>Just good collaboration.</em>'],
    steps: [
      { title: 'Find the spark.', desc: 'We listen, ask the right questions, and get to the heart of your idea.' },
      { title: 'Make it tangible.', desc: 'We explore, sketch, and prototype. You’re part of the conversation, not waiting on the sidelines.' },
      { title: 'Build it right.', desc: 'Design and development come together, with the details getting the attention they deserve.' },
      { title: 'Keep it moving.', desc: 'Launch is a beginning. We help you learn, refine, and make your next move.' },
    ],
    banner: ['Not off the shelf.', '<u>Off the</u> script<b>.</b>'],
    bannerLine: 'Not off the shelf. <u>Off the</u> script<b>.</b>',
  },
};
const SERVICE_ICONS = ['mobile', 'saas', 'brand', 'data', 'film'];

// ---------- page shell ----------
const BASE_CSS = `
@font-face{font-family:SG;src:url(assets/SpaceGrotesk-Medium.ttf);font-weight:500}
@font-face{font-family:SG;src:url(assets/SpaceGrotesk-Bold.ttf);font-weight:700}
@font-face{font-family:MR;src:url(assets/Manrope-Regular.ttf);font-weight:400}
@font-face{font-family:MR;src:url(assets/Manrope-SemiBold.ttf);font-weight:600}
@font-face{font-family:MR;src:url(assets/Manrope-Bold.ttf);font-weight:700}
:root{--blue:#414cf1;--lime:#e5f2ac;--ink:#1d2027;--paper:#faf9f5;--line:#deded7;--quiet:#686a70;--lav:#d8d5f4;--bl:#e9eaff}
*{box-sizing:border-box}
html,body{margin:0;overflow:hidden}
body{position:relative;background:var(--paper);color:var(--ink);font-family:MR;-webkit-font-smoothing:antialiased}
.paper{background:var(--paper);color:var(--ink)}
.blue{background:var(--blue);color:var(--paper)}
.ink{background:var(--ink);color:var(--paper)}
.lime{background:var(--lime);color:var(--ink)}
.abs{position:absolute}
.lbl{font-family:SG;font-weight:500;text-transform:uppercase;display:flex;align-items:center;white-space:nowrap}
.lbl i{display:block;border-radius:50%;background:var(--blue);flex:none}
.blue .lbl i,.ink .lbl i{background:var(--lime)}
.h{font-family:SG;font-weight:500;letter-spacing:-.065em;line-height:1.03;margin:0}
.h .ln{display:block;white-space:nowrap}
.h u{color:var(--blue);text-decoration:underline;text-decoration-thickness:.04em;text-underline-offset:.11em;text-decoration-skip-ink:none}
.h b{color:var(--blue);font-weight:500}
.blue .h u,.blue .h b,.ink .h b{color:var(--lime)}
.ink .h u{color:var(--lime)}
.h em{font-style:normal;color:var(--blue)}
.blue .h em,.ink .h em{color:var(--lime)}
.lime .h em{color:var(--blue)}
.wm{display:block}
.badge{position:absolute;transform:rotate(7deg)}
.badge img{display:block;width:100%}
.badge span{display:block;text-align:center;font-family:SG;font-weight:500;white-space:nowrap}
.rule{position:absolute;height:1px;background:var(--line)}
.blue .rule{background:rgba(250,249,245,.28)}
.ink .rule{background:rgba(250,249,245,.18)}
.lime .rule{background:rgba(29,32,39,.16)}
.strip{display:flex;align-items:center;justify-content:space-between;font-family:SG;font-weight:500;white-space:nowrap}
.strip .svc span{display:inline-block}
.strip .svc b{color:var(--blue);font-weight:500}
.blue .strip .svc b,.ink .strip .svc b{color:var(--lime)}
.url{font-family:SG;font-weight:700;letter-spacing:-.01em;white-space:nowrap}
`;
const FIT_JS = `<script>
document.fonts.ready.then(function(){
  document.querySelectorAll('[data-fit]').forEach(function(el){
    var max=+el.getAttribute('data-fit');var fs=parseFloat(getComputedStyle(el).fontSize);
    el.style.width=max+'px';
    while(el.scrollWidth>max+1&&fs>8){fs-=1;el.style.fontSize=fs+'px';}
  });
  document.querySelectorAll('[data-fitbox]').forEach(function(el){
    var maxH=+el.getAttribute('data-fitbox');var fs=parseFloat(getComputedStyle(el).fontSize);
    while(el.scrollHeight>maxH+1&&fs>8){fs-=1;el.style.fontSize=fs+'px';}
  });
  document.body.setAttribute('data-ready','1');
});
</script>`;
const jobs = [];
function page(file, w, h, theme, css, body) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}
html,body{width:${w}px;height:${h}px}
${css}</style></head><body class="${theme}">${body}${FIT_JS}</body></html>`;
  const htmlName = file.replace(/\//g, '__') + '.html';
  fs.writeFileSync(path.join(srcDir, htmlName), html);
  jobs.push(`${htmlName}|${file}.png|${w}|${h}`);
}
const lines = (arr) => arr.map((l) => `<span class="ln">${l}</span>`).join('');
const wordmark = (theme) => (theme === 'blue' ? 'assets/kreativid-wordmark-white.svg' : theme === 'ink' ? 'assets/kreativid-wordmark-on-dark.svg' : 'assets/kreativid-wordmark.svg');
const svcStrip = (t) => t.short.map((s, i) => `<span><b>0${i + 1}</b>${NB}${s}</span>`).join('');

// ============ BANNERS ============
function banners(lang) {
  const t = T[lang];
  // X header 1500x500. Avatar overlaps the bottom-left (about x<420, y>320); mobile crops ~60px top and bottom.
  page(`banners/x-header-1500x500-${lang}`, 1500, 500, 'paper', `
.hl{left:96px;top:78px;font-size:100px}
.badge{left:1176px;top:76px;width:208px}
.badge span{font-size:13px;letter-spacing:3px;margin-top:16px}
.rule{left:450px;right:96px;top:378px}
.strip{position:absolute;left:450px;right:96px;top:398px;font-size:15px;letter-spacing:1.6px}
.strip .svc span{margin-right:26px}
.url{font-size:22px;letter-spacing:0}
.lbl{position:absolute;left:450px;top:36px;font-size:13px;letter-spacing:2.4px;gap:10px;color:var(--quiet)}
.lbl i{width:8px;height:8px}
`, `
<h1 class="h abs hl" data-fit="1010">${lines(t.banner)}</h1>
<div class="badge"><img src="assets/kreativid-badge.svg" alt=""><span>${t.orbit}</span></div>
<div class="rule"></div>
<div class="strip"><div class="svc">${svcStrip(t)}</div><div class="url">kreativid.com</div></div>`);

  // LinkedIn company cover 1128x191. Logo overlaps the bottom-left (about x<230, y>110).
  page(`banners/linkedin-cover-1128x191-${lang}`, 1128, 191, 'paper', `
.hl{right:206px;top:34px;font-size:46px;text-align:right}
.hl .ln{display:block}
.strip{position:absolute;right:206px;top:122px;font-size:12.5px;letter-spacing:1.3px;gap:26px;justify-content:flex-end}
.strip .svc span{margin-left:18px}
.url{font-size:16px}
.badge{left:952px;top:30px;width:116px}
.badge span{display:none}
`, `
<h1 class="h abs hl" data-fit="680"><span class="ln">${t.bannerLine}</span></h1>
<div class="strip"><div class="svc">${svcStrip(t)}</div><div class="url">kreativid.com</div></div>
<div class="badge"><img src="assets/kreativid-badge.svg" alt=""></div>`);

  // Facebook cover 1640x624. Mobile shows only the centre ~1110px (x 265-1375).
  page(`banners/facebook-cover-1640x624-${lang}`, 1640, 624, 'paper', `
.lbl{position:absolute;left:300px;top:118px;font-size:15px;letter-spacing:2.6px;gap:12px}
.lbl i{width:9px;height:9px}
.hl{left:300px;top:172px;font-size:96px}
.badge{left:1130px;top:150px;width:204px}
.badge span{font-size:13px;letter-spacing:3px;margin-top:16px}
.rule{left:300px;right:300px;top:452px}
.strip{position:absolute;left:300px;right:300px;top:474px;font-size:15px;letter-spacing:1.6px}
.strip .svc span{margin-right:24px}
.url{font-size:22px}
`, `
<div class="lbl"><i></i>${t.top}</div>
<h1 class="h abs hl" data-fit="790">${lines(t.banner)}</h1>
<div class="badge"><img src="assets/kreativid-badge.svg" alt=""><span>${t.orbit}</span></div>
<div class="rule"></div>
<div class="strip"><div class="svc">${svcStrip(t)}</div><div class="url">kreativid.com</div></div>`);

  // YouTube channel banner 2560x1440. Every device shows the centre 1546x423 (x 507-2053, y 508-931):
  // all text and the badge stay there. Computers show the full-width band (y 508-931), TVs the whole
  // image: the shapes around the safe area (blue block with the signature corner, lime card, lavender
  // and ink blocks, as on the cover of the brand guidelines) only fill those wider views.
  page(`banners/youtube-banner-2560x1440-${lang}`, 2560, 1440, 'paper', `
.dots{position:absolute;left:2130px;top:0;width:430px;height:1050px;background:var(--blue);border-bottom-left-radius:150px;
  background-image:radial-gradient(circle,var(--paper) 0 2.6px,transparent 3.2px);background-size:36px 36px;background-position:18px 18px}
.card{position:absolute;left:150px;top:585px;width:250px;height:290px;background:var(--lime);border:1.5px solid #dae79e;border-radius:4px;transform:rotate(-9deg);box-shadow:0 22px 25px -18px #4c514b45}
.lav{position:absolute;left:640px;top:1060px;width:340px;height:220px;background:var(--lav);border-radius:12px}
.lav::after{content:'';position:absolute;left:50%;top:50%;width:66px;height:66px;margin:-33px;border-radius:50%;background:var(--blue)}
.inkb{position:absolute;left:2130px;top:1110px;width:430px;height:220px;background:var(--ink);border-radius:4px 0 0 4px}
.lbl{position:absolute;left:560px;top:540px;font-size:20px;letter-spacing:3px;gap:13px}
.lbl i{width:11px;height:11px}
.hl{left:560px;top:584px;font-size:112px}
.badge{left:1750px;top:566px;width:230px}
.badge span{font-size:15px;letter-spacing:3.4px;margin-top:18px}
.rule{left:560px;right:560px;top:850px}
.strip{position:absolute;left:560px;right:560px;top:870px;font-size:19px;letter-spacing:2px}
.strip .svc span{margin-right:30px}
.url{font-size:28px}
`, `
<div class="dots"></div><div class="card"></div><div class="lav"></div><div class="inkb"></div>
<div class="lbl"><i></i>${t.top}</div>
<h1 class="h abs hl" data-fit="1080">${lines(t.banner)}</h1>
<div class="badge"><img src="assets/kreativid-badge.svg" alt=""><span>${t.orbit}</span></div>
<div class="rule"></div>
<div class="strip"><div class="svc">${svcStrip(t)}</div><div class="url">kreativid.com</div></div>`);
}

// ============ POSTS 1080x1350 ============
const POST_CSS = `
.top{position:absolute;left:84px;right:84px;top:76px;display:flex;justify-content:space-between;align-items:center}
.top .wm{height:46px}
.top .lbl{font-size:17px;letter-spacing:2.6px;gap:12px}
.top .lbl i{width:9px;height:9px}
.toprule{left:84px;right:84px;top:158px}
.foot{position:absolute;left:84px;right:84px;bottom:70px}
.foot .svc span{margin-right:22px}
.foot{font-size:17px;letter-spacing:1.8px}
.foot .url{font-size:26px;letter-spacing:0}
.footrule{left:84px;right:84px;bottom:124px}
.count{font-family:SG;font-weight:500;font-size:20px;letter-spacing:2px}
`;
function posts(lang) {
  const t = T[lang];
  const p = (n) => `posts/${n}-${lang}`;

  // 01 manifesto
  page(p('01-manifesto'), 1080, 1350, 'paper', POST_CSS + `
.hl{left:84px;top:214px;font-size:132px}
.pitch{position:absolute;left:84px;top:842px;width:560px;font-size:29px;line-height:1.5;margin:0}
.badge{left:704px;top:800px;width:270px}
.badge span{font-size:16px;letter-spacing:3.4px;margin-top:22px}
`, `
<div class="top"><img class="wm" src="${wordmark('paper')}" alt=""><div class="lbl"><i></i>${t.top}</div></div>
<div class="rule toprule"></div>
<h1 class="h abs hl" data-fit="912">${lines(t.hero)}</h1>
<p class="pitch">${t.pitch}</p>
<div class="badge"><img src="assets/kreativid-badge.svg" alt=""><span>${t.orbit}</span></div>
<div class="rule footrule"></div>
<div class="strip foot"><div class="svc">${svcStrip(t)}</div><div class="url">kreativid.com</div></div>`);

  // 02 carousel: cover
  page(p('02-carousel-1-cover'), 1080, 1350, 'blue', POST_CSS + `
.hl{left:84px;top:212px;font-size:124px}
.list{position:absolute;left:84px;right:84px;top:808px;margin:0;padding:0;list-style:none}
.list li{display:flex;align-items:baseline;gap:30px;border-top:1px solid rgba(250,249,245,.28);padding:19px 0 17px;font-family:SG;font-weight:500;font-size:31px;letter-spacing:-.02em;white-space:nowrap}
.list li b{color:var(--lime);font-weight:500;font-size:22px;letter-spacing:1px;width:34px}
.swipe{position:absolute;right:84px;bottom:70px;font-family:SG;font-weight:500;font-size:24px;letter-spacing:1px;display:flex;align-items:center;gap:14px;color:var(--lime)}
.intro{position:absolute;left:84px;bottom:74px;font-size:22px;margin:0;opacity:.92}
`, `
<div class="top"><img class="wm" src="${wordmark('blue')}" alt=""><div class="count">01 / 07</div></div>
<div class="rule toprule"></div>
<h1 class="h abs hl" data-fit="912">${lines(t.disc)}</h1>
<ul class="list">${t.names.map((n, i) => `<li><b>0${i + 1}</b>${n}</li>`).join('')}</ul>
<p class="intro">${t.discIntro}</p>
<div class="swipe">${t.swipe} <span style="font-size:30px">→</span></div>`);

  // 02 carousel: one slide per discipline
  t.services.forEach((s, i) => {
    const n = String(i + 1).padStart(2, '0');
    page(p(`02-carousel-${i + 2}-${SERVICE_ICONS[i]}`), 1080, 1350, 'paper', POST_CSS + `
.top .lbl{font-size:18px}
.col{position:absolute;left:84px;right:84px;top:222px;bottom:176px;display:flex;flex-direction:column;justify-content:space-between}
.head{position:relative;height:250px;flex:none}
.tile{position:absolute;left:6px;top:10px;width:230px;height:230px;background:var(--lime);border:2px solid var(--blue);border-radius:20px 20px 76px 20px;display:grid;place-items:center;transform:rotate(-5deg)}
.num{position:absolute;right:16px;top:-26px;font-family:SG;font-weight:500;font-size:250px;line-height:1;letter-spacing:-.07em;color:var(--blue)}
.txt{font-size:32px}
.txt h2{font-size:3.8em;line-height:1.02;letter-spacing:-.06em}
.txt p{font-size:1em;line-height:1.52;margin:.95em 0 0;color:#2b2e36}
.tags{display:flex;flex-wrap:wrap;gap:.44em;margin-top:1.05em}
.tags span{background:var(--bl);color:var(--blue);font-family:MR;font-weight:600;font-size:.72em;padding:.52em 1.04em;border-radius:999px;white-space:nowrap}
.foot .wm{height:34px}
.next{font-family:SG;font-weight:500;font-size:22px;letter-spacing:1px;color:var(--blue);display:flex;align-items:center;gap:12px}
`, `
<div class="top"><div class="lbl"><i></i>${s.cat}</div><div class="count">0${i + 2} / 07</div></div>
<div class="rule toprule"></div>
<div class="col">
<div class="head"><div class="tile">${icon(SERVICE_ICONS[i], 126, '#414cf1', 1.4)}</div><div class="num">${n}</div></div>
<div class="txt" data-fitbox="650"><h2 class="h">${s.title}</h2><p>${s.desc}</p><div class="tags">${s.tags.map((x) => `<span>${x}</span>`).join('')}</div></div>
</div>
<div class="rule footrule"></div>
<div class="strip foot"><img class="wm" src="${wordmark('paper')}" alt=""><div class="next">${i < 4 ? `${t.swipe} <span style="font-size:28px">→</span>` : 'kreativid.com'}</div></div>`);
  });

  // 02 carousel: closing slide
  page(p('02-carousel-7-contact'), 1080, 1350, 'ink', POST_CSS + `
.top .lbl{font-size:18px}
.hl{left:84px;top:214px;font-size:118px}
.copy{position:absolute;left:84px;width:880px;top:772px;font-size:29px;line-height:1.5;margin:0;color:rgba(250,249,245,.86)}
.wa{position:absolute;left:84px;top:950px;display:flex;align-items:center;gap:24px}
.wa .ic{width:92px;height:92px;border-radius:50%;background:var(--lime);display:grid;place-items:center;flex:none}
.wa small{display:block;font-family:MR;font-weight:600;font-size:22px;letter-spacing:.3px;color:rgba(250,249,245,.75)}
.wa strong{display:block;font-family:SG;font-weight:500;font-size:46px;letter-spacing:-.02em;margin-top:2px}
.foot .call{font-family:MR;font-weight:400;font-size:22px;letter-spacing:0;color:rgba(250,249,245,.75)}
.foot .url{color:var(--lime)}
.badge{left:800px;top:960px;width:170px}
.badge span{display:none}
`, `
<div class="top"><div class="lbl"><i></i>${t.contactLabel}</div><div class="count">07 / 07</div></div>
<div class="rule toprule"></div>
<h1 class="h abs hl" data-fit="912">${lines(t.contact)}</h1>
<p class="copy">${t.contactCopy}</p>
<div class="wa"><div class="ic">${waIcon(50, '#1d2027')}</div><div><small>${t.wa}</small><strong>${WHATSAPP}</strong></div></div>
<div class="badge"><img src="assets/kreativid-badge.svg" alt=""></div>
<div class="rule footrule"></div>
<div class="strip foot"><div class="call">${t.call}</div><div class="url">kreativid.com</div></div>`);

  // 03 offers
  page(p('03-offers'), 1080, 1350, 'paper', POST_CSS + `
.hl{left:84px;top:204px;font-size:80px;line-height:1.04}
.intro{position:absolute;left:84px;top:392px;width:900px;font-size:25px;line-height:1.45;margin:0;color:#2b2e36}
.rows{position:absolute;left:84px;right:84px;top:470px}
.row{display:grid;grid-template-columns:58px 1fr 290px;align-items:center;column-gap:18px;border-top:1px solid var(--line);padding:22px 0}
.row:last-child{border-bottom:1px solid var(--line)}
.row .n{font-family:SG;font-weight:500;font-size:20px;letter-spacing:1px;color:var(--blue);align-self:start;padding-top:8px}
.row h3{margin:0;font-family:SG;font-weight:500;font-size:33px;line-height:1.12;letter-spacing:-.035em}
.row h3 .mod{display:block;font-style:normal;font-family:MR;font-weight:700;font-size:15px;line-height:1;letter-spacing:2.6px;color:var(--blue);margin-bottom:10px}
.row p{margin:8px 0 0;font-size:20px;color:var(--quiet)}
.row .pr{text-align:right}
.row .pr small{display:block;font-size:18px;color:var(--quiet);font-weight:600}
.row .pr strong{display:block;font-family:SG;font-weight:700;font-size:38px;letter-spacing:-.03em;color:var(--ink);white-space:nowrap;margin-top:2px}
.note{position:absolute;left:84px;right:84px;bottom:150px;font-size:19px;line-height:1.5;margin:0;color:var(--quiet)}
`, `
<div class="top"><img class="wm" src="${wordmark('paper')}" alt=""><div class="lbl"><i></i>${t.offersLabel}</div></div>
<div class="rule toprule"></div>
<h1 class="h abs hl" data-fit="912">${lines(t.offers)}</h1>
<p class="intro">${t.offersIntro}</p>
<div class="rows">${t.items.map((it, i) => `<div class="row"><span class="n">0${i + 1}</span><div><h3>${it.mod ? `<em class="mod">${it.mod}</em>` : ''}${it.name}</h3><p>${t.timeLabel}${lang === 'fr' ? NB : ''}: ${it.time}</p></div><div class="pr"><small>${t.from}</small><strong>${it.price}</strong></div></div>`).join('')}</div>
<p class="note">${t.offersNote}</p>
<div class="rule footrule"></div>
<div class="strip foot"><div class="svc">${svcStrip(t)}</div><div class="url">kreativid.com</div></div>`);

  // 04 process
  page(p('04-process'), 1080, 1350, 'lime', POST_CSS + `
.hl{left:84px;top:206px;font-size:84px;line-height:1.04}
.steps{position:absolute;left:84px;right:84px;top:440px}
.step{display:grid;grid-template-columns:120px 1fr;column-gap:20px;border-top:1px solid rgba(29,32,39,.18);padding:28px 0 26px}
.step .n{font-family:SG;font-weight:500;font-size:64px;line-height:.9;letter-spacing:-.06em;color:var(--blue)}
.step h3{margin:0;font-family:SG;font-weight:500;font-size:42px;letter-spacing:-.045em;line-height:1.05}
.step p{margin:10px 0 0;font-size:24px;line-height:1.45;color:#2b2e36}
.foot .svc b{color:var(--blue)}
`, `
<div class="top"><img class="wm" src="${wordmark('paper')}" alt=""><div class="lbl"><i></i>${t.processLabel}</div></div>
<div class="rule toprule"></div>
<h1 class="h abs hl" data-fit="912">${lines(t.process)}</h1>
<div class="steps">${t.steps.map((s, i) => `<div class="step"><span class="n">0${i + 1}</span><div><h3>${s.title}</h3><p>${s.desc}</p></div></div>`).join('')}</div>
<div class="rule footrule"></div>
<div class="strip foot"><div class="svc">${svcStrip(t)}</div><div class="url">kreativid.com</div></div>`);
}

// ============ STORIES 1080x1920 ============
// Safe zone: keep text between y=250 and y=1580, and x<=930 (TikTok buttons on the right).
const STORY_CSS = `
.top{position:absolute;left:90px;right:150px;top:262px;display:flex;justify-content:space-between;align-items:center}
.top .wm{height:52px}
.lbl{font-size:19px;letter-spacing:2.6px;gap:12px}
.lbl i{width:10px;height:10px}
.url{font-size:44px}
`;
function stories(lang) {
  const t = T[lang];
  const s = (n) => `stories/${n}-${lang}`;

  page(s('01-intro'), 1080, 1920, 'paper', STORY_CSS + `
.toplbl{position:absolute;left:90px;top:356px}
.hl{left:90px;top:440px;font-size:128px}
.pitch{position:absolute;left:90px;top:1060px;width:800px;font-size:34px;line-height:1.5;margin:0}
.chips{position:absolute;left:90px;width:820px;top:1290px;display:flex;flex-wrap:wrap;gap:14px}
.chips span{font-family:SG;font-weight:500;font-size:24px;letter-spacing:1.6px;border:1.5px solid var(--blue);color:var(--blue);border-radius:999px;padding:12px 24px}
.chips span b{font-weight:500;margin-right:8px;opacity:.7}
.badge{left:740px;top:212px;width:190px}
.badge span{display:none}
.urlrow{position:absolute;left:90px;top:1478px;display:flex;align-items:center;gap:16px}
.urlrow i{font-style:normal;color:var(--blue);font-size:44px;font-family:SG}
`, `
<div class="top"><img class="wm" src="${wordmark('paper')}" alt=""></div>
<div class="lbl toplbl"><i></i>${t.top}</div>
<div class="badge"><img src="assets/kreativid-badge.svg" alt=""></div>
<h1 class="h abs hl" data-fit="840">${lines(t.hero)}</h1>
<p class="pitch">${t.pitch}</p>
<div class="chips">${t.short.map((x, i) => `<span><b>0${i + 1}</b>${x}</span>`).join('')}</div>
<div class="urlrow"><span class="url">kreativid.com</span><i>↗</i></div>`);

  page(s('02-offers'), 1080, 1920, 'blue', STORY_CSS + `
.toplbl{position:absolute;left:90px;top:356px}
.hl{left:90px;top:430px;font-size:118px}
.stack{position:absolute;left:90px;width:840px;top:966px}
.row{display:flex;justify-content:space-between;align-items:last baseline;gap:24px;border-top:1px solid rgba(250,249,245,.28);padding:20px 0}
.row span .mod{display:block;font-style:normal;font-family:MR;font-weight:700;font-size:17px;line-height:1;letter-spacing:2.6px;color:var(--lime);margin-bottom:8px}
.row:last-child{border-bottom:1px solid rgba(250,249,245,.28)}
.row span{font-family:SG;font-weight:500;font-size:29px;letter-spacing:-.02em;line-height:1.15}
.row strong{font-family:SG;font-weight:700;font-size:30px;color:var(--lime);white-space:nowrap}
.row strong small{font-family:MR;font-weight:600;font-size:20px;margin-right:8px;color:rgba(250,249,245,.8)}
.note{width:820px;font-size:22px;line-height:1.5;margin:28px 0 0;color:rgba(250,249,245,.85)}
.stack .url{display:block;margin-top:22px;color:var(--lime)}
`, `
<div class="top"><img class="wm" src="${wordmark('blue')}" alt=""></div>
<div class="lbl toplbl"><i></i>${t.offersLabel}</div>
<h1 class="h abs hl" data-fit="840">${lines(t.offersStory)}</h1>
<div class="stack"><div class="rows">${t.items.map((it) => `<div class="row"><span>${it.mod ? `<em class="mod">${it.mod}</em>` : ''}${it.name}</span><strong><small>${t.fromShort}</small>${it.price}</strong></div>`).join('')}</div>
<p class="note">${t.offersNote}</p>
<div class="url">kreativid.com</div></div>`);

  page(s('03-contact'), 1080, 1920, 'ink', STORY_CSS + `
.toplbl{position:absolute;left:90px;top:356px}
.hl{left:90px;top:440px;font-size:132px}
.wa{position:absolute;left:90px;top:1060px;display:flex;align-items:center;gap:28px}
.wa .ic{width:118px;height:118px;border-radius:50%;background:var(--lime);display:grid;place-items:center;flex:none}
.wa small{display:block;font-family:MR;font-weight:600;font-size:26px;color:rgba(250,249,245,.78)}
.wa strong{display:block;font-family:SG;font-weight:500;font-size:58px;letter-spacing:-.02em;margin-top:4px;white-space:nowrap}
.call{position:absolute;left:90px;top:1460px;font-size:26px;color:rgba(250,249,245,.78);margin:0}
.url{position:absolute;left:90px;top:1500px;color:var(--lime)}
.badge{left:780px;top:226px;width:150px}
.badge span{display:none}
`, `
<div class="top"><img class="wm" src="${wordmark('ink')}" alt=""></div>
<div class="lbl toplbl"><i></i>${t.contactLabel}</div>
<div class="badge"><img src="assets/kreativid-badge.svg" alt=""></div>
<h1 class="h abs hl" data-fit="840">${lines(t.contact)}</h1>
<div class="wa"><div class="ic">${waIcon(64, '#1d2027')}</div><div><small>${t.wa}</small><strong>${WHATSAPP}</strong></div></div>
<p class="call">${t.call}</p>
<div class="url">kreativid.com</div>`);
}

// ============ INSTAGRAM HIGHLIGHT COVERS 1080x1920 (language-neutral) ============
function highlights() {
  const set = [['01-apps', icon('mobile', 340, '#e5f2ac', 1.3)], ['02-saas', icon('saas', 340, '#e5f2ac', 1.3)], ['03-brand', icon('brand', 340, '#e5f2ac', 1.3)], ['04-data', icon('data', 340, '#e5f2ac', 1.3)], ['05-film', icon('film', 340, '#e5f2ac', 1.3)], ['06-contact', waIcon(300, '#e5f2ac')]];
  for (const [name, svg] of set)
    page(`highlights/highlight-${name}`, 1080, 1920, 'blue', `.c{position:absolute;left:0;right:0;top:0;bottom:0;display:grid;place-items:center}`, `<div class="c">${svg}</div>`);
}

for (const lang of ['fr', 'en']) { banners(lang); posts(lang); stories(lang); }
highlights();
fs.writeFileSync(path.join(outDir, 'jobs.txt'), jobs.join('\n'));
console.log(`${jobs.length} pages written to ${srcDir}`);
