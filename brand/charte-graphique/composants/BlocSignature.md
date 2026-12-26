# BlocSignature

Le bloc à coin signature : un aplat avec un seul grand coin arrondi (`radius-signature`) et trois coins presque droits (`radius-xs`). C’est la forme la plus reconnaissable de KreativID après le logo.

## Quand l’utiliser

- **Bloc contact** (`.contact-section`) : fond `blue-light`, grand coin en haut à droite, en fin de page. Titre en deux lignes (style `contact-title`, seconde ligne en `blue`) et bouton contact rond.
- **Zone d’illustration** (`.hero-playground`) : fond `sketch` quadrillé au pas `grid-pitch`, grand coin en bas à droite. On y pose des objets penchés (`.brand-object` : carte `lime`, `tilt-card`, `shadow-object`).
- Ailleurs (diapositive, visuel social, plaquette) : un bloc important par composition, pas plus.

## Ce que l’on fournit

Le contenu du bloc, et le coin choisi : en haut à droite ou en bas à droite. Sur mobile, le grand coin passe à `radius-signature-sm`.

## À éviter

Deux grands coins sur le même bloc, un grand coin sur tous les blocs d’une page, une ombre sous le bloc lui-même.

Rendu statique, recopié de `site/src/index.css` et `site/src/components/home/contact.tsx`.
