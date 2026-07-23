# PM 2.0 Design System

Brand + slide-deck design system for **ProcessMiner**, extracted from the July 2026 Houston customer-event deck (`PM Houston Deck.dc.html` in this project). It is a deliberate evolution of the original ProcessMiner brand system — same product/voice, refreshed visual language: a cooler near-black dark surface, a signature two-tone teal/blue glow background, a wider brighter green ramp, and Saira used condensed (not Michroma) for all display type.

**Source:** `PM Houston Deck.dc.html` (22-slide customer event deck, this project). No Figma or codebase was attached for this refresh — all tokens and components are reverse-engineered from that deck's inline styles. If a Figma file or the underlying brand-guideline PDF is available, attach it to refine further.

## Who ProcessMiner is
AI manufacturing-optimization platform for continuous/batch manufacturing (pulp & paper, chemicals, food & beverage, plastics). Predicts quality outcomes, surfaces root-cause drivers, automates closed-loop quality control. Audience: plant operators, process engineers, quality managers — technical, skeptical of fluff.

## CONTENT FUNDAMENTALS
- **Voice:** expert, factual, efficient. Confident, not hyped. Leads with the operational outcome and quantifies it ("25% less chemistry", "63% better target adherence", "$1.5M cumulative savings").
- **Person:** speaks to "you"/"your operation"/"your team"; refers to itself as "ProcessMiner" or "our platform".
- **Casing:** H1 (hero) — sentence case in this deck, e.g. "Welcome" (a change from v1's ALL CAPS H1 convention — H1/H2 here are set in condensed Saira, uppercase via `text-transform: uppercase` in the CSS, so titles read caps regardless of source casing). Eyebrows — ALL CAPS, tracked, Michroma, e.g. "REAL-TIME PREDICTION", "ON-DEMAND ANALYSIS". Body — sentence case.
- **Sentence style:** short declaratives + one concrete number per claim. Feature descriptions are one tight sentence, not a paragraph.
- **Emoji:** never. Checkmarks (✓) are used inline as a plain-text bullet glyph in feature lists — not emoji.
- **CTAs:** "Get a Demo"-style direct asks; process-slide CTAs are numbered steps ("Connect / Observe / Optimize").
- **Product names get trademark-style treatment:** PM Studio™, PM AI Agent™, Intelligent Centerlining™, TrialMiner™ — always styled as a proper noun, capitalized.

## VISUAL FOUNDATIONS
- **Two surfaces.** Dark (hero, feature, diagram slides): `var(--pm2-grad-dark-hero)` — two soft radial glows (teal top-right, blue bottom-left) over `#070B0A`. This is the single signature background of PM 2.0; use it on every dark slide, don't invent variants. Light (content/grid slides): flat `--pm2-soft` (#F5F8F6) with white cards.
- **Type:** Saira set condensed (`font-stretch: 75%`) for all display/heading type — hero (168px), title (88px), lead (42px), card headings (40px). Michroma is reserved for eyebrow/kicker labels only (24px, tracked .12em, uppercase) — this is a deliberate departure from v1, which used Michroma for H1. Inter for all body copy (30px slide body, 26px card body, 15px footer).
- **Color:** green ramp does the work — `--pm2-green` (#00B74F) primary/light-surface accents, `--pm2-green-bright` (#16D26A) for headlines/dots on dark, `--pm2-green-ink` (#00863A) for eyebrows/links on light, `--pm2-mint` (#7DF0AD) for eyebrows/links on dark. Teal/blue are function-mapped icon colors (data infra / controls), never decorative fills. Red (#E5484D) is functional-only — drift/out-of-range, never decorative.
- **Spacing:** slide frame is 1920×1080 with 120px side padding, 92px top / 88px bottom. Card padding 40×36px. Row/section gaps 24–56px.
- **Corner radii:** 16px on every card/panel/image frame. Chips and icon badges are always pill/circle — never square.
- **Cards:** light card = white, 1px `--pm2-border` hairline, 16px radius, soft double shadow (`0 1px 2px rgba(11,21,18,.06), 0 1px 3px rgba(11,21,18,.05)`). Dark card = 4% white fill, 10% white hairline, no shadow (glow does the elevation instead, via icon badges).
- **Chips:** pill, 6% white fill, 16% white hairline border, bright-green dot + bold white label. Dark-surface only.
- **Icon badges:** circle-in-circle, near-black fill, 1.5–2.5px colored border matched to function (green = AI/monitoring, teal = data infrastructure, blue = controls/data management), soft outer glow + inset glow in the same hue. Used in diagrams and technology-stack slides.
- **Shadows/glow:** soft on light (card shadow only); on dark, elevation comes from colored glows (`box-shadow: 0 0 22px rgba(color,.22)`) around icon badges and accent rings, not drop shadows.
- **Animation:** none observed in the source deck beyond a couple of looping GIFs (with a static `<img>` fallback for print via `.pm-gif-still`/`.pm-gif-live` classes) — treat the deck as static; don't invent transitions.
- **Imagery:** full-bleed photography or product-screenshot crops inside a 16px-radius frame, right-aligned against copy on dark feature slides. No stock-photo warmth — cool, industrial, data-on-screen imagery only (see brand guide's imagery-tone rule, inherited unchanged from v1).
- **Iconography:** Lucide (CDN), outlined/line-art, ~1.8px stroke, single function-mapped color per icon (never mixed). No icon font, no emoji. Unicode `→` used as a plain arrow connector in process-flow diagrams (not a decorative icon).
- **Layout rule:** logo top-right (~56px height) on interior slides, top-left on title/closing. Every content slide carries the same footer chrome: site URL bottom-left, page counter bottom-right, both 15px Michroma tracked.

## ICONOGRAPHY
Lucide icons only (`<script src="https://unpkg.com/lucide@latest">`, then `lucide.createIcons()`), rendered inside circular badges (see `IconBadge` component / `guidelines/icon-badges.html`). No bundled icon font, no PNG icon set, no emoji. The one non-Lucide glyph in the source deck is the plain Unicode `→` arrow used in process-flow connectors and checkmark ✓ bullets in feature lists.

## Fonts
The PM 2.0 type system is Michroma, Saira, and Inter — full stop, not stand-ins for anything else. All three are shipped as real TTFs (self-hosted, copied from the org's existing ProcessMiner design system bundle). Saira is used exclusively **condensed** here (`font-stretch: 75%`) — don't render it at normal width.

## Index
- `styles.css` — root import list (link this one file).
- `tokens/colors.css`, `tokens/typography.css` (+ `@font-face`), `tokens/spacing.css` — token source of truth.
- `fonts/` — Michroma, Saira (variable), Inter (variable) TTFs.
- `assets/` — ProcessMiner logo lockups (white, light-bg SVG, dark-bg SVG, secondary/vertical white, logomark white). No other logo variants or team photography were available in this project to copy in.
- `guidelines/` — 14 foundation specimen cards (Colors, Type, Spacing, Components, Brand groups) shown in the Design System tab.
- `components/core/` — 7 reusable primitives: `EyebrowLabel`, `Chip`, `IconBadge`, `FeatureCard`, `StatBlock`, `SlideFooter`, `Logo`. Each has a sibling `.d.ts` and `.prompt.md`; `index.card.html` demos all seven together.
- `slides/` — 6 full slide-layout templates recreating the deck's layout families: `title-slide`, `section-grid-slide`, `dark-feature-slide`, `stat-highlight-slide`, `process-flow-slide`, `closing-slide`. Each is a real 1920×1080 slide, tagged for the Design System tab.
- `SKILL.md` — Claude Code / Agent Skill entry point.

## Intentional additions
No component library or Figma file defines a fixed inventory here — the source is a single deck. The seven `components/core/` primitives were chosen because each repeats 3+ times across the deck's 22 slides (chips, icon badges, feature cards, stat blocks, the footer, the eyebrow, the logo lockup). No components beyond that were invented.

## Caveats
- No Figma/codebase source — everything above is reverse-engineered from one deck's inline CSS, not a documented spec. Colors/type read consistently across all 22 slides, so confidence is high, but there's no separate style guide to cross-check against.
- The deck's "Agnostic Platform" and "Technology Stack" slides contain a lot of one-off, hand-placed diagram SVG/positioning that doesn't generalize into a reusable component — it isn't represented here beyond the icon-badge primitive it's built from.
