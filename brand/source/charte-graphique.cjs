// Builds the printable KreativID brand guidelines from the files in brand/charte-graphique/:
// livret-de-marque.md (the brand book), tokens.json (colours, type), composants/*.md and *.png.
// Writes brand/charte-graphique/charte-graphique.html, then, with --pdf, prints it to
// charte-graphique.pdf with Microsoft Edge (headless) through a small local web server.
// Usage (from brand/source): node charte-graphique.cjs [--pdf]
// Needs Node 22+; for --pdf, Microsoft Edge (or EDGE_PATH).
const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const SITE = path.resolve(__dirname, '..', '..');
const DIR = path.join(SITE, 'brand', 'charte-graphique');
const EDGE = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const tokens = JSON.parse(fs.readFileSync(path.join(DIR, 'tokens.json'), 'utf8'));
const book = fs.readFileSync(path.join(DIR, 'livret-de-marque.md'), 'utf8').replace(/\r\n/g, '\n');
const colorByName = Object.fromEntries(tokens.color.tokens.map((t) => [t.name, typeof t.value === 'string' ? t.value : Object.values(t.value)[0]]));

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function inline(text) {
	const codes = [];
	let s = esc(text).replace(/`([^`]+)`/g, (_, c) => {
		codes.push(c);
		return `\u0000${codes.length - 1}\u0000`;
	});
	s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
	return s.replace(/\u0000(\d+)\u0000/g, (_, i) => {
		const c = codes[Number(i)];
		const dot = colorByName[c] ? `<i style="background:${colorByName[c]}"></i>` : '';
		return `<code>${dot}${c}</code>`;
	});
}

// Splits markdown into blocks: {type: h2|h3|p|ul|ol|table, ...}.
function parse(md) {
	const blocks = [];
	const lines = md.split('\n');
	for (let i = 0; i < lines.length; ) {
		const line = lines[i];
		if (!line.trim()) { i++; continue; }
		if (line.startsWith('## ')) { blocks.push({ type: 'h2', text: line.slice(3).trim() }); i++; continue; }
		if (line.startsWith('### ')) { blocks.push({ type: 'h3', text: line.slice(4).trim() }); i++; continue; }
		if (line.startsWith('# ')) { i++; continue; }
		if (line.startsWith('- ')) {
			const items = [];
			while (i < lines.length && lines[i].startsWith('- ')) items.push(lines[i++].slice(2));
			blocks.push({ type: 'ul', items });
			continue;
		}
		if (/^\d+\. /.test(line)) {
			const items = [];
			while (i < lines.length && /^\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\d+\. /, ''));
			blocks.push({ type: 'ol', items });
			continue;
		}
		if (line.startsWith('|')) {
			const rows = [];
			while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
			const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
			blocks.push({ type: 'table', head: cells(rows[0]), rows: rows.slice(2).map(cells) });
			continue;
		}
		const para = [];
		while (i < lines.length && lines[i].trim() && !/^(#|- |\||\d+\. )/.test(lines[i])) para.push(lines[i++]);
		blocks.push({ type: 'p', text: para.join(' ') });
	}
	return blocks;
}

function render(b) {
	switch (b.type) {
		case 'h3': return `<h3>${inline(b.text)}</h3>`;
		case 'p': return `<p>${inline(b.text)}</p>`;
		case 'ul': return `<ul>${b.items.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>`;
		case 'ol': return `<ol class="rules">${b.items.map((x, n) => `<li><span>${String(n + 1).padStart(2, '0')}</span><div>${inline(x)}</div></li>`).join('')}</ol>`;
		case 'table': return `<table><thead><tr>${b.head.map((h) => `<th>${inline(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
		default: return '';
	}
}

// Visual pages added to some sections.
const hex = (v) => (v.startsWith('#') ? v.toUpperCase() : v);
const rgb = (v) => {
	if (!v.startsWith('#')) return '';
	const n = parseInt(v.slice(1), 16);
	return `RVB ${(n >> 16) & 255} · ${(n >> 8) & 255} · ${n & 255}`;
};
const firstSentence = (s) => (s.match(/^.*?[.!?](\s|$)/) || [s])[0].trim();
const MAIN = ['paper', 'ink', 'blue', 'blue-light', 'lime', 'lavender', 'line', 'quiet'];
const swatches = () => {
	const card = (t, big) => `<div class="sw${big ? ' big' : ''}"><div class="chip" style="background:${t.value}"></div><strong>${t.name}</strong><span>${hex(t.value)}</span><span>${rgb(t.value)}</span>${big ? `<em>${esc(firstSentence(t.usage))}</em>` : ''}</div>`;
	const main = MAIN.map((n) => tokens.color.tokens.find((t) => t.name === n));
	const extra = tokens.color.tokens.filter((t) => !MAIN.includes(t.name));
	return `<div class="swatches">${main.map((t) => card(t, true)).join('')}</div><h3>Couleurs d’appoint</h3><div class="swatches small">${extra.map((t) => card(t, false)).join('')}</div>`;
};
const logos = () => {
	const tile = (file, bg, label, cls = '') => `<figure><div class="tile ${cls}" style="background:${bg}"><img src="${file}" alt="KreativID"></div><figcaption>${label}</figcaption></figure>`;
	return `<div class="logos">
${tile('../kreativid-wordmark.svg', 'var(--paper)', 'Principal · sur paper')}
${tile('../kreativid-wordmark.svg', 'var(--lime)', 'Principal · sur lime')}
${tile('../kreativid-wordmark-on-dark.svg', 'var(--ink)', 'Fond sombre · sur ink')}
${tile('../kreativid-wordmark-white.svg', 'var(--blue)', 'Blanc · sur blue, photo, vidéo')}
${tile('../kreativid-wordmark-black.svg', 'var(--white)', 'Une couleur · impression')}
${tile('../kreativid-badge.svg', 'var(--paper)', 'Badge KID.', 'badge')}
${tile('../kreativid-avatar.svg', 'var(--paper)', 'Avatar · recadré en rond', 'avatar')}
${tile('../../public/favicon.svg', 'var(--white)', 'Favicon · KID sans point', 'fav')}
</div>
<div class="clearspace"><div class="cs-box"><img src="../kreativid-wordmark.svg" alt="KreativID"></div><p>Zone de protection : un vide d’au moins trois fois la hauteur du point bleu tout autour du logo. Taille minimale du mot-symbole : 24 px de haut ; en dessous, le badge.</p></div>`;
};
const typeSpecimens = () => {
	const faces = [
		['Space Grotesk', 400, 'Regular · grands numéros'], ['Space Grotesk', 500, 'Medium · titres'], ['Space Grotesk', 700, 'Bold · logo'],
		['Manrope', 400, 'Regular · paragraphes'], ['Manrope', 600, 'SemiBold · boutons, libellés'], ['Manrope', 700, 'Bold · sélecteur de langue'],
	];
	const faceCards = faces.map(([f, w, l]) => `<div class="face"><div style="font-family:'${f}';font-weight:${w}">Aa</div><strong>${f} ${w}</strong><span>${l}</span></div>`).join('');
	const rows = tokens.type.groups.flatMap((g) => g.styles.map((s) => {
		const px = parseFloat(s.fontSize);
		const shown = Math.min(px, 30);
		const fam = tokens.type.families[s.family || g.family];
		const ls = s.letterSpacing ? (s.letterSpacing.endsWith('px') ? `${parseFloat(s.letterSpacing) * (shown / px)}px` : s.letterSpacing) : 'normal';
		const meta = [`${s.fontSize}`, s.lineHeight !== undefined ? `interligne ${String(s.lineHeight).replace('.', ',')}` : '', s.letterSpacing ? `interlettrage ${s.letterSpacing.replace('.', ',')}` : '', `graisse ${s.fontWeight}`].filter(Boolean).join(' · ');
		const caps = s.name === 'label' ? 'text-transform:uppercase;' : '';
		return `<div class="style"><div class="sample" style="font-family:${fam};font-size:${shown}px;font-weight:${s.fontWeight};letter-spacing:${ls};${caps}line-height:1.15">${esc(s.sample || s.name)}</div><div class="meta"><code>${s.name}</code> ${meta}${px > shown ? ' (réduit ici)' : ''}</div></div>`;
	})).join('');
	return `<div class="faces">${faceCards}</div><h3>Styles de texte</h3><div class="styles">${rows}</div>`;
};
const shapes = () => `<div class="shapes">
<figure><div class="demo-contact"><span>06 / À VOUS DE JOUER</span><b>Votre prochain grand projet <em>commence par un bonjour.</em></b></div><figcaption>Coin signature en haut à droite : bloc contact, fond blue-light.</figcaption></figure>
<figure><div class="demo-sketch"><div class="demo-card">UN PEU DE MAGIE DE MARQUE</div></div><figcaption>Coin signature en bas à droite : le carnet quadrillé, avec un objet penché.</figcaption></figure>
</div>`;
const social = () => {
	const fig = (src, label, cls) => `<figure class="${cls}"><img src="${src}" alt=""><figcaption>${label}</figcaption></figure>`;
	return `<div class="social">
${fig('../social/posts/01-manifesto-fr.png', 'Publication 1080 × 1350', 'post')}
${fig('../social/posts/03-offers-fr.png', 'Publication des offres', 'post')}
${fig('../social/stories/01-intro-fr.png', 'Story 1080 × 1920', 'story')}
${fig('../social/facebook/reels/01-kid-fr-cover.png', 'Couverture de Reel', 'story')}
</div>
<div class="social wide">
${fig('../social/banners/facebook-cover-1640x624-fr.png', 'Bannière Facebook 1640 × 624', 'banner')}
${fig('../kreativid-share-image.png', 'Image de partage du site 1200 × 630', 'banner')}
</div>`;
};
const components = () => {
	const names = ['Bouton', 'Libelle', 'CarteTarif', 'Champ', 'BlocSignature'];
	const titles = { Bouton: 'Bouton', Libelle: 'Libellé', CarteTarif: 'Carte tarif', Champ: 'Champ de formulaire', BlocSignature: 'Bloc à coin signature' };
	return names.map((n) => {
		const md = fs.readFileSync(path.join(DIR, 'composants', `${n}.md`), 'utf8').replace(/\r\n/g, '\n');
		const summary = md.split('\n\n')[1] || '';
		return `<section class="comp"><h3>${titles[n]}</h3><p>${inline(summary)}</p><img src="composants/${n}.png" alt="${titles[n]}"></section>`;
	}).join('');
};

const INSERT_END = { Logo: logos, Typographie: typeSpecimens, 'Formes et motifs': shapes, 'Réseaux sociaux': social };
const INSERT_AFTER_FIRST = { Couleurs: swatches };
const NO_BREAK = new Set(['Mise en page', 'Formes et motifs', 'Mouvement', 'États et accessibilité', 'À éviter']);

// Group blocks into sections.
const blocks = parse(book);
const intro = [];
const sections = [];
for (const b of blocks) {
	if (b.type === 'h2') sections.push({ title: b.text, blocks: [] });
	else (sections.length ? sections[sections.length - 1].blocks : intro).push(b);
}
sections.push({ title: 'Composants', blocks: [{ type: 'p', text: 'Les éléments d’interface du site, recopiés du code (`site/src/index.css`, même nom de classes). La feuille de style est dans `composants/composants.css`, les règles d’usage de chacun dans `composants/<Nom>.md`.' }], extra: components });

let num = 0;
const body = sections.map((s) => {
	num++;
	const label = `${String(num).padStart(2, '0')} / ${s.title.toUpperCase()}`;
	const parts = [];
	s.blocks.forEach((b, i) => {
		if (s.title === 'Couleurs' && b.type === 'table' && b.head[0] === 'Rôle') return; // shown as swatches
		parts.push(render(b));
		if (i === 0 && INSERT_AFTER_FIRST[s.title]) parts.push(INSERT_AFTER_FIRST[s.title]());
	});
	if (INSERT_END[s.title]) parts.push(INSERT_END[s.title]());
	if (s.extra) parts.push(s.extra());
	return `<section class="sec${NO_BREAK.has(s.title) ? ' cont' : ''}"><div class="label">${label}</div><h2>${inline(s.title)}<span>.</span></h2>${parts.join('\n')}</section>`;
}).join('\n');

const toc = sections.map((s, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${esc(s.title)}</li>`).join('');
const fontFaces = tokens.type.fonts.map((f) => `@font-face { font-family: '${f.family}'; src: url('${f.file}') format('truetype'); font-weight: ${f.weight}; font-style: normal; }`).join('\n');
const vars = tokens.color.tokens.map((t) => `--${t.name}: ${colorByName[t.name]};`).join(' ');
const date = new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>KreativID — Charte graphique</title>
<style>
${fontFaces}
:root { ${vars} --display: 'Space Grotesk', sans-serif; --body: 'Manrope', sans-serif; }
@page { size: A4; margin: 18mm 18mm 20mm; @bottom-left { content: "KreativID — Charte graphique"; font: 600 7pt 'Manrope', sans-serif; letter-spacing: 1px; color: #686a70; } @bottom-right { content: counter(page); font: 500 8pt 'Space Grotesk', sans-serif; color: #414cf1; } }
@page cover { margin: 0; @bottom-left { content: none; } @bottom-right { content: none; } }
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
html { background: var(--paper); }
body { margin: 0; font-family: var(--body); font-size: 9.5pt; line-height: 1.65; color: var(--ink); background: var(--paper); }
@media screen { body { max-width: 210mm; margin: 0 auto; padding: 0 18mm 18mm; } .cover { margin: 0 -18mm; } }
h1, h2, h3 { font-family: var(--display); font-weight: 500; margin: 0; }
p { margin: 0 0 9pt; }
strong { font-weight: 700; }
code { font-family: var(--body); font-weight: 600; font-size: .92em; background: var(--sketch); border-radius: 3px; padding: 0 4px; white-space: nowrap; }
code i { display: inline-block; width: 7px; height: 7px; border-radius: 50%; margin-right: 4px; border: 1px solid #0000001f; vertical-align: 0; }

/* Cover */
.cover { page: cover; position: relative; width: 210mm; height: 297mm; overflow: hidden; break-after: page; background: var(--paper); }
.c-blue { position: absolute; top: 0; right: 0; width: 118mm; height: 138mm; background: var(--blue); border-bottom-left-radius: 34mm; background-image: radial-gradient(circle, var(--paper) 0 1.1px, transparent 1.4px); background-size: 9.5mm 9.5mm; background-position: 5mm 5mm; }
.c-lime { position: absolute; left: 30mm; top: 54mm; width: 56mm; height: 66mm; background: var(--lime); border: 1px solid var(--lime-edge); border-radius: 1mm; transform: rotate(-9deg); box-shadow: 0 22px 25px -18px #4c514b45; }
.c-lav { position: absolute; left: 92mm; top: 146mm; width: 52mm; height: 34mm; background: var(--lavender); border-radius: 3mm; }
.c-lav::after { content: ''; position: absolute; left: 50%; top: 50%; width: 11mm; height: 11mm; margin: -5.5mm; border-radius: 50%; background: var(--blue); }
.c-ink { position: absolute; right: 0; top: 146mm; width: 58mm; height: 34mm; background: var(--ink); border-radius: .8mm 0 0 .8mm; }
.c-words { position: absolute; left: 22mm; right: 22mm; bottom: 26mm; }
.c-words img { width: 118mm; display: block; }
.c-words h1 { font-size: 30pt; letter-spacing: -.04em; line-height: 1.05; margin-top: 12mm; }
.c-words p { color: var(--quiet); font-size: 10pt; margin-top: 4mm; }
.c-words .lab { font-size: 7pt; font-weight: 600; letter-spacing: 1.5px; color: var(--ink); margin-top: 9mm; display: flex; justify-content: space-between; border-top: 1px solid var(--line); padding-top: 4mm; }

/* Contents */
.toc { break-after: page; }
.toc ol { list-style: none; padding: 0; margin: 10mm 0 0; columns: 2; column-gap: 12mm; }
.toc li { display: flex; gap: 5mm; padding: 3mm 0; border-top: 1px solid var(--line); font-family: var(--display); font-size: 13pt; letter-spacing: -.02em; break-inside: avoid; }
.toc li span { color: var(--blue); width: 9mm; }
.intro { font-size: 11pt; line-height: 1.7; margin-top: 8mm; color: var(--ink); }
.intro p:last-child { color: var(--quiet); font-size: 9.5pt; }

/* Sections */
.sec { break-before: page; }
.sec.cont { break-before: auto; break-inside: avoid; margin-top: 12mm; }
.label { break-after: avoid; font-size: 7pt; font-weight: 600; letter-spacing: 1.5px; border-top: 1px solid var(--line); padding-top: 3mm; }
h2 { break-after: avoid; font-size: 30pt; letter-spacing: -.05em; line-height: 1.05; margin: 5mm 0 7mm; }
h2 span { color: var(--blue); }
.toc h2 { margin-top: 0; }
h3 { break-after: avoid; font-size: 13pt; letter-spacing: -.02em; margin: 8mm 0 3mm; }
ul { list-style: none; padding: 0; margin: 0 0 9pt; }
ul li { position: relative; padding-left: 12px; margin-bottom: 4pt; }
ul li::before { content: ''; position: absolute; left: 0; top: .62em; width: 5px; height: 5px; border-radius: 50%; background: var(--blue); }
ol.rules { list-style: none; padding: 0; margin: 0; }
ol.rules li { display: grid; grid-template-columns: 16mm 1fr; padding: 4mm 0; border-top: 1px solid var(--line); break-inside: avoid; font-size: 11pt; line-height: 1.55; }
ol.rules li span { font-family: var(--display); font-size: 22pt; color: var(--blue); letter-spacing: -1.5px; line-height: 1; }
table { width: 100%; border-collapse: collapse; margin: 3mm 0 9pt; font-size: 8.8pt; break-inside: auto; }
th { text-align: left; font-size: 6.8pt; letter-spacing: 1.2px; text-transform: uppercase; font-weight: 600; color: var(--quiet); padding: 2mm 3mm 2mm 0; border-bottom: 1px solid var(--ink); }
td { padding: 2.2mm 3mm 2.2mm 0; border-bottom: 1px solid var(--line); vertical-align: top; }
tr { break-inside: avoid; }

/* Logos */
.logos { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; margin: 6mm 0; }
figure { margin: 0; break-inside: avoid; }
.tile { height: 26mm; border: 1px solid var(--line); border-radius: 1.5mm; display: grid; place-items: center; }
.tile img { width: 78%; }
.tile.badge img, .tile.avatar img { width: auto; height: 18mm; }
.tile.avatar img { border-radius: 50%; }
.tile.fav img { width: 8mm; }
figcaption { font-size: 7pt; color: var(--quiet); margin-top: 1.5mm; line-height: 1.4; }
.clearspace { display: grid; grid-template-columns: 70mm 1fr; gap: 8mm; align-items: center; margin-top: 4mm; break-inside: avoid; }
.cs-box { border: 1px dashed var(--blue); padding: 8mm; border-radius: 1mm; background: var(--white); }
.cs-box img { width: 100%; display: block; outline: 1px solid var(--line); }
.clearspace p { color: var(--quiet); margin: 0; }

/* Colours */
.swatches { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; margin: 5mm 0 2mm; }
.sw { break-inside: avoid; font-size: 7.5pt; line-height: 1.45; }
.sw .chip { height: 22mm; border-radius: 1.5mm; border: 1px solid #1d20271a; margin-bottom: 2mm; }
.sw strong { display: block; font-family: var(--display); font-weight: 500; font-size: 10pt; }
.sw span { display: block; color: var(--quiet); }
.sw em { display: block; font-style: normal; margin-top: 1.5mm; color: var(--ink); }
.swatches.small { grid-template-columns: repeat(4, 1fr); gap: 3mm; }
.swatches.small .chip { height: 9mm; }
.swatches.small strong { font-size: 8.5pt; }

/* Type */
.faces { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; margin: 6mm 0; }
.face { border-top: 1px solid var(--line); padding-top: 2mm; break-inside: avoid; }
.face div { font-size: 34pt; line-height: 1.1; letter-spacing: -.03em; }
.face strong { display: block; font-size: 8.5pt; }
.face span { font-size: 7.5pt; color: var(--quiet); }
.style { border-top: 1px solid var(--line); padding: 1.8mm 0; break-inside: avoid; }
.style .sample { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.style .meta { font-size: 7.5pt; color: var(--quiet); margin-top: 1mm; }

/* Shapes */
.shapes { display: grid; grid-template-columns: 1fr 1fr; gap: 6mm; margin-top: 6mm; }
.demo-contact { height: 42mm; background: var(--blue-light); border-radius: 1mm 16mm 1mm 1mm; padding: 5mm; display: flex; flex-direction: column; justify-content: space-between; }
.demo-contact span { font-size: 6pt; font-weight: 600; letter-spacing: 1.2px; }
.demo-contact b { font-family: var(--display); font-weight: 500; font-size: 15pt; line-height: 1.05; letter-spacing: -.05em; }
.demo-contact em { font-style: normal; color: var(--blue); }
.demo-sketch { position: relative; height: 42mm; border-radius: 1mm 1mm 16mm 1mm; background-color: var(--sketch); background-image: linear-gradient(#d9ddd166 1px, transparent 1px), linear-gradient(90deg, #d9ddd166 1px, transparent 1px); background-size: 6mm 6mm; overflow: hidden; }
.demo-card { position: absolute; left: 9mm; top: 8mm; width: 30mm; height: 25mm; background: var(--lime); border: 1px solid var(--lime-edge); border-radius: 1mm; transform: rotate(-9deg); box-shadow: 0 22px 25px -18px #4c514b45; font-size: 4.5pt; font-weight: 600; letter-spacing: 1px; padding: 3mm; }

/* Social */
.social { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; margin-top: 6mm; align-items: end; }
.social.wide { grid-template-columns: 1fr 1fr; }
.social img { width: 100%; display: block; border-radius: 1mm; border: 1px solid var(--line); }

/* Components */
.comp { break-inside: avoid; margin-top: 7mm; }
.comp h3 { margin-top: 0; }
.comp p { color: var(--quiet); }
.comp img { width: 100%; display: block; border: 1px solid var(--line); border-radius: 1.5mm; }
</style>
</head>
<body>
<section class="cover">
<div class="c-blue"></div><div class="c-lime"></div><div class="c-lav"></div><div class="c-ink"></div>
<div class="c-words"><img src="../kreativid-wordmark.svg" alt="KreativID"><h1>Charte graphique</h1><p>Logo, couleurs, typographies, mise en page, ton et composants.</p><div class="lab"><span>VERSION 1 · ${date.toUpperCase()}</span><span>KREATIVID.COM</span></div></div>
</section>
<section class="toc"><div class="label">SOMMAIRE</div><h2>Ce que contient cette charte<span>.</span></h2><div class="intro">${intro.map(render).join('')}</div><ol>${toc}</ol></section>
${body}
</body>
</html>
`;
fs.writeFileSync(path.join(DIR, 'charte-graphique.html'), html);
console.log('HTML:', path.join(DIR, 'charte-graphique.html'));

if (process.argv.includes('--pdf')) {
	const types = { '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ttf': 'font/ttf', '.css': 'text/css' };
	const server = http.createServer((req, res) => {
		const file = path.join(SITE, decodeURIComponent(new URL(req.url, 'http://x').pathname));
		if (!file.startsWith(SITE) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
		res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
		fs.createReadStream(file).pipe(res);
	});
	server.listen(0, '127.0.0.1', () => {
		const url = `http://127.0.0.1:${server.address().port}/brand/charte-graphique/charte-graphique.html`;
		const out = path.join(DIR, 'charte-graphique.pdf');
		const profile = fs.mkdtempSync(path.join(require('os').tmpdir(), 'kreativid-charte-'));
		if (fs.existsSync(out)) fs.rmSync(out);
		spawn(EDGE, ['--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${profile}`, '--no-pdf-header-footer', '--virtual-time-budget=10000', `--print-to-pdf=${out}`, url], { stdio: 'ignore' });
		// On Windows the first Edge process can hand over to a child and exit at once,
		// so wait for the PDF itself: done when its size stops changing (60 s at most).
		let last = -1, steady = 0, waited = 0;
		const timer = setInterval(() => {
			waited += 500;
			const size = fs.existsSync(out) ? fs.statSync(out).size : -1;
			steady = size > 0 && size === last ? steady + 1 : 0;
			last = size;
			if (steady >= 4 || waited >= 60000) {
				clearInterval(timer);
				server.close();
				setTimeout(() => { try { fs.rmSync(profile, { recursive: true, force: true }); } catch {} }, 3000);
				console.log(size > 0 ? `PDF: ${out} (${size} bytes)` : 'PDF was not written');
			}
		}, 500);
	});
}
