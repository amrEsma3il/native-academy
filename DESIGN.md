# Design

"Manuscript meets IDE": warm paper and ink in light mode, navy and gold in dark mode, borrowed from lnastaqim's own palette (`lib/config/theme/app_palette.dart`), so the site feels like part of the same world. Tokens live in `src/styles/theme.css`.

## Palette and measured contrast (WCAG 2 ratios, computed 2026-11-03)

Dark (default Starlight `:root`):

| token | colour | on page `#10141f` | on surface `#161b2a` |
|---|---|---|---|
| text (`--sl-color-white`) | `#f7f8fa` | 17.31 | 16.14 |
| gray-2 | `#c7cedd` | 11.65 | 10.86 |
| gray-3 (secondary text) | `#a2adc4` | 8.15 | 7.60 |
| accent-high (links) | `#f1d58a` | 12.81 | 11.95 |
| accent | `#d4af37` | 8.75 | 8.16 |
| Flutter | `#6cb4ff` | 8.42 | 7.85 |
| Android | `#6fd08c` | 9.70 | 9.05 |
| iOS | `#b4b7ff` | 9.77 | 9.11 |
| bad | `#ff9b8f` | 9.05 | 8.44 |

Light (`[data-theme='light']`):

| token | colour | on page `#fbf7ea` | on surface `#fffdf6` |
|---|---|---|---|
| text | `#10141f` | 17.16 | 18.07 |
| gray-2 | `#333d5a` | 10.02 | 10.55 |
| gray-3 | `#4a5577` | 6.86 | 7.22 |
| accent (links) | `#82641a` | 5.17 | 5.55 on white |
| accent-high | `#5c470f` | 8.29 | 8.73 |
| Flutter | `#0458b8` | 6.33 | 6.67 |
| Android | `#17703a` | 5.74 | 6.04 |
| iOS | `#4044b8` | 7.16 | 7.54 |
| bad | `#a8231a` | 6.71 | 7.07 |
| warn | `#6f5618` | 6.49 | 6.83 |

All text colours pass AA (4.5:1) in both themes. The light accent was darkened from the planned `#94741f` (4.10:1, fails) to `#82641a` (D-020).

Platform colour code (tabs, table columns, Explorer chips): Flutter blue, Android green, iOS indigo. Every platform colour always comes with its text label, so meaning never depends on colour alone.

## Typography

- IBM Plex Sans Arabic + IBM Plex Sans for text, JetBrains Mono for code; self-hosted (D-006).
- Arabic body 1.0625rem, line-height 1.9. Latin body 1rem, line-height 1.7. Starlight's content column keeps the measure near 70ch.

## RTL

- Logical CSS only (`margin-inline`, `padding-block`, `inset-inline-start` …). The `rtl` check fails on physical left/right properties in theme.css.
- Chrome and arrows mirror in RTL; code never does.
- LTR islands: every `pre`, `code`, `kbd`, Expressive Code block, Mermaid canvas and hand-made figure has `dir="ltr"`. Numbers with Latin units and platform versions in Arabic prose are wrapped in `<bdi dir="ltr">` automatically (D-018). The `rtl` check walks the built HTML of every Arabic page and fails on any code element without an LTR ancestor; a Playwright test checks the computed direction.
- Figures draw time and stacks left to right in both languages (as code reads); only their labels are localized.

## Layout

- Mobile-first; tested at 390px and 1280px. Playwright fails on any horizontal page scroll at either width.
- Long identifiers and paths wrap (`overflow-wrap: anywhere`) instead of widening the page; wide tables and charts scroll inside their own container.
- Concept tables: three platform columns plus a full-width notes row; cards with labelled cells under 50rem (D-021).
- Reduced motion is respected by widgets and Mermaid.

## Components

Callouts (6 types), LessonHeader badges (status, appliesTo, verified_on), ConceptTable, RepoSnapshot, Task/Criteria/Hint/Solution, Quiz/Question, FeedsInto, Mermaid, figures, and four widgets on `NaElement` (D-007). Progress is stored in localStorage under `na:v1:*`; every access is guarded, and the site works without storage.
