# Charte graphique KreativID

![Couverture de la charte graphique](composants/couverture.png)

La charte graphique complète du studio : ton, logo, couleurs, typographies, mise en page, formes, icônes, mouvement, accessibilité, réseaux sociaux, ce qu'il faut éviter, et les composants du site.

**Pour la lire ou l'imprimer, ouvrir [`charte-graphique.pdf`](charte-graphique.pdf)** (A4, 18 pages).

Version 1, décembre 2026, tirée du site au commit `7843f2d`.

## Ce que contient ce dossier

| Fichier | Contenu |
|---|---|
| `charte-graphique.pdf` | La charte mise en page, prête à imprimer ou à envoyer. |
| `charte-graphique.html` | La même chose en page web : s'ouvre dans le navigateur, se réimprime en PDF. Elle va chercher les logos dans `../` et les visuels dans `../social/` : garder le dossier `brand/` entier. |
| `livret-de-marque.md` | Le texte de la charte, à modifier en premier quand une règle change. |
| `tokens.json` | Les valeurs de la marque (couleurs, tailles de texte, espacements, arrondis, ombres, inclinaisons), avec leur usage. |
| `tokens.css` | Les mêmes valeurs en variables CSS (`var(--blue)`, `var(--radius-signature)`…), à reprendre dans un nouveau site ou une présentation web. |
| `fonts/` | Space Grotesk (titres, logo) et Manrope (texte), licence libre OFL. À installer sur l'ordinateur pour faire des documents à la main. |
| `composants/` | Les éléments du site (bouton, libellé, carte tarif, champ de formulaire, bloc à coin signature, logo) : une image chacun, ses règles d'usage (`.md`) et la feuille de style commune `composants.css`. |

Les fichiers du logo et le kit réseaux sociaux restent à leur place, dans [`../`](../README.md) et [`../social/`](../social/README.md).

## Version en ligne

La même charte existe sur claude.ai, sous le nom « KreativID — Charte graphique » : https://claude.ai/artifact/YAMg8wDaFLyQ4QbSWaA6do

Elle est privée (visible seulement par le propriétaire du compte) tant qu'on ne la partage pas depuis claude.ai. Ce dossier en est la copie locale, et il fait foi s'ils divergent.

## Mettre à jour la charte

1. Modifier `livret-de-marque.md` (le texte) ou `tokens.json` (les valeurs).
2. Si une valeur de `tokens.json` change, reporter le changement dans `tokens.css` et dans le site (`site/src/index.css`).
3. Refaire le HTML et le PDF, depuis `brand/source/` : `node charte-graphique.cjs --pdf` (Node 22 et Microsoft Edge suffisent, rien à installer).
4. Changer la version et la date en haut de ce fichier.

Les images de `composants/` sont des captures : il faut les refaire à la main si l'apparence du site change.
