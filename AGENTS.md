# AGENTS.md — Règles de travail pour les agents IA

Toutes les interventions sur ce projet doivent respecter les règles suivantes.

## Projet

SaaS template : **Laravel 13** (PHP 8.3+) + **React 18 / Inertia.js v3** +
**shadcn/ui + Tailwind CSS v4** + **PostgreSQL 16 (Docker)**. Documentation
**VuePress** en français dans `docs/`. Tests **Pest 4**.

## Environnement et commandes de référence

| Action | Commande |
|---|---|
| Tests (local) | `C:/Users/33781/php-8.4.29/php.exe artisan test` (PHP local = 8.4) |
| Tests (conteneur) | `make test` (conteneur = PHP 8.3) |
| Build frontend | `npm run build` |
| Build doc | `cd docs && npm run build` (ou `make docs-build`) |
| Format PHP | `vendor/bin/pint` (Windows : `vendor\bin\pint.bat`, ou `make format-back`) |
| Format JS | `npm run format` |
| Vendor du conteneur | après `composer update` : `docker exec laravel_saas_app composer install` |

**Contrainte de version** : `config.platform.php = 8.3.38` — le `composer.lock`
doit rester installable en PHP 8.3 (conteneur Docker) et 8.4 (local).
Ne pas introduire de dépendance exigeant PHP >= 8.4.

## Règles par type de changement

### Changement backend (PHP / routes / migrations / contrôleurs)

1. Lancer les tests : `artisan test` — **les 25 tests doivent passer**.
2. Ajouter/adapter un test Pest si la modification est testable.
3. Formater avec Pint.
4. Si une route change, vérifier la sidebar du layout et `route().current(...)`
   dans le front.

### Changement frontend (JSX / composants / styles)

1. `npm run build` doit passer sans erreur.
2. Respecter les conventions : composants **shadcn/ui** uniquement
   (`@/components/ui/*`), tokens sémantiques Tailwind (`bg-muted`,
   `text-muted-foreground`...), jamais de `gray-*`/`indigo-*`.
3. Nouveau composant shadcn : `npx shadcn@latest add <nom>` (jamais de copier-coller maison).

### Changement de dépendances

1. `composer update` côté local, puis **`docker exec laravel_saas_app composer install`**
   (le vendor du conteneur est un volume Docker séparé).
2. Relancer les tests + `npm run build`.
3. Vérifier la compatibilité PHP 8.3 (voir contrainte ci-dessus).

### Documentation VuePress (obligatoire à chaque changement visible)

La doc (`docs/guide/`) est la vitrine du produit — **elle doit refléter
l'état réel du code** :

**Règle structure** : après **tout changement de structure du projet**
(nouveau dossier ou renommage, nouveau fichier racine comme `design.md`,
nouveau skill, nouveau Makefile target, déplacement de fichiers, changement
de stack), la doc **doit** être mise à jour dans la même intervention —
page concernée + sidebar si nécessaire. Une intervention n'est terminée
que si la doc reflète la nouvelle structure.

1. **Stack / versions** → mettre à jour `docs/guide/stack.md` (versions, packages).
2. **Nouvelle fonctionnalité** → documenter dans `docs/guide/features.md`
   (ou créer une page dédiée) et l'ajouter à la sidebar (`docs/.vuepress/config.js`).
3. **Frontend (structure, conventions, composants)** → `docs/guide/frontend.md`.
4. **Makefile / commandes** → `docs/guide/commands.md`.
5. **Seeders / données** → `docs/guide/database.md` (données du seeder réelles).
6. **Page d'accueil** → `docs/README.md` (ne pas oublier : c'est un fichier
   séparé de `docs/guide/README.md`).
7. Les valeurs documentées (emails, crédits, prix, versions) doivent être
   **vérifiées dans le code** avant d'être écrites.
8. Après modification : `cd docs && npm run build` doit passer (liens internes inclus).
9. Ne jamais committer `docs/.vuepress/.temp/` ni `docs/.vuepress/.cache/`
   (déjà dans `docs/.gitignore`).

## Hygiène générale

- **Design / thème** : le brief Stitch vit dans `design.md` ; toute
  modification du thème ou d'un composant UI passe par le skill
  `mockup-to-shadcn` (import des maquettes, extraction des tokens, boucle
  pixel perfect : audit des tokens + Playwright).

- **Commits** : suivre le skill `.agents/skills/commit/SKILL.md`
  (Conventional Commits — `feat:`, `fix:`, `docs:`, etc. — avec vérifications
  avant commit). Ce skill est partagé entre tous les agents (répertoire
  `.agents/`, lu aussi bien par Vibe que par les autres CLIs compatibles).

- **Définition de fini** : tests verts + build front OK + (si concerné) build doc OK
  + doc à jour. Pas de "j'ai modifié le fichier, ça doit marcher".
- Ne pas committer les artefacts : `public/build/`, `docs/.vuepress/dist`,
  `.temp`, `.cache`, `storage/logs`, `.env`.
- Les messages de commit suivent la convention existante (ex. `feat:`, `fix:`),
  en anglais.
- Avant de documenter une valeur (version, prix, identifiants de test),
  la relire dans le code source, pas de mémoire.
- Le webhook Stripe reste hors CSRF (`bootstrap/app.php`) ; toute nouvelle
  route de webhook doit y être ajoutée.
