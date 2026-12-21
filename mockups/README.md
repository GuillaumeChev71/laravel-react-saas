# mockups/ — revue de style (aucun impact sur l'app)

Dossier autonome de maquettes statiques pour **revoir le style du template**
avant de le thématiser. Aucun composant du projet n'est modifié — ces fichiers
ne sont liés à aucun build.

## Comment regarder

Ouvrir `index.html` (ou chaque écran) directement dans un navigateur.
Le conteneur Docker n'est pas nécessaire : HTML/CSS autonomes, police
auto-hébergée (`font.css` + licence `OFL.txt`).

## La direction : "measure"

Explorée avec le skill `design-taste-frontend` (générateur de directions) :

- **Une valeur vérifiée par écran** : le solde de crédits, le prix par crédit,
  le résultat du calcul — chaque écran mène avec un chiffre aligné en
  chiffres tabulaires (`font-variant-numeric: tabular-nums`)
- **Familjen Grotesk** partout (500, -0.02em) — licence OFL incluse
- **Surfaces sombres chaudes + un seul accent ambre** ; variante light du
  dashboard incluse pour juger les deux modes
- Pas de décor : ni icônes décoratives, ni badges, ni dégradés — la hiérarchie
  vient de la typographie et des chiffres

## Écrans

| Fichier | Écran | Notes |
|---|---|---|
| `welcome.html` | Landing | Ouverture "measure" : les 25 tests Pest comme valeur vérifiée |
| `dashboard.html` | Dashboard dark | Sidebar + solde + table d'usage |
| `dashboard-light.html` | Dashboard light | Même écran en clair |
| `feature.html` | Calculate Sum | Entrées → résultat, coût affiché, état verrouillé |
| `pricing.html` | Buy Credits | 3 packs, prix par crédit calculé (réel : 0.25 / 0.20 / 0.10 $) |
| `login.html` | Auth | Carte centrée |
| `index.html` | Galerie | Sommaire cliquable |

## Ensuite

Si la direction est validée : rapatrier via le skill `mockup-to-shadcn`
(extraction des tokens → thème `app.css` → boucle pixel perfect). Pour
comparer avec d'autres directions, relancer `style.mjs` avec d'autres
concepts (`exploded`, `afterimage`, `field`...) et générer d'autres lots.
