# Logo

Les deux formes du logo KreativID, à poser telles quelles depuis les fichiers du groupe Logos : le mot-symbole « KreativID. » et le badge « KID. ».

## Quand l’utiliser

- **Mot-symbole** (`kreativid-wordmark`) dès qu’il y a la place : en-tête, pied de page, devis, première et dernière diapositive, fin de vidéo.
- **Badge** (`kreativid-badge`) sous 24 px de haut, en signature d’un visuel, ou comme objet posé dans une composition (`tilt-badge`).
- **Avatar** (`kreativid-avatar`) pour les photos de profil ; **favicon** pour l’onglet du navigateur.

## Ce que l’on fournit

Une image (`<img>`) qui pointe vers le fichier, avec un texte alternatif « KreativID ». Choisir la version d’après le fond :

| Fond | Fichier |
|---|---|
| `paper`, `white`, `lime`, `blue-light` | `kreativid-wordmark` |
| `ink` | `kreativid-wordmark-on-dark` |
| `blue`, photo, vidéo | `kreativid-wordmark-white` |
| impression une couleur | `kreativid-wordmark-black` |

## À faire, à éviter

- Laisser autour un vide de trois fois la hauteur du point bleu.
- Ne pas retaper le logo dans une police, ne pas le recolorer, l’étirer, l’ombrer ni le pencher (seul le badge se penche).
- Sur le site, l’en-tête écrit le logo en HTML (style `wordmark-text` : « Kreativ » `ink`, « ID » `blue`, point rond `blue` de 7 px) : c’est la seule exception.

Rendu statique avec les fichiers du groupe Logos (repris de `site/brand` et `site/public/favicon.svg`).
