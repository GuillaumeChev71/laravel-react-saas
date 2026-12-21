# Frontend (shadcn/ui)

## Structure

```
resources/js/
├── app.jsx                    # Point d'entrée Inertia (+ TooltipProvider)
├── Layouts/
│   ├── AuthenticatedLayout.jsx  # Sidebar SaaS (collapsible "icon")
│   └── GuestLayout.jsx          # Colonne centrée (pages Auth)
├── components/
│   ├── ui/                    # Composants shadcn/ui générés
│   ├── AppLogo.jsx            # Logo de l'application
│   ├── Feature.jsx            # Wrapper des pages Feature 1/2 (verrou crédits)
│   ├── InputError.jsx         # Message d'erreur de validation
│   └── PackagesPricingCards.jsx
├── Pages/
│   ├── Auth/                  # Login, Register, Forgot, Reset, Confirm, VerifyEmail
│   ├── Credit/Index.jsx       # Achat de crédits (pricing cards)
│   ├── Dashboard.jsx          # Historique d'utilisation (Table + pagination)
│   ├── Feature1/ Feature2/    # Calculateurs
│   ├── Profile/               # Profil + partials (3 Cards)
│   └── Welcome.jsx            # Landing page
├── hooks/                     # use-mobile (utilisé par la sidebar)
└── lib/utils.js               # Helper cn() (clsx + tailwind-merge)
```

## Layout authentifié

Le layout `AuthenticatedLayout` fournit :

- une **sidebar** (composant shadcn `sidebar`, repliable en mode icônes) avec
  la navigation : Dashboard, Feature 1, Feature 2, Buy Credits ;
- un **menu utilisateur** en pied de sidebar (profil, déconnexion) ;
- une **top bar** avec le badge de crédits et le bouton "Get More".

Les pages passent un titre via la prop `header` ; le contenu est rendu dans
`<main>` déjà paddé — les pages n'ajoutent pas de wrapper `py-12`.

## Ajouter un composant shadcn/ui

Les composants sont générés par le CLI officiel :

```bash
npx shadcn@latest add <composant>
# exemple : npx shadcn@latest add sonner
```

Le code est généré dans `resources/js/components/ui/` et vous appartient :
modifiez-le librement.

## Thème (Tailwind CSS v4)

- Configuration **CSS-first** dans `resources/css/app.css` (plus de
  `tailwind.config.js`) : variables oklch light/dark, import `tw-animate-css`.
- **Dark mode** : activé par défaut via `class="dark"` sur `<html>`
  (`resources/views/app.blade.php`), variante `dark` déclarée avec
  `@custom-variant`.
- Police **Familjen Grotesk** chargée par `@fontsource-variable/familjen-grotesk` (auto-hébergée, licence OFL).
- Utilisez toujours les tokens sémantiques (`bg-muted`, `text-muted-foreground`,
  `border-border`, `text-destructive`...) plutôt que des couleurs `gray-*`.

## Conventions

- Imports : `@/components/ui/button`, `@/lib/utils`, `@/Layouts/...`
- Champs de formulaire : `Label` + `Input` + `InputError`
- `Checkbox` (Radix) : `onCheckedChange` au lieu de `onChange`
- Messages flash : `Alert` ; confirmations destructives : `AlertDialog`
