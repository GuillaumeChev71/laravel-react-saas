---
name: commit
description: Load this skill whenever the user asks to commit, save changes to git, or create a commit in this repository. Enforces Conventional Commits (feat, fix, etc.) with verification before committing.
---

# Commit — Conventional Commits pour ce projet

## Avant de committer : vérifier

1. Relire `AGENTS.md` à la racine du projet (règles actives).
2. Vérifier l'état du dépôt : `git status` + `git diff` (et `git diff --cached`).
   Ne jamais committer à l'aveugle.
3. Exclure systématiquement les artefacts : `public/build/`, `docs/.vuepress/dist`,
   `docs/.vuepress/.temp/`, `docs/.vuepress/.cache/`, `storage/logs/`, `.env`.
   Si de tels fichiers sont stagés, les retirer (`git restore --staged <fichier>`)
   et vérifier que le `.gitignore` les couvre.
4. Selon ce que contient le diff, respecter la définition de fini d'`AGENTS.md` :
   - backend PHP modifié → tests Pest passés (`artisan test`)
   - frontend modifié → `npm run build` OK
   - doc modifiée → `cd docs && npm run build` OK
   Si une vérification n'a pas été faite dans la session, la faire maintenant
   ou dire explicitement qu'elle n'a pas été exécutée.
5. Ne committer **que ce qui a été demandé** : si le working tree contient des
   changements sans rapport avec la demande du moment, les laisser hors du commit.

## Format du message (Conventional Commits)

Structure : `<type>(<scope facultatif>): <description courte impérative>`

Types autorisés :

| Type | Usage |
|---|---|
| `feat` | Nouvelle fonctionnalité |
| `fix` | Correction de bug |
| `docs` | Documentation uniquement (VuePress, README, AGENTS.md) |
| `style` | Formatage / cosmétique sans impact logique |
| `refactor` | Restructuration sans changement de comportement |
| `perf` | Amélioration de performance |
| `test` | Ajout/correction de tests |
| `build` | Dépendances, build (composer, npm, vite, docker) |
| `ci` | Pipeline CI |
| `chore` | Tâches diverses sans impact code métier |

Règles :

- **En anglais**, minuscule, pas de point final, ≤ 72 caractères pour la ligne de sujet.
- Scope facultatif entre parenthèses : `feat(auth): ...`, `fix(dashboard): ...`,
  `docs(guide): ...`.
- Un commit = un seul sujet logique. Si le diff mélange plusieurs sujets,
  proposer plusieurs commits séparés.
- `!` si breaking change : `feat!: ...` ou `feat(api)!` + paragraphe
  `BREAKING CHANGE: <description>` dans le corps.
- Corps facultatif (une ligne vide sous le sujet) pour expliquer le *pourquoi*.

## Commande de commit (format obligatoire)

Toujours via un heredoc, sans trailer ni co-auteur (aucune attribution
d'agent dans les messages) :

```bash
git commit -m "$(cat <<'EOF'
<type>(<scope>): <description>

<corps facultatif>
EOF
)"
```

## Après le commit

1. Vérifier avec `git log -1 --stat` que le commit correspond à l'intention.
2. Ne **jamais** pusher sans demande explicite de l'utilisateur.
3. Si l'utilisateur demande ensuite d'annuler : `git reset --soft HEAD~1`
   (conserve les changements stagés).
