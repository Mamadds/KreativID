# Bouton

Les boutons de KreativID : un bouton principal `blue`, un bouton contour `ink`, et des boutons ronds pour les flèches et le contact.

## Quand l’utiliser

- **Principal** (`.button.button-blue`) pour l’action que la section existe pour faire, le plus souvent « Réserver un appel découverte ». Un seul par écran.
- **Contour** (`.header-cta`) pour la même action dans l’en-tête, ou une action secondaire.
- **Langue** (`.lang-toggle`) pour passer de FR à EN.
- **Flèche ronde** (`.round-arrow`) pour « voir plus » à côté d’un court texte.
- **Contact** (`.contact-button`), un seul, dans le bloc contact en fin de page.

## Ce que l’on fournit

Un libellé qui commence par un verbe, une majuscule au début seulement (« Démarrer un projet », « Envoyer ma demande »), et l’icône ArrowUpRight (Lucide, 18 px) après le texte. Pour les boutons ronds, un `aria-label` qui dit l’action.

## États

- Survol : `blue` passe à `blue-hover` ; le contour se remplit d’`ink` avec le texte en `paper` ; les ronds se remplissent de `lime` ; le bouton contact tourne de `tilt-phone`.
- Appui : le bouton se tasse à 98 %.
- Focus clavier : contour visible décalé de 5 px.
- Hauteur minimale 50 px (44 px sur mobile).

## À éviter

Deux boutons `blue` côte à côte, un bouton `lime` avec du texte, un texte tout en capitales.

Rendu statique, recopié de `site/src/index.css` et `site/src/components/site-header.tsx`.
