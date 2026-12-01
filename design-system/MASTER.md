# Design System Master File — CGPA Calci

> **Source of Truth:** Reconciles the generated `ui-ux-pro-max` dark productivity system (`design-system/cgpa-calci/MASTER.md`) with the Linear layout/component architecture (`DESIGN.md`), preserving CGPA Calci's emerald dark theme and Geist typography.

---

## Precedence Rules

1. **Palette & Fonts:** Emerald dark palette (`#09090B` canvas, `#34D399` single emerald accent) + `Geist` (sans) and `Geist Mono` (numbers, codes, formulas).
2. **Layout, Borders, Density & Component Anatomy:** Linear `DESIGN.md` — four-step dark surface ladder, 1px hairline borders, subtle top-edge highlight on lifted panels, zero atmospheric gradients/blobs, zero drop-shadow clutter, negative display tracking, weight ceiling `600`.
3. **Accessibility & Interaction:** `ui-ux-pro-max` + `web-design-guidelines` — `>= 4.5:1` text contrast across all surfaces, `>= 44px` mobile touch targets, `cursor: pointer`, explicit CSS transition properties (`150–200ms`), `prefers-reduced-motion` support, semantic HTML.

---

## Semantic Color Tokens (`src/app/globals.css`)

| Role | Token | Hex / Value | Contrast / Usage |
|---|---|---|---|
| Canvas (Level 0) | `--color-bg` | `#09090B` | Page background (deep near-black, never `#000000`) |
| Surface 1 (Level 1) | `--color-surface` | `#0F1012` | Cards, ledger panels, onboarding cards |
| Surface 2 (Level 2) | `--color-raised` | `#151619` | Inputs, chip wells, raised tiles, hovered rows |
| Surface 3 (Level 3) | `--color-overlay` | `#1A1B1F` | Dropdown menus, popovers, sheets, tooltips |
| Hairline Border | `--color-border` | `#23252A` | 1px card borders, table & row dividers |
| Strong Hairline | `--color-border-strong` | `#34363D` | Input borders, interactive controls, active borders |
| Primary Ink | `--color-text` | `#F7F8F8` | Headlines, primary numbers, body titles |
| Secondary Ink | `--color-text-secondary` | `#B8BEC9` | Descriptions, table headers, secondary labels |
| Tertiary Ink | `--color-text-tertiary` | `#8A8F98` | Captions, course codes, footnotes (5.4:1+ on Surface 2) |
| Primary Accent | `--color-accent` | `#34D399` | Primary CTAs, active tabs, focus rings, brand mark |
| Accent Hover | `--color-accent-hover` | `#5EEAB0` | Hovered primary CTA |
| Accent Tint | `--color-accent-tint` | `rgba(52, 211, 153, 0.12)` | Selected tabs, selected chips, positive delta pill |
| On Accent | `--color-on-accent` | `#052E1C` | Text inside solid emerald buttons (`>10:1` contrast) |
| Warning | `--color-warning` | `#F59E0B` | Provisional SGPA, unreachable target notice |
| Danger | `--color-danger` | `#F87171` | F grade (`0`), inline validation errors, reset/wipe |

---

## Typography Scale

- **UI / Display:** `Geist` (`--font-sans`), weights `400`, `500`, `600` (weight ceiling `600` — never `700+`).
- **Numbers / Codes / Formulas:** `Geist Mono` (`--font-mono`) with `font-variant-numeric: tabular-nums`.
- **Hero Display:** `clamp(2.25rem, 4.5vw, 3.25rem)`, weight `600`, line-height `1.08`, tracking `-0.035em`.
- **Section Heading:** `clamp(1.5rem, 3vw, 2.125rem)`, weight `600`, line-height `1.15`, tracking `-0.025em`.
- **Card Title:** `1.125rem`–`1.25rem`, weight `500`, line-height `1.25`, tracking `-0.015em`.
- **Body:** `1rem` (`16px`) / `0.9375rem` (`15px`), weight `400`, line-height `1.55`.
- **Small / Nav / Button:** `0.875rem` (`14px`), weight `500` (buttons/nav) or `400` (secondary text).
- **Caption / Meta:** `0.75rem` (`12px`), weight `400`.

---

## Spacing, Shape & Elevation

- **4px Rhythm:** `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`, `96px`.
- **Radius:** `4px` (`--radius-xs`) badges/keycaps · `6px` (`--radius-sm`) segmented tabs · `8px` (`--radius-md`) buttons & inputs · `12px` (`--radius-lg`) cards · `16px` (`--radius-xl`) hero product panel & mobile bottom sheets · `9999px` status pills/dots only.
- **Panel Chrome:** 1px solid hairline border + top-edge pixel highlight `inset 0 1px 0 rgba(255, 255, 255, 0.045)` on Surface 1/2 panels. No heavy drop shadows on dark; modal/menu surfaces use subtle dark scrim + border-strong.
- **Anti-Patterns:** No atmospheric gradients/blobs, no gradient text, no pill-shaped CTAs, no ALL-CAPS eyebrow shouts, no emoji icons, no layout-shifting hover transforms.
