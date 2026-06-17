# DESIGN.md — López Lera Abogado

## Aesthetic lane (named reference, passes the 2nd-order slop test)
**"El sumario / The case file as a designed object."** Ink-on-paper archival authority, like a beautifully typeset Spanish statute (BOE) crossed with a Klim-quality specimen — but NOT the editorial-italic-serif lane. The signature is a **physics-real balance scale** that tips and settles in response to scroll/cursor, echoing the lawyer's actual winning argument (restoring *equilibrio*/igualdad).

Explicitly rejected reflexes:
- Lawyer **navy + gold + columns + courthouse stock photo**. Banned.
- Editorial-typographic lane (display italic serif + mono kickers + ruled 3-cols). Banned as default.
- Tiny uppercase tracked eyebrow on every section. Banned. We use a single named system: a thin **balance/keyline rule** + a roman numeral or weighed-gram label *only where a sequence truly exists*.

## Color strategy: **Restrained → Committed** (ink monochrome + one oxblood accent ≤10%)
Identity preserved from the existing logo (black justice scale on #fafafa). OKLCH:

| Role | OKLCH | Hex-ish | Use |
|---|---|---|---|
| `--paper` | `oklch(0.985 0 0)` | #fafafa | body bg (matches logo) |
| `--paper-2` | `oklch(0.965 0 0)` | #f1f1f1 | alt sections, surfaces |
| `--ink` | `oklch(0.205 0 0)` | #18181a | headings, scale |
| `--ink-soft` | `oklch(0.36 0 0)` | #4a4a4d | body text (≥7:1 on paper) |
| `--ink-mute` | `oklch(0.52 0.005 30)` | #767472 | meta, captions (≥4.6:1) |
| `--oxblood` | `oklch(0.43 0.13 24)` | #8a2426 | accent: links, active beam, key CTA, seals |
| `--oxblood-deep`| `oklch(0.33 0.11 24)` | #631a1c | hover/pressed |
| `--line` | `oklch(0.205 0 0 / 0.12)` | — | hairlines, keylines |
| `--night` | `oklch(0.17 0.004 270)` | #15161a | the one dark section (the "ruling") |

Dark counter-section ("El fallo / veredicto") uses `--night` bg with `--paper` ink and oxblood accent — art direction per section, not whole-site dark.

## Typography (deliberate, off the reflex-reject list)
- **Display / headings: Spectral** (Production Type — designed for on-screen legal/government long-text). Weights 300–800 + italic. The physical object: a well-set statute.
- **Body / UI / numerals: Archivo** (Omnibus-Type grotesque, "archival headlines"). Pairs on contrast axis (serif × grotesque). Tabular figures for case numbers/stats.
- Both **self-hosted** (woff2, latin + latin-ext only) in `/assets/fonts`.
- Fluid `clamp()` scale, ratio ≥1.25. Display ceiling ≤ 6rem. Letter-spacing on display ≥ -0.03em. `text-wrap: balance` on h1–h3, `pretty` on prose. Body measure 62–72ch.

## Motion (GSAP + ScrollTrigger)
- **Signature:** interactive weighing scale (SVG), beam tilts with cursor and settles via inertia; on key sections the pans "weigh" the two sides of an argument and level out.
- One orchestrated page-load (first visit only) — the scale assembles + name sets. Then instant on subpage nav (full preload so subpages don't reload assets).
- Scroll reveals fit what they reveal (no uniform fade reflex). Stagger within lists is fine.
- Cursor-reactive parallax on hero; magnetic CTA; link underlines that draw; counters for stats; marquee of jurisdictions.
- `prefers-reduced-motion`: crossfade/instant fallbacks everywhere; scale renders static & level.

## Layout
- 12-col fluid grid, generous margins. Asymmetry for emphasis (the scale sits off-axis).
- **No orphaned grid rows** — practice areas = 4 (2×2), results = 3 or 6, etc. Counts chosen to fill rows.
- Cards used sparingly; never nested. Practice areas use a numbered *sequence* treatment (legitimate sequence), not identical icon-cards.
- `repeat(auto-fit, minmax(...))` only where symmetry holds at every breakpoint.

## Imagery
6+ verified photos per page (Unsplash, verified IDs). Search the physical object: "old Spanish law statute book spines", "courthouse Irún / Palacio de Justicia stone", "fountain pen signing document macro", "scales of justice bronze close", "highway accident dusk", "archive of legal folders". Duotone/ink treatment (grayscale + paper) so photos live in the monochrome world; oxblood reserved for UI.

## Structure
```
/ (raíz, GitHub Pages)
  index.html                → Inicio (ES)
  areas.html                → Áreas de práctica (hub)
  derecho-administrativo.html, funcion-publica.html, accidentes-trafico.html, derecho-penal.html
  sobre-mi.html             → Trayectoria
  casos.html                → Casos & resultados
  contacto.html
  aviso-legal.html · privacidad.html · cookies.html
  404.html
  /eu /en /fr               → idem traducido (fase 2, tras aprobar ES)
  assets/{css,js,fonts,img,icons}
  robots.txt · sitemap.xml · llms.txt · llms-full.txt · site.webmanifest · favicon.*
```
