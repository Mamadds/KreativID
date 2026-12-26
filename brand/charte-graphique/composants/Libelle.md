# Libelle

Les petits textes en capitales qui structurent les pages : libellé de section, catégorie de discipline, libellé d’offre, tags et liste d’exemples.

## Quand l’utiliser

- **Libellé de section** (`.section-label`) en tête de chaque section : à gauche le numéro et le nom (« 02 / NOTRE SAVOIR-FAIRE »), à droite une phrase courte en capitales.
- **Catégorie** (`.mini-label.is-quiet`) au-dessus du titre d’une discipline : « SIGNAL · DATA & ANALYSE ».
- **Libellé d’offre** (`.mini-label.is-blue`) au-dessus du titre d’une offre : « SIGNAL », « OFF SCRIPT ».
- **Tags** (`.tags`) sous une description, trois au plus.
- **Exemples** (`.service-examples`) : « Par exemple » en `blue`, puis trois situations concrètes avec une puce ronde `blue`.
- **Ligne d’en-tête** : point de statut `blue` (`.status-dot`) devant le nom du studio.

## Ce que l’on fournit

Le texte déjà en capitales pour les libellés (style `label`), en casse normale pour les tags et les exemples.

## À éviter

Des libellés de plus d’une ligne, des tags en couleur, plus de trois exemples.

Rendu statique, recopié de `site/src/index.css` et `site/src/components/home/expertise.tsx`.
