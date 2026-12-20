#!/usr/bin/env node
/**
 * token-audit.mjs — contrôle de fidélité des tokens du thème shadcn.
 *
 * Usage :
 *   node token-audit.mjs <css> <tokens.md> [--threshold=0.02]
 *
 * <tokens.md> doit contenir un bloc machine-readable :
 *
 * ```tokens
 * {
 *   "root": { "primary": "oklch(0.205 0 0)", "radius": "0.625rem" },
 *   "dark": { "primary": "oklch(0.922 0 0)" }
 * }
 * ```
 *
 * Couleurs (oklch ou #hex) : distance OKLab euclidienne < threshold
 * (échelle CSS, L dans [0,1] ; 0.02 ≈ ΔE 2 sur échelle 0-100).
 * Autres tokens : égalité de chaîne après trim.
 * Code de sortie non nul si au moins un échec.
 */
import { readFileSync } from "node:fs";

const args = process.argv.slice(2);
const thresholdArg = args.find((a) => a.startsWith("--threshold="));
const threshold = thresholdArg
    ? Number(thresholdArg.split("=")[1])
    : 0.02;
const paths = args.filter((a) => !a.startsWith("--"));

if (paths.length < 2) {
    console.error("Usage: node token-audit.mjs <css> <tokens.md> [--threshold=0.02]");
    process.exit(2);
}

// --- tokens attendus (bloc ```tokens du markdown)
const md = readFileSync(paths[1], "utf8");
const block = md.match(/```tokens\s*\n([\s\S]*?)```/);
if (!block) {
    console.error("Aucun bloc ```tokens trouvé dans tokens.md");
    process.exit(2);
}
const expected = JSON.parse(block[1]);

// --- variables réelles (blocs :root et .dark du CSS)
const css = readFileSync(paths[0], "utf8");
function extractBlock(selector) {
    const re = new RegExp(
        selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*\\{",
    );
    const match = re.exec(css);
    if (!match) return {};
    const open = match.index + match[0].length - 1;
    let depth = 1;
    let i = open + 1;
    while (depth > 0 && i < css.length) {
        if (css[i] === "{") depth++;
        if (css[i] === "}") depth--;
        i++;
    }
    const body = css.slice(open + 1, i - 1);
    const vars = {};
    for (const m of body.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) {
        vars[m[1]] = m[2].trim();
    }
    return vars;
}
const actual = { root: extractBlock(":root"), dark: extractBlock(".dark") };

// --- conversions couleurs vers OKLab [L, a, b]
function srgbToLinear(c) {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
function hexToOklab(hex) {
    const h = hex.replace("#", "");
    const full =
        h.length === 3
            ? h
                  .split("")
                  .map((c) => c + c)
                  .join("")
            : h;
    const r = srgbToLinear(parseInt(full.slice(0, 2), 16));
    const g = srgbToLinear(parseInt(full.slice(2, 4), 16));
    const b = srgbToLinear(parseInt(full.slice(4, 6), 16));
    const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
    const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
    const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
    const l_ = Math.cbrt(l);
    const m_ = Math.cbrt(m);
    const s_ = Math.cbrt(s);
    return [
        0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
        1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
        0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_,
    ];
}
function parseColor(str) {
    const s = str.trim().toLowerCase();
    const oklch = s.match(
        /^oklch\(\s*([\d.]+)(%?)\s+([-\d.]+)\s+([-\d.]+)(?:\s*\/\s*[\d.]+%?)?\s*\)$/,
    );
    if (oklch) {
        const L = parseFloat(oklch[1]) / (oklch[2] === "%" ? 100 : 1);
        const C = parseFloat(oklch[3]);
        const H = (parseFloat(oklch[4]) * Math.PI) / 180;
        return [L, C * Math.cos(H), C * Math.sin(H)];
    }
    const hex = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
    if (hex) return hexToOklab(hex[1]);
    return null;
}
function distance(lab1, lab2) {
    let sum = 0;
    for (let i = 0; i < 3; i++) {
        sum += (lab1[i] - lab2[i]) ** 2;
    }
    return Math.sqrt(sum);
}

// --- comparaison
let failures = 0;
let checks = 0;
for (const scope of ["root", "dark"]) {
    const expectedScope = expected[scope] ?? {};
    const actualScope = actual[scope] ?? {};
    for (const [token, wanted] of Object.entries(expectedScope)) {
        checks++;
        const got = actualScope[token];
        const label = `[${scope}] --${token}`;
        if (got === undefined) {
            console.log(`FAIL ${label} : absent du CSS`);
            failures++;
            continue;
        }
        const wantedLab = parseColor(wanted);
        const gotLab = parseColor(got);
        if (wantedLab && gotLab) {
            const d = distance(wantedLab, gotLab);
            const ok = d < threshold;
            if (!ok) failures++;
            console.log(
                `${ok ? "OK  " : "FAIL"} ${label} : attendu ${wanted}, réel ${got}, ΔE ${d.toFixed(4)} (seuil ${threshold})`,
            );
        } else {
            const ok = got.trim() === String(wanted).trim();
            if (!ok) failures++;
            console.log(
                `${ok ? "OK  " : "FAIL"} ${label} : attendu "${wanted}", réel "${got}"`,
            );
        }
    }
}

console.log(`\n${checks - failures}/${checks} tokens conformes.`);
process.exit(failures === 0 ? 0 : 1);
