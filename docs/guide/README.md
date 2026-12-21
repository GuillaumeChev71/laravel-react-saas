# Introduction

Application SaaS construite avec **Laravel 13** et **React** (Inertia.js),
habillée avec **shadcn/ui** et **Tailwind CSS v4**.

Le projet fournit une base complète pour lancer un produit SaaS :
authentification, système de crédits avec paiement Stripe, deux fonctionnalités
consommatrices de crédits et un tableau de bord d'utilisation.

Cette documentation décrit l'installation, la configuration et les commandes de
développement du projet.

## Démarrage rapide

```bash
# 1. Dépendances
composer install
npm install

# 2. Base de données (PostgreSQL via Docker)
docker compose up -d

# 3. Configuration
cp .env.example .env
php artisan key:generate
php artisan migrate

# 4. Lancer le projet
make dev
```

Le backend sera accessible sur `http://localhost:8000`.

::: warning Prérequis PHP
Le projet exige **PHP 8.3 minimum**. En local, vérifiez votre version avec
`php -v` avant de lancer `composer install`.
:::

## Liens utiles

- [Stack technique](/guide/stack)
- [Fonctionnalités](/guide/features)
- [Guide d'installation](/guide/installation)
- [Configuration de la base de données](/guide/database)
- [Frontend (shadcn/ui)](/guide/frontend)
- [Design (Stitch & pixel perfect)](/guide/design)
- [Démarrage de l'application](/guide/development)
- [Commandes de développement](/guide/commands)
