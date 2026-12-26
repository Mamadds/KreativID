# Logo KreativID

Les fichiers officiels du logo. Les lettres sont vectorisées : les SVG s'affichent partout de la même façon, sans avoir besoin de la police.

La charte graphique complète (ton, couleurs, typographies, mise en page, composants), en PDF prêt à imprimer, est dans [`charte-graphique/`](charte-graphique/README.md).

## Quel fichier pour quel usage

| Fichier | Usage |
|---|---|
| `kreativid-wordmark.svg` / `.png` | Logo principal, sur fond clair (site, devis, factures, présentations). |
| `kreativid-wordmark-on-dark.svg` / `.png` | Sur fond sombre : « Kreativ » blanc cassé, « ID. » vert citron. |
| `kreativid-wordmark-white.svg` / `.png` | Tout blanc : sur photo ou vidéo (filigrane, fin de film Off Script). |
| `kreativid-wordmark-black.svg` / `.png` | Tout noir : impression en une couleur, tampon. |
| `kreativid-badge.svg` / `.png` | Le symbole « KID. » (Kreative IDentity) dans son carré citron, fond transparent : K couleur encre, ID et le point en bleu, comme dans le logo « KreativID. ». |
| `kreativid-avatar.svg` / `.png` | Photo de profil des réseaux sociaux (carré plein ; les réseaux le recadrent en rond). |
| `kreativid-share-image.png` | Image d'aperçu quand on partage kreativid.com (1200 × 630). |

Les PNG font 2400 px de large (logos) ou 1024 px (badge, avatar), avec fond transparent sauf l'avatar.

Le kit réseaux sociaux (bannières, publications, stories, bios et calendrier de lancement) est dans [`social/`](social/README.md).

## Couleurs

| Nom | Code |
|---|---|
| Bleu KreativID | `#414CF1` |
| Vert citron | `#E5F2AC` |
| Encre | `#1D2027` |
| Papier | `#FAF9F5` |

## Police

Space Grotesk (gratuite, licence OFL) : Bold pour le logo, Medium pour le « KID. » et les titres. Le texte courant du site est en Manrope.

## Règles simples

- Laisser autour du logo un espace vide au moins égal à la hauteur du point bleu × 3.
- Ne pas déformer, ne pas changer les couleurs, ne pas ajouter d'ombre.
- En dessous de 24 px de haut, utiliser le badge « KID. » plutôt que le logo complet.
- L'icône d'onglet du navigateur (favicon) garde « KID » sans le point : à 16 px, le point serait illisible.

## Refaire les fichiers

`source/generate-logos.cjs` recrée les SVG à partir de la police (`node generate-logos.cjs <dossier-polices> <dossier-sortie>`, avec la bibliothèque `opentype.js`). `source/share-image.html` est la mise en page de l'image de partage. Il suffit d'en faire une capture de 1200 × 630, avec les polices Space Grotesk dans `source/fonts/`.
