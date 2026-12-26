# Champ

Les champs du formulaire de demande : libellé au-dessus, cadre `line` sur fond `white`, aide en petit dessous.

## Quand l’utiliser

Dans la fenêtre de demande du site et dans tout formulaire KreativID (inscription, brief). Un champ par ligne ; deux champs courts peuvent partager une ligne sur grand écran.

## Ce que l’on fournit

- Un libellé court, sous forme de question ou de nom : « Votre nom », « À quoi pensez-vous ? ».
- Un exemple en texte indicatif : « Jean Dupont », « Qu’aimeriez-vous créer ? Pour qui ? ».
- Une aide (`small`) seulement si elle rassure ou précise : « Nous utilisons vos coordonnées uniquement pour vous répondre au sujet de votre projet. »
- En cas d’erreur, une phrase en `error` qui dit quoi faire (`.dialog-error`).

## Règles

Libellé toujours visible (jamais seulement dans le champ), cible de 44 px de haut au moins, bouton d’envoi principal `blue` en bas : « Envoyer ma demande ».

Rendu statique, recopié de `site/src/components/project-dialog.tsx` et `site/src/index.css`.
