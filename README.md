# KreativID — kreativid.com

Site vitrine du studio KreativID. Exporté de Hostinger Horizons le 27/10/2026 puis simplifié en **site statique** hébergé sur Hostinger (offre Business).

## Structure

| Dossier / fichier | Rôle |
|---|---|
| `src/routes/home.tsx` | La page d'accueil (assemble les sections) |
| `src/components/home/` | Les sections : hero, studio, expertise, work, process, contact |
| `src/components/project-dialog.tsx` | Le formulaire « Let's create » |
| `src/lib/i18n.tsx` | **Tous les textes du site**, en anglais et en français |
| `src/index.css` | Les styles |
| `public/contact.php` | Reçoit le formulaire et l'envoie par email à contact@kreativid.com |
| `public/.htaccess` | Redirection HTTPS, cache, page 404 |
| `public/robots.txt`, `public/sitemap.xml` | Référencement |

## Travailler en local

Prérequis : Node.js 24.

```bash
npm install        # une seule fois
npm run dev        # site en direct sur http://localhost:3000
npm run build      # génère le site final dans build/client/
npm run preview    # affiche build/client/ sur http://localhost:3000
```

Le formulaire de contact ne fonctionne pas en local (il faut le PHP de Hostinger) : il affiche une erreur, c'est normal.

## Mise en ligne

Le site est hébergé sur l'offre Hostinger (site web classique, plus Horizons).

1. On modifie le code, puis `npm run build`.
2. On zippe le **contenu** de `build/client/` (avec le fichier caché `.htaccess`), on l'envoie dans `public_html` et on le déploie : via le connecteur Hostinger (Claude le fait : `hosting_files_start-upload` puis `hosting_websites_deploy-static-site-archive`), ou à la main dans hPanel → Gestionnaire de fichiers.
3. `git commit` et `git push` sur `main` pour garder l'historique sur GitHub. GitHub Actions construit aussi le site sur la branche `deploy` (utile si on branche un jour le déploiement Git de hPanel).

Adresse de test : `marvelous-aquamarine-finch-62.hostingersite.com` (même hébergement). On peut y publier une version pour la vérifier avant kreativid.com. Le formulaire n'y fonctionne pas (il n'accepte que kreativid.com).

## Assistant et WhatsApp

- `src/components/contact-shortcuts.tsx` : le numéro WhatsApp (`WHATSAPP_NUMBER`) et l'identifiant de l'assistant ElevenLabs.
- L'assistant lui-même (texte d'instructions, voix, langues, limites) se règle dans le tableau de bord ElevenLabs, pas ici. Si le numéro WhatsApp change, il faut aussi le changer dans ses instructions.
- **Texte seulement depuis le 25/12/2026** : la voix coûtait environ 400 crédits par minute, contre environ 80 crédits pour une discussion écrite entière. Pour la remettre, côté ElevenLabs : décocher « texte seulement » dans les réglages de conversation, autoriser à nouveau le client à changer ce réglage, et réactiver le choix Texte / Voix dans le widget. Rien à republier sur le site : le micro y est toujours autorisé.

## Mesure d'audience (depuis le 26/12/2026)

- **Cloudflare Web Analytics** compte les visites sans cookies ni données personnelles, donc sans bandeau de consentement. Les chiffres se lisent dans Cloudflare, menu « Analytics & logs », puis « Web analytics ».
- Le code est dans `src/components/analytics.tsx` (le jeton `CLOUDFLARE_BEACON_TOKEN` est public par nature). Il ne se charge que sur kreativid.com et www.kreativid.com : l'adresse de test et les aperçus locaux ne sont pas comptés.
- Le domaine kreativid.com reste géré par Hostinger. Ne pas changer ses serveurs de noms (« nameservers ») pour Cloudflare : les emails et le site dépendent de la zone DNS Hostinger.

## Sécurité (mise en place le 25/12/2026)

- **En-têtes** (`public/.htaccess`) : HTTPS imposé (HSTS), interdiction d'afficher le site dans un cadre, seul le micro est autorisé (mode vocal de l'assistant), version de PHP masquée, pas de liste des dossiers.
- **Formulaire** (`public/contact.php`) : accepté seulement depuis kreativid.com par un navigateur (en-tête Origin obligatoire), en JSON, 5 envois par heure et par visiteur, champ piège invisible `website` contre les robots.
- **Assistant ElevenLabs** : script figé en version 0.35.0 avec contrôle d'intégrité (`src/components/contact-shortcuts.tsx`, la procédure de mise à jour y est notée). Côté ElevenLabs : utilisable seulement depuis kreativid.com, 20 conversations par jour, 3 en même temps, 5 minutes maximum, enregistrements gardés 90 jours. Un visiteur ne peut pas réactiver la voix lui-même (refusé par le serveur, testé) ; il peut seulement choisir la langue.
- **Emails** : enregistrements SPF et DMARC (`p=none`, surveillance seulement) dans le DNS. Ne pas passer DMARC en `quarantine` avant d'avoir vérifié que les emails du formulaire passent les contrôles.
- **Hébergement** : SSH désactivé, CDN Hostinger activé, certificat SSL permanent.

## À savoir

- Le code de ce dossier est la **seule source de vérité**. Ne plus modifier le site dans Horizons : les deux ne se synchronisent pas.
- La boîte `contact@kreativid.com` doit exister dans Hostinger (Emails) pour que le formulaire fonctionne.
- Les exports Horizons sont conservés dans `../` (`horizons-export-*.zip` d'octobre, `horizons-live-2026-12-25.tar.gz` du 25/12). Ce dernier contient des secrets et les demandes reçues : ne jamais le mettre sur GitHub.
