# Design (Stitch & pixel perfect)

Le projet dispose d'un système de design complet : un **brief à donner à
Google Stitch** pour concevoir les écrans, et un **skill agent** pour
transformer les maquettes en thème shadcn avec vérification pixel par pixel.

## Les trois pièces

| Pièce | Rôle |
|---|---|
| `design.md` (racine) | Brief à coller au début d'une session Stitch : identité produit, contraintes non négociables, écrans attendus |
| `.agents/skills/mockup-to-shadcn/` | Skill agent : import des maquettes, extraction des tokens, génération du thème shadcn, boucle pixel perfect |
| `resources/css/app.css` | Le thème shadcn (`:root` + `.dark`, oklch) — seule cible des tokens |

## Workflow

```text
design.md (brief) ──► Stitch (exploration, itérations avec l'utilisateur)
                          │ maquettes validées (dark + light)
                          ▼
              docs/design/mockups/*.png
                          │ skill mockup-to-shadcn
                          ▼
              docs/design/tokens.md ──► app.css (:root + .dark)
                          │
                          ▼
              audit des tokens (ΔE OKLab) + Playwright (baselines)
```

1. **Designer** : coller `design.md` dans Stitch, itérer écran par écran
   (l'utilisateur dialogue avec Stitch, pas l'agent).
2. **Rapatrier** : enregistrer les maquettes validées dans
   `docs/design/mockups/<ecran>-<dark|light>.png`.
3. **Thématiser** : l'agent extrait les tokens (couleurs converties en oklch,
   rayon, police) dans `docs/design/tokens.md` puis les écrit dans `app.css`.
4. **Vérifier** : boucle jusqu'au vert —
   - `node .agents/skills/mockup-to-shadcn/token-audit.mjs <css> <tokens.md>` :
     chaque token doit se retrouver dans le CSS (distance OKLab < 0.02,
     radius et police exacts)
   - Playwright : captures d'écran des écrans clés comparées aux baselines
     versionnées (`tests/visual/baselines/`)

## Ce que "pixel perfect" veut dire ici

Les maquettes Stitch ne partagent pas le DOM du projet : on ne vise pas
l'identité pixel de la page entière. On mesure ce qui est mesurable :

- **fidélité des tokens** : chaque couleur/rayon/police de la maquette,
  vérifié par le script d'audit (échec => corriger le thème)
- **non-régression visuelle** : l'app rendue ne change pas sans que ce soit
  voulu (Playwright, seuil `maxDiffPixelRatio: 0.01`)

## Règles

- Uniquement des modifications de tokens et de composants shadcn
  (`resources/js/components/ui/`) — jamais de style ad hoc dans les pages
- Un changement visuel voulu => régénérer les baselines Playwright et
  committer le diff
- Le brief `design.md` se met à jour avec le produit (nouveaux écrans,
  nouvelle audience)
