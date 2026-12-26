import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

const copy = {
  en: {
    label: 'A CLEAR STARTING POINT', title: 'Start smaller. Grow with intention.', intro: 'Focused entry-level offers, designed with local budgets in mind.', currency: 'Display currency', from: 'Estimated from', timeline: 'Estimated timeline:', cta: 'Book a discovery call',
    estimate: 'Starting estimates, not binding quotes. Final scope, timing, price and applicable taxes are confirmed after discovery. Larger applications, full identities and launch programmes are available by custom quote.',
    payments: 'For larger projects, we can agree milestone payments: for example 30% to start, 40% after design approval and 30% on delivery. The schedule is tailored and confirmed in your quote. No payment is taken here.',
    rates: 'Indicative conversions, not live rates: €1 = 655.957 XOF (fixed parity); $1 ≈ 613 XOF (rounded reference, 25 December 2026). Values are rounded for display; final quotes can be tailored to your budget and agreed currency.', sources: 'Rate references:', euro: 'EUR / XOF parity', dollar: 'USD / XOF reference',
    note: 'Send an inquiry and we’ll arrange a time by email or phone. No instant booking.', items: [
      { name: 'Mobile SaaS starter prototype', tagline: 'Validate one essential journey first.', amount: 250000, time: '1–2 weeks', deliverables: ['One focused discovery session', 'UX wireframes for up to 3 key screens', 'Mobile UI and a clickable core-journey prototype', 'One refinement round and design handoff'], detail: 'A smaller entry scope than the previous €3,500 package, not the same work at a discount. Design only; production development and hosting quoted separately.' },
      { name: 'Brand identity essentials', tagline: 'A clear visual starting point for your business.', amount: 150000, time: '1–2 weeks', deliverables: ['Focused brand discovery and one creative direction', 'One primary logo and a simple variation', 'Colour palette and typography recommendations', 'One refinement round, one-page guide and export assets'], detail: 'A focused alternative to the previous €2,000 identity package. Naming, extended guidelines, printing and third-party font licences excluded.' },
      { name: 'Combined launch starter', tagline: 'A small, coherent first step for brand and product.', amount: 375000, time: '2–3 weeks', deliverables: ['Brand essentials and 3-screen mobile prototype', 'Shared visual direction across brand and product', 'One launch-page wireframe', 'Compact launch asset kit and next-step roadmap'], detail: 'A smaller alternative to the previous €6,000 launch package. Full landing-page design, production development, hosting and campaigns are quoted separately.' },
      { module: 'SIGNAL', name: 'What your numbers are telling you', tagline: 'Dashboards and analysis sized to your needs.', amount: 300000, time: 'depends on your needs', deliverables: ['A discovery call about your data and the decisions it should support', 'A scope sized to your needs: dashboard, analysis or data strategy', 'Deliverables and timeline agreed before we start', 'A tailored quote after the discovery call'], detail: 'An estimate that depends on your needs: the final scope, timeline and price are set together after the discovery call.' },
      { module: 'OFF SCRIPT', name: 'Marketing & AI film, made to measure', tagline: 'Campaigns, content and AI videos sized to your goals.', amount: 300000, time: 'depends on your needs', deliverables: ['A discovery call about your brand, audience and goals', 'A scope sized to your needs: AI video or film, social content or online campaign', 'Deliverables and timeline agreed before we start', 'A tailored quote after the discovery call'], detail: 'An estimate that depends on your needs. Advertising budgets paid to platforms (Meta, Google, TikTok…) are not included.' },
    ],
  },
  fr: {
    label: 'UN POINT DE DÉPART CLAIR', title: 'Commencez petit. Grandissez avec intention.', intro: 'Des offres de départ ciblées, pensées pour les budgets locaux.', currency: 'Devise d’affichage', from: 'Estimation à partir de', timeline: 'Délai estimé\u00a0:', cta: 'Réserver un appel découverte',
    estimate: 'Estimations de départ, et non devis fermes. Le périmètre, les délais, le prix et les taxes applicables sont confirmés après un premier échange. Applications plus complètes, identités approfondies et programmes de lancement sur devis personnalisé.',
    payments: 'Pour les projets plus importants, un paiement par étapes peut être convenu : par exemple 30 % au démarrage, 40 % après validation du design et 30 % à la livraison. L’échéancier est adapté et confirmé dans votre devis. Aucun paiement n’est demandé ici.',
    rates: 'Conversions indicatives, non actualisées en direct : 1 € = 655,957 XOF (parité fixe) ; 1 $ ≈ 613 XOF (référence arrondie du 25 décembre 2026). Les montants affichés sont arrondis ; le devis final peut être adapté à votre budget et à la devise convenue.', sources: 'Références des taux :', euro: 'Parité EUR / XOF', dollar: 'Référence USD / XOF',
    note: 'Envoyez une demande : nous conviendrons d’un créneau par email ou téléphone. Pas de réservation instantanée.', items: [
      { name: 'Prototype SaaS mobile essentiel', tagline: 'Validez d’abord un parcours indispensable.', amount: 250000, time: '1 à 2 semaines', deliverables: ['Un échange de découverte ciblé', 'Maquettes UX de 3 écrans clés maximum', 'Interface mobile et prototype cliquable du parcours principal', 'Un cycle de retouches et dossier de design'], detail: 'Un périmètre réduit par rapport à l’ancien pack à 3 500 €, pas le même travail à prix réduit. Design uniquement ; développement en production et hébergement sur devis séparé.' },
      { name: 'Les essentiels de votre identité', tagline: 'Un point de départ visuel clair pour votre entreprise.', amount: 150000, time: '1 à 2 semaines', deliverables: ['Découverte ciblée et une direction créative', 'Un logo principal et une déclinaison simple', 'Palette de couleurs et recommandations typographiques', 'Un cycle de retouches, guide d’une page et fichiers exportés'], detail: 'Une alternative ciblée à l’ancien pack identité à 2 000 €. Naming, guide approfondi, impression et licences de polices tierces exclus.' },
      { name: 'Pack de lancement essentiel', tagline: 'Un premier pas cohérent pour la marque et le produit.', amount: 375000, time: '2 à 3 semaines', deliverables: ['Identité essentielle et prototype mobile de 3 écrans', 'Direction visuelle commune à la marque et au produit', 'Une maquette filaire de page de lancement', 'Kit visuel compact et feuille de route des prochaines étapes'], detail: 'Une alternative plus légère à l’ancien pack à 6 000 €. Design complet de la page de lancement, développement en production, hébergement et campagnes sur devis séparé.' },
      { module: 'SIGNAL', name: 'Ce que vos chiffres veulent dire', tagline: 'Tableaux de bord et analyses à la taille de votre besoin.', amount: 300000, time: 'selon le besoin', deliverables: ['Un échange de découverte sur vos données et les décisions à éclairer', 'Un périmètre adapté : tableau de bord, analyse ou stratégie data', 'Livrables et délais fixés ensemble avant de démarrer', 'Un devis personnalisé après l’appel découverte'], detail: 'Une estimation qui dépend de votre besoin : le périmètre, les délais et le prix final sont fixés ensemble après l’appel découverte.' },
      { module: 'OFF SCRIPT', name: 'Marketing & films IA sur mesure', tagline: 'Campagnes, contenus et vidéos IA à la taille de vos objectifs.', amount: 300000, time: 'selon le besoin', deliverables: ['Un échange de découverte sur votre marque, votre public et vos objectifs', 'Un périmètre adapté : vidéo ou film IA, contenus réseaux sociaux ou campagne en ligne', 'Livrables et délais fixés ensemble avant de démarrer', 'Un devis personnalisé après l’appel découverte'], detail: 'Une estimation qui dépend de votre besoin. Les budgets publicitaires versés aux plateformes (Meta, Google, TikTok…) ne sont pas inclus.' },
    ],
  },
};

type Currency = 'XOF' | 'EUR' | 'USD';
const rates: Record<Currency, number> = { XOF: 1, EUR: 655.957, USD: 613 };

export function Packages({ onStart }: { onStart: () => void }) {
  const { lang } = useI18n();
  const [currency, setCurrency] = useState<Currency>('XOF');
  const t = copy[lang];
  const price = (amount: number) => `${new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US', { maximumFractionDigits: 0 }).format(Math.round(amount / rates[currency]))} ${currency}`;
  return <section id="packages" className="packages-section section-rail" aria-labelledby="packages-title">
    <div className="section-label"><span>{t.label}</span><span>KREATIVID / 03</span></div>
    <div className="section-heading"><h2 id="packages-title">{t.title}</h2><p>{t.intro}</p></div>
    <label htmlFor="package-currency" style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, fontSize: 13 }}>{t.currency}<select id="package-currency" value={currency} onChange={event => setCurrency(event.target.value as Currency)} style={{ background: 'var(--blue-light)', border: '1px solid var(--line)', borderRadius: 6, padding: '12px 18px', color: 'var(--ink)', minHeight: 44 }}><option value="XOF">XOF — Franc CFA</option><option value="EUR">EUR — Euro</option><option value="USD">USD — Dollar</option></select></label>
    <div className="package-list">{t.items.map((item, index) => <article className="package-offer" key={item.name}>
      <div className="package-intro"><span className="mini-label">0{index + 1}{item.module ? <> · {item.module}</> : null}</span><h3>{item.name}</h3><p>{item.tagline}</p></div>
      <ul>{item.deliverables.map(deliverable => <li key={deliverable}>{deliverable}</li>)}</ul>
      <div className="package-price"><span>{t.from}</span><strong aria-live="polite" style={{ fontSize: 30 }}>{price(item.amount)}</strong><p>{t.timeline} {item.time}</p><button className="button button-blue" onClick={onStart}>{t.cta}<ArrowUpRight size={18} /></button></div>
      <p className="package-detail">{item.detail}</p>
    </article>)}</div>
    <p className="package-estimate">{t.estimate}</p><p className="package-estimate">{t.payments}</p><p className="package-estimate">{t.rates}</p>
    <p className="package-estimate">{t.sources} <a href="https://www.bceao.int" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>{t.euro} (BCEAO)</a> · <a href="https://wise.com/gb/currency-converter/usd-to-xof-rate/history" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline' }}>{t.dollar} (Wise)</a></p>
    <p className="package-estimate">{t.note}</p>
  </section>;
}
