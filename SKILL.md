---
name: pm-2.0-design
description: Use this skill to generate on-brand ProcessMiner slide decks and related visuals using the PM 2.0 visual language (signature dark teal/blue glow background, condensed Saira display type, bright green accent ramp). Contains tokens, logos, reusable slide components, and 6 full slide-layout templates.
user-invocable: true
---

Read readme.md within this skill, and explore the other available files.

If creating visual artifacts (slide decks, mocks, throwaway prototypes), link `styles.css`, copy `assets/` and `fonts/` alongside your new file, and build slides by adapting the layouts in `slides/` (title, section-grid, dark-feature, stat-highlight, process-flow, closing) with the primitives in `components/core/` (EyebrowLabel, Chip, IconBadge, FeatureCard, StatBlock, SlideFooter, Logo). Always use the signature `--pm2-grad-dark-hero` background for dark slides — don't invent a new one.

If working on production code, copy `assets/`/`fonts/` and read `tokens/*.css` to become an expert in designing with this system before writing new components.

If the user invokes this skill without other guidance, ask what they want to build (a deck? a one-off slide? a diagram?), then act as an expert ProcessMiner brand designer producing HTML output.
