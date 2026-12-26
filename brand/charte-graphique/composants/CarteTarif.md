# CarteTarif

Le bloc qui présente une offre et son prix de départ : libellé, titre et phrase à gauche, carte `blue-light` avec le prix et le bouton à droite.

## Quand l’utiliser

Pour chaque offre de la section tarifs, et pour un devis ou une plaquette qui reprend les offres. Les offres s’empilent en lignes séparées par des filets `line`, jamais en grille de cartes.

## Ce que l’on fournit

- Le libellé de module (`.mini-label.is-blue`, ex. « SIGNAL »), le titre (style `offer-title`) et une phrase (`body-sm` en `quiet`).
- Dans la carte (`.package-price`) : « Estimation à partir de », le montant et sa devise (style `price`, ex. « 300 000 XOF »), le délai, puis le bouton principal pleine largeur.

## Règles

- Montant avec espaces fines entre les milliers et la devise après : « 300 000 XOF ». Conversions en EUR et USD indicatives seulement.
- Un seul bouton par carte, toujours « Réserver un appel découverte ».
- Typographie française : « Délai estimé : selon le besoin », avec une espace avant les deux-points.

Rendu statique, recopié de `site/src/components/home/packages.tsx` et `site/src/index.css`.
