# Fonctionnalités

## Authentification

Fournie par **Laravel Breeze** (stack React + Inertia) :

- Connexion / inscription
- Réinitialisation de mot de passe
- Vérification d'email
- Confirmation de mot de passe (zone sécurisée)
- Gestion du profil (nom, email, mot de passe, suppression de compte)

Tous les écrans sont rendus avec des composants **shadcn/ui** (Card, Input,
Button, Alert, AlertDialog...).

## Système de crédits

Chaque utilisateur dispose d'un solde `available_credits` (`users` table).

### Achat de crédits (Stripe)

La page **Buy Credits** (`/buy-credits`) affiche les packages définis dans la
table `packages` (créés par le seeder : Basic, Silver, Gold).

1. L'utilisateur choisit un package → `CreditController@buyCredits` crée une
   session **Stripe Checkout** et une `Transaction` (statut `pending`,
   `session_id` enregistré).
2. Paiement sur Stripe, puis redirection vers `/buy-credits/success` ou
   `/buy-credits/cancel`.
3. Le webhook `POST /buy-credits/webhook` (hors CSRF, voir `bootstrap/app.php`)
   valide la signature Stripe et crédite l'utilisateur sur l'événement
   `checkout.session.completed`.

::: tip Test local du webhook
```bash
stripe listen --forward-to localhost:8000/buy-credits/webhook
```
:::

Les clés Stripe sont configurées via `STRIPE_SECRET_KEY` (`.env`).

## Fonctionnalités consommatrices de crédits

Deux calculateurs d'exemple, chacun consommant des crédits par utilisation :

| Fonctionnalité | Route | Opération | Coût |
|---|---|---|---|
| Calculate Sum | `/feature1` | Addition | 1 crédit |
| Calculate Difference | `/feature2` | Soustraction | 3 crédits |

Chaque utilisation :

1. vérifie le solde (écran verrouillé si crédits insuffisants) ;
2. décrémente `available_credits` (`User::decreaseCredits`) ;
3. journalise l'usage dans `used_features` (`credits`, `data` JSON).

## Tableau de bord

`/dashboard` affiche l'historique paginé des fonctionnalités utilisées
(`UsedFeatureResource`) : fonctionnalité, crédits consommés, catégorie, date et
données additionnelles.

## Modèles

| Modèle | Rôle |
|---|---|
| `User` | Utilisateur + solde de crédits (`decreaseCredits`) |
| `Feature` | Fonctionnalité (`name`, `description`, `required_credits`) |
| `Package` | Pack de crédits (`name`, `price`, `credits`) |
| `Transaction` | Achat Stripe (`credits`, `session_id`, `status`) |
| `UsedFeature` | Journal d'utilisation (`data` JSON) |
