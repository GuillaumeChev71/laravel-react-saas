# Stack Technique

## Backend

- **Framework** : Laravel 13 (PHP 8.3 – 8.5)
- **Authentification** : Laravel Breeze (stack React + Inertia), Sanctum
- **Base de données** : PostgreSQL 16
- **Paiement** : Stripe (Checkout + webhook)
- **Tests** : Pest 4 (25 tests, 61 assertions)
- **Containerisation** : Docker Compose (conteneur `app` PHP 8.3 + `postgres`)

## Frontend

- **Framework** : React 19 avec Inertia.js v3 (requis par les composants
  shadcn/ui v4, qui s'appuient sur les refs-as-props de React 19)
- **Composants UI** : [shadcn/ui](https://ui.shadcn.com/) (Radix UI + CVA)
- **Styling** : Tailwind CSS v4 (config CSS-first, thème dark par défaut)
- **Icônes** : [Lucide](https://lucide.dev/)
- **Police** : Familjen Grotesk (auto-hébergée via `@fontsource-variable/familjen-grotesk`, licence OFL)
- **Build** : Vite 7

## Versions verrouillées

Les versions sont définies dans `composer.json` et `package.json`. La contrainte
`config.platform.php = 8.3.38` garantit que les dépendances installées
fonctionnent à la fois en local (PHP 8.4) et dans le conteneur Docker (PHP 8.3).

## Ressources externes

- [Documentation Laravel](https://laravel.com/docs)
- [Documentation Inertia.js](https://inertiajs.com/)
- [Documentation React](https://react.dev/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- [Stripe Documentation](https://docs.stripe.com/)
