# ProcessMiner — Design System

> **"Manufacturing Optimization at the speed of AI."**

This is the brand + product design system for **ProcessMiner**, the AI platform built for continuous manufacturing. It contains the visual foundations (color, type, spacing), real brand assets (logos, logomark), CSS tokens, content/voice guidance, iconography rules, and high-fidelity UI kits that recreate ProcessMiner's marketing surface and analytics platform.

Use it to produce on-brand interfaces, marketing pages, decks, dashboards, and throwaway prototypes.

---

## Who ProcessMiner Is

ProcessMiner is an **AI manufacturing-optimization platform** for continuous and batch manufacturing (pulp & paper, chemicals, food & beverage, plastics). It ingests real-time sensor/process data, **predicts quality outcomes**, surfaces **root-cause drivers**, and **automates closed-loop quality control** to cut waste, lift throughput, and protect margin.

- **Audience:** plant operators, process engineers, quality managers, plant managers — technical, data-literate, skeptical of fluff.
- **Brand personality:** Reliable · Deep-expertise · Innovative · Customer-centric · Revolutionary.
- **Core platform surfaces (documented conventions):** Real-Time Prediction, Root Cause Analysis (RCA), Tag Explorer / Trend Viewer, prediction status cards.

---

## Sources

These materials informed this system. Store for reference — don't assume the reader has access.

| Source | Notes |
|--------|-------|
| `uploads/PROCESSMINER_BRAND_REFERENCE.md` | Primary written brand reference (colors, type, components, charts, voice). |
| `uploads/Brand Guideliness_PDF_final.pdf` / `processminer-design-system.pdf` | 7-page brand guidelines reference deck (color, type, buttons, status, dataviz, icons, gradients). **No live product screenshots.** |
| `uploads/processminer-design-system.html` | Prior HTML render of the guidelines — used as a styling reference. |
| Logo PNGs | Primary + secondary lockups + logomark, in light/dark/white/black/green. Copied into `assets/`. |
| Fonts | Michroma, Saira, Inter TTFs. Copied into `fonts/`. |

> ⚠️ **No live product or marketing screenshots were provided.** The UI kits recreate ProcessMiner's surfaces from the **documented** chart/dashboard conventions and brand layout system, not from pixel references. Treat them as faithful-to-spec recreations, and send real screenshots/Figma/codebase if you want pixel-exact fidelity.

---

## Typography & Fonts

| Role | Brand font | Substitute (shipped) | Usage |
|------|-----------|----------------------|-------|
| Display (H1, logotype, eyebrows) | **Manifold Extended** Heavy | **Michroma** | ALL CAPS hero headlines, +0.04em tracking |
| Headings (H2–H5, labels) | **Manifold CF** Demi Bold | **Saira** | Section titles, eyebrow labels |
| Body / UI / data | **Inter** | **Inter** (exact) | All body copy, tables, UI, data labels |

> 🔁 **Font substitution flag:** Manifold Extended and Manifold CF are commercial fonts and were **not** provided. We ship **Michroma** (display) and **Saira** (headings) as the closest free stand-ins, plus the real **Inter** for body. If you license Manifold, drop the TTFs into `fonts/` and update the `@font-face` srcs in `colors_and_type.css`. **Please send the Manifold files if you have them.**

See the full type scale in `colors_and_type.css` (`.pm-h1`…`.pm-body`, `.pm-eyebrow`).

---

## CONTENT FUNDAMENTALS

How ProcessMiner writes.

- **Voice:** Expert, factual, efficient. Confident without hype. The audience is engineers and plant managers — respect their intelligence, skip the marketing fluff. *Data-forward over emotion-forward.*
- **Person:** Speaks to the customer as **"you" / "your operation"**; refers to itself as **"ProcessMiner"** or **"our platform"** ("we" sparingly). Outcome-oriented.
- **Casing:**
  - **Headlines (H1):** ALL CAPS, short, declarative. *"MANUFACTURING OPTIMIZATION AT THE SPEED OF AI."*
  - **Subheads (H2–H4):** Sentence case. *"Monitor, predict, and automate quality control across your continuous manufacturing process."*
  - **Eyebrow labels (H5 / kicker):** ALL CAPS, wide tracking, green. *"KEY PERFORMANCE INDICATORS"*, *"REAL-TIME PREDICTION"*.
- **Sentence style:** Precise and concrete. Lead with the operational outcome (reduce waste, improve throughput, protect margin). Quantify when possible ("36.5 ISO", "34.0–38.0 target range"). Avoid adjectives that don't carry information.
- **Emoji:** **Never.** This is an industrial B2B platform. No emoji in product or marketing.
- **Vibe:** Industrial SaaS — data-dense, precise, professional. Calm and controlled, not loud or playful. Cool color palette reinforces a measured, technical atmosphere.
- **Tagline:** *"Manufacturing Optimization at the speed of AI."*
- **Example CTAs:** "Get a Demo" (primary), "Learn More" (secondary), "View Case Study →" (tertiary, with trailing arrow).
- **Example copy:** *"ProcessMiner gives manufacturers real-time visibility into their operations, and the data intelligence to act on it."*

---

## VISUAL FOUNDATIONS

- **Color philosophy:** Green `#00B74F` is the lead — reserved for primary action, brand identity, the prediction data line, and accent words. Used **sparingly for high impact**. Blue `#005EB8` carries UI chrome, secondary data and interactive/active states. Black `#1A1A1A` grounds dark surfaces and text. Red `#E56A54` is **functional only** (warnings, out-of-range) — never decorative, **never on the logo**. Never mix warm + cool accents in one composition.
- **Surfaces:** Two worlds. **Dark** (hero/header) uses the `#1A1A1A → #005926` gradient with white text + green accent. **Light** (content) uses white / `#F2F2F2` with `#1A1A1A` text + green accent. **Dark data panels** use solid `#1A1A1A` with muted `#888780` labels.
- **Backgrounds:** Gradients are central — 7 defined gradients (dark, green, teal-dark, teal-light, blue, blue-solid, light). Hero/dark backgrounds default to the dark gradient. Plus two signature texture motifs: **random-density dot grid** overlays and the **diamond tessellation** pattern. Imagery is full-bleed or corner-overlaid with a brand-color gradient.
- **Type:** Michroma ALL-CAPS display for impact; Saira for headings/labels; Inter Light for body. The **green eyebrow label** above section headings is the system's signature device.
- **Spacing:** 4px base scale (4/8/12/16/24/32/48/64/96). Generous section padding (72px+ vertical). Data-dense UI tightens to 8–16px gaps.
- **Corner radii:** Cards `16px`. Inputs/small surfaces `8–12px`. **Buttons & chips are always full pill (`999px`)** — never square corners on buttons.
- **Cards:** Light card = white bg, `16px` radius, soft shadow `0 2px 12px rgba(0,0,0,0.08)`, 24px padding. Dark card = `#1A1A1A` bg, same radius/padding. Gradient card uses the dark gradient. Borders are subtle hairlines (`#E4E4E2` light, `rgba(255,255,255,0.10)` dark) — shadow does most of the elevation work.
- **Shadows:** Soft and low-spread on light; deeper `0 4px 24px rgba(0,0,0,0.40)` for dark/popovers. No harsh or neon glows.
- **Animation:** Restrained and functional. Short eases (`.15–.2s`), gentle `translateY(-3px)` lifts on hover, fades. No bounces, no infinite decorative loops. Matches the calm, precise tone.
- **Hover states:** Primary button darkens green (`#009E43`). Secondary inverts (fill ↔ stroke). Cards/swatches lift `-3px` and brighten their border. Tertiary links underline.
- **Press states:** Subtle `translateY(1px)`. No dramatic scale.
- **Transparency & blur:** Used for **glassmorphism app icons** (white 65% fill, blur 20) and for hairline borders on dark (`rgba(255,255,255,…)`). Sparingly elsewhere — not a frosted-glass-everywhere aesthetic.
- **Imagery tone:** Cold, calm atmosphere. People + industrial machines, back-office data work, software on machine displays. Every image must carry green/turquoise/blue (natural or corner gradient overlay). **Avoid** warm-toned, lifestyle, or generic stock photography. Focus on human expertise.
- **Layout rules:** Eyebrow → H2 title → lead paragraph is the canonical section header stack. Content max-width ~1100px. Fixed top nav on marketing; fixed sidebar on the app.

---

## ICONOGRAPHY

- **Two icon systems:**
  1. **UI icons (`<100px`, in-product):** **Outlined / line-art only** — no fill. ~1.9px stroke, rounded caps/joins, single brand color per icon matched to function (green = AI/analytics/primary; turquoise = data infrastructure/monitoring; blue = controls/data management/security; black or white = neutral utility). Colors never mixed within one icon; keep detail low.
  2. **App icons (`≥100px`, large surfaces):** **Glassmorphism** — white fill at 65% opacity, background blur (strength ~20), on a white rounded-square. One brand color only.
- **Delivery:** ProcessMiner has **no bundled icon font**. Icons are **inline SVGs** drawn to the line-art spec. For prototyping, use **[Lucide](https://lucide.dev)** via CDN — its 2px rounded-stroke outlined style is the closest match. Apply a single brand color via `stroke` and keep `fill:none`. *(Substitution flagged: Lucide stands in for ProcessMiner's bespoke line-art set.)*
- **Emoji:** **Never used.**
- **Unicode as icons:** Only the trailing arrow **→** in tertiary CTAs ("View Case Study →") and the upward arrow integrated into the logomark. The logomark's arrow must **always point upward** (growth / successful processing).
- **Logo / logomark:** Real PNG assets live in `assets/` (see Brand Assets below). The diamond = a data-processing network; the integrated upward arrow = growth & successful outcomes.

---

## Brand Assets (`assets/`)

| File | What |
|------|------|
| `logo-primary-light.png` | Horizontal lockup (green mark + **black** type) — for light backgrounds |
| `logo-primary-dark.png` / `logo-primary-white.png` | Horizontal lockup (green mark + **white** type) — for dark backgrounds |
| `logo-secondary-light/dark/white/black.png` | Vertical lockup (mark above type) — for square/constrained spaces |
| `logomark-green/white/black.png` | Diamond mark only |
| `logomark-profile.png` | Mark on dark square — avatar / app-icon use |

**Logo rules:** Primary lockup min width **260px** (below → use logomark). Logomark min **70px**. Clear space = 2× the mark-to-type gap on all sides. Mono versions allowed in green, turquoise, blue, or white — **never red**.

---

## INDEX — what's in this system

| Path | Purpose |
|------|---------|
| `README.md` | This file — brand context, voice, foundations, iconography, manifest. |
| `colors_and_type.css` | **Token source of truth** — `@font-face`, color vars, gradients, type scale, button/card/chip classes. |
| `SKILL.md` | Agent Skill entry point (Claude Code compatible). |
| `fonts/` | Michroma, Saira, Inter TTFs. |
| `assets/` | Logos + logomarks (all color variants). |
| `preview/` | Design System tab cards (color / type / spacing / component / brand specimens). |
| `ui_kits/marketing-website/` | Marketing site recreation — hero, features, nav, footer, etc. |
| `ui_kits/processminer-app/` | Analytics platform recreation — Real-Time Prediction, RCA, Tag Explorer. |

Each UI kit has its own `README.md`, an interactive `index.html`, and modular JSX components.

---

## Quick start

```html
<link rel="stylesheet" href="colors_and_type.css">
<!-- Lucide for UI icons -->
<script src="https://unpkg.com/lucide@latest"></script>

<section style="background:var(--pm-grad-dark);color:#fff;padding:96px 0;">
  <p class="pm-eyebrow">Real-Time Prediction</p>
  <h1 class="pm-h1">Manufacturing optimization<br>at the speed of AI.</h1>
  <button class="pm-btn pm-btn--primary">Get a Demo</button>
</section>
```
