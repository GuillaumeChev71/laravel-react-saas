---
name: mockup-to-shadcn
description: Load when the user brings design mockups (Google Stitch, Figma exports, PNG screenshots) to implement, wants to extract design tokens from mockups and generate a matching shadcn/ui theme, or asks to verify pixel-perfect fidelity between mockups, theme tokens and the rendered app (token audit + Playwright screenshots).
---

# Mockup → shadcn : maquettes, thème et pixel perfect

Skill générique (tous projets shadcn/ui). Adapter les chemins au projet :
Laravel/Inertia → `resources/css/app.css` + pages dans `resources/js/Pages`,
Vite pur → `src/index.css`, Next.js → `app/globals.css`.

## Phase 0 — Brief Stitch (si le design n'existe pas encore)

1. Copier le template `design.md` de ce skill dans le projet (racine ou
   `docs/design/`), remplacer les valeurs entre ⟨ ⟩ avec l'utilisateur.
2. L'utilisateur colle ce design.md au début de sa session Stitch et itère
   **lui-même** avec Stitch (l'agent ne pilote pas Stitch).
3. Quand l'utilisateur revient avec des maquettes validées → Phase 1.

## Phase 1 — Import des maquettes

1. Réclamer les fichiers (dark ET light par écran) si l'utilisateur ne les a
   pas fournis.
2. Les ranger : `docs/design/mockups/<ecran>-<dark|light>.png` (1440x900).
3. Lister les écrans reçus, signaler les manquants avant de continuer.

## Phase 2 — Extraction des tokens

1. Lire chaque maquette (read_file sur l'image).
2. Créer `docs/design/tokens.md` : notes lisibles + **bloc machine-readable** :

    ```tokens
    {
      "root": { "primary": "oklch(0.205 0 0)", "radius": "0.625rem" },
      "dark": { "primary": "oklch(0.922 0 0)" }
    }
    ```

3. Mapping à respecter (variables shadcn) :

| Décision maquette | Variable |
|---|---|
| Accent / boutons | `--primary`, `--primary-foreground` |
| Fond de page | `--background`, `--foreground` |
| Cartes | `--card`, `--card-foreground` |
| Popovers/menus | `--popover`, `--popover-foreground` |
| Surfaces secondaires | `--secondary`, `--accent` (+ foreground) |
| Texte atténué | `--muted`, `--muted-foreground` |
| Bordures / champs | `--border`, `--input` |
| Focus | `--ring` |
| Destructif | `--destructive` |
| Sidebar | `--sidebar`, `--sidebar-*` |
| Rayon global | `--radius` |
| Police | `--font-sans` |

4. Couleurs extraites en hex → converties en oklch (le script d'audit compare
   les deux formats automatiquement).

## Phase 3 — Application du thème

1. Écrire les tokens dans le CSS shadcn (blocs `:root` et `.dark`).
2. Police : `npm install @fontsource-variable/<police>` + import CSS +
   `--font-sans`.
3. Ajustements de composants éventuels **uniquement** dans le dossier des
   composants shadcn (`components/ui/`), jamais de style ad hoc dans les pages.
4. Rebuild du front selon le projet (`npm run build`).

## Phase 4 — Contrôle pixel (boucler jusqu'au vert)

### a) Audit des tokens (fidélité maquette → code)

```bash
node <repertoire-de-ce-skill>/token-audit.mjs <css> <tokens.md> [--threshold=0.02]
```

- couleurs : distance OKLab < threshold (0.02 en échelle CSS ≈ ΔE 2)
- radius / police : égalité exacte
- corriger et relancer jusqu'à zéro échec.

### b) Non-régression visuelle (code → code)

Si Playwright n'est pas installé :

```bash
npm install -D @playwright/test && npx playwright install chromium
```

`playwright.config.mjs` :

```js
import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/visual",
  use: { baseURL: process.env.BASE_URL ?? "http://localhost:8000" },
  snapshotDir: "./tests/visual/baselines",
});
```

`tests/visual/screens.spec.mjs` (adapter les routes et le login au projet) :

```js
import { test, expect } from "@playwright/test";

const SCREENS = [
  { name: "welcome", path: "/", auth: false },
  { name: "login", path: "/login", auth: false },
  { name: "dashboard", path: "/dashboard", auth: true },
];

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
});

for (const s of SCREENS) {
  test(`${s.name}`, async ({ page }) => {
    if (s.auth) {
      await page.goto("/login");
      await page.getByLabel("Email").fill(process.env.TEST_EMAIL ?? "test@example.com");
      await page.getByLabel("Password").fill(process.env.TEST_PASSWORD ?? "password");
      await page.getByRole("button", { name: /log in/i }).click();
      await page.waitForURL("**/dashboard");
    }
    await page.goto(s.path);
    await page.waitForLoadState("networkidle");
    await expect(page).toHaveScreenshot(`${s.name}.png`, {
      maxDiffPixelRatio: 0.01,
    });
  });
}
```

- Premier passage : `npx playwright test --update-snapshots` (crée les
  baselines), committer les baselines.
- Ensuite : `npx playwright test` doit passer. Sinon : soit bug visuel (corriger),
  soit changement voulu (corriger, régénérer la baseline, committer le diff).

## Definition of done

- [ ] audit tokens : 0 échec
- [ ] Playwright : tous les screenshots sous le seuil
- [ ] tests et build du projet verts
- [ ] baselines régénérées si le changement visuel est voulu
- [ ] rapatriement commité (thème + tokens.md + mockups + baselines)

## Règles

- Le pixel perfect s'entend sur les **tokens** (mesurés) et la
  **non-régression** (screenshots) — pas sur l'identité de DOM avec la maquette.
- Ne jamais inventer une valeur non présente dans la maquette : si un token
  n'est pas identifiable, le demander à l'utilisateur.
- Ne jamais modifier les pages pour "ressembler davantage" : uniquement tokens
  et composants.
