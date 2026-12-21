# Tokens — direction "measure" (extrait de mockups/)

Source : `mockups/app.css` (maquettes HTML, valeurs exactes). Police :
Familjen Grotesk. Rayon : 10px (0.625rem). Chiffres tabulaires sur les valeurs
(`font-variant-numeric: tabular-nums`).

| Décision | Dark | Light |
|---|---|---|
| Fond page | #101114 | #f4f2ec |
| Carte / sidebar | #17181c | #ffffff |
| Surface secondaire | #1d1f24 | #eeebe1 |
| Bordure | #2a2d33 | #dcd8cb |
| Texte | #f2f1ec | #1a1914 |
| Texte atténué | #99978e | #6e6b60 |
| Accent (primary) | #e5a23c | #a06a12 |
| Texte sur accent | #17140d | #fffdf7 |
| Destructif | #e26060 | #b23c3c |

```tokens
{
  "root": {
    "background": "oklch(0.961 0.008 91.5)",
    "foreground": "oklch(0.213 0.010 97.8)",
    "card": "oklch(1.000 0.000 89.9)",
    "card-foreground": "oklch(0.213 0.010 97.8)",
    "popover": "oklch(1.000 0.000 89.9)",
    "popover-foreground": "oklch(0.213 0.010 97.8)",
    "primary": "oklch(0.568 0.116 72.3)",
    "primary-foreground": "oklch(0.994 0.008 91.5)",
    "secondary": "oklch(0.940 0.014 93.0)",
    "secondary-foreground": "oklch(0.213 0.010 97.8)",
    "muted": "oklch(0.940 0.014 93.0)",
    "muted-foreground": "oklch(0.527 0.017 94.4)",
    "accent": "oklch(0.940 0.014 93.0)",
    "accent-foreground": "oklch(0.213 0.010 97.8)",
    "destructive": "oklch(0.525 0.154 24.1)",
    "border": "oklch(0.882 0.018 92.7)",
    "input": "oklch(0.882 0.018 92.7)",
    "ring": "oklch(0.568 0.116 72.3)",
    "radius": "0.625rem",
    "sidebar": "oklch(1.000 0.000 89.9)",
    "sidebar-foreground": "oklch(0.213 0.010 97.8)",
    "sidebar-primary": "oklch(0.568 0.116 72.3)",
    "sidebar-primary-foreground": "oklch(0.994 0.008 91.5)",
    "sidebar-accent": "oklch(0.940 0.014 93.0)",
    "sidebar-accent-foreground": "oklch(0.213 0.010 97.8)",
    "sidebar-border": "oklch(0.882 0.018 92.7)",
    "sidebar-ring": "oklch(0.568 0.116 72.3)"
  },
  "dark": {
    "background": "oklch(0.178 0.006 271.0)",
    "foreground": "oklch(0.958 0.007 97.4)",
    "card": "oklch(0.210 0.008 274.5)",
    "card-foreground": "oklch(0.958 0.007 97.4)",
    "popover": "oklch(0.210 0.008 274.5)",
    "popover-foreground": "oklch(0.958 0.007 97.4)",
    "primary": "oklch(0.760 0.139 73.7)",
    "primary-foreground": "oklch(0.192 0.014 87.5)",
    "secondary": "oklch(0.239 0.010 268.3)",
    "secondary-foreground": "oklch(0.958 0.007 97.4)",
    "muted": "oklch(0.239 0.010 268.3)",
    "muted-foreground": "oklch(0.675 0.013 96.5)",
    "accent": "oklch(0.239 0.010 268.3)",
    "accent-foreground": "oklch(0.958 0.007 97.4)",
    "destructive": "oklch(0.653 0.163 22.7)",
    "border": "oklch(0.297 0.012 264.4)",
    "input": "oklch(0.297 0.012 264.4)",
    "ring": "oklch(0.760 0.139 73.7)",
    "sidebar": "oklch(0.210 0.008 274.5)",
    "sidebar-foreground": "oklch(0.958 0.007 97.4)",
    "sidebar-primary": "oklch(0.760 0.139 73.7)",
    "sidebar-primary-foreground": "oklch(0.192 0.014 87.5)",
    "sidebar-accent": "oklch(0.239 0.010 268.3)",
    "sidebar-accent-foreground": "oklch(0.958 0.007 97.4)",
    "sidebar-border": "oklch(0.297 0.012 264.4)",
    "sidebar-ring": "oklch(0.760 0.139 73.7)"
  }
}
```

Police : `--font-sans` = "Familjen Grotesk Variable" via
`@fontsource-variable/familjen-grotesk`.
