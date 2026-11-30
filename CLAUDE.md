# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (Vite HMR)
npm run build    # Production build to /dist
npm run lint     # ESLint
npm run preview  # Preview prod build
```

## Tech Stack

- React 19 + TypeScript + Vite 7
- Tailwind CSS 4 (via @tailwindcss/vite plugin)
- React Router DOM 7
- Lucide React for icons
- Path alias: `@/*` → `./src/*`

## Architecture

**Marketing site for Infinititech Partners** - light theme in brand orange and white with a navy contrast colour; restrained motion.

### Component Layers

1. **effects/** - `ScrollProgress` is the only effect mounted. ParticleField, AuroraBackground, CustomCursor and Constellation are retired and no longer rendered

2. **ui/** - Interactive primitives (SplitText, MagneticButton, TiltCard, ParallaxLayer, BlurText, Icon)
   - `Icon` component wraps Lucide icons - add new icons to `iconMap` in `Icon.tsx`
   - `SplitText` animates text character-by-character on scroll into view

3. **sections/** - Page sections (Hero, About, Services, Products, Portfolio, Process, Team, Contact)
   - Data-driven from `data/data.tsx`

4. **pages/** - Route views composing sections
   - HomePage stacks all sections sequentially
   - Other pages use `PageLayout` wrapper with hero section
   - `PageLayout` provides tag, title, titleAccent, description props

5. **common/** - Shared layout components (PageLayout, Header, Footer)

### Hooks

- `useInView` - IntersectionObserver wrapper for scroll triggers
- `useMousePosition` - Real-time mouse coords
- `useParallax` - Scroll-based offset

### Styling

- `styles/globals.css` - Tailwind + CSS variables + legacy component styles (still used by inner pages)
- `styles/theme.css` - the brand theme, imported after `globals.css`. `ip-` prefixed classes are the current design system (nav, footer, homepage sections, page header, buttons); the block at the end re-skins shared legacy classes
- Brand tokens (in `theme.css`): `--ip-orange: #fa7a28`, `--ip-orange-ink: #c4500a` (orange for text on white, the brand orange fails contrast as small text), `--ip-navy: #0b1626`, `--ip-ink: #101828`, `--ip-mist: #f5f7fa`, `--ip-line: #e3e7ee`
- Fonts: Red Hat Display (headings), Red Hat Text (body), loaded in `index.html`
- Logo: `components/brand/Logo.tsx` (inline SVG infinity mark + wordmark); favicon is `public/favicon.svg`

### Key Patterns

- New sections: `ip-section` + `ip-container`, header in `ip-section-head` (h2 `ip-h2` left, lead paragraph right). Buttons are `ip-btn ip-btn--primary|ghost|navy`, text links are `ip-link`
- Inner pages: `<div className="ip-page">` + `PageHeader` (tag, title, lead, back, meta, actions, aside) + `ip-section` blocks + `PageCta` (both in `components/common`). Shared parts (`ip-card`, `ip-ruled`, `ip-list`, `ip-stats`, `ip-split`, `ip-prose`, `ip-form`/`ip-input`, `ip-faq`, `ip-band`) are in the "Inner page kit" block of `theme.css`; page-specific styles go in `styles/pages/<page>.css`, imported by that page. Legal pages share `components/common/LegalLayout.tsx`
- `PageLayout` and the legacy classes in `globals.css` are no longer used by any routed page; do not build new pages on them
- `ParallaxLayer`, `TiltCard`, `MagneticButton` and `FloatingConstellation` are kept as static wrappers/no-ops for existing pages; do not add new motion through them
- Motion (all off under `prefers-reduced-motion`, styles in the "Motion and feedback" block of `theme.css`):
  - `effects/SmoothScroll` - Lenis wheel smoothing; scrollable overlays need `data-lenis-prevent`
  - `effects/ScrollReveal` - below-the-fold content eases in once, by selector (`TARGETS` list); add new grid/list classes there, not per-page animation code. Skipped for automated browsers so the prerendered HTML is never hidden
  - `effects/BackToTop`, the `RouteFade` wrapper in `App.tsx`, the hero loop diagram and the trust-bar count-up
  - These three effects are imported by file path in `App.tsx` (not via the `effects` barrel) because `App.test.tsx` mocks the barrel
- Data files carry per-item `gradient` strings; `theme.css` overrides those inline gradients with the brand tint, so new items do not need a meaningful gradient
- `index.html` contains a static copy of the hero (`#ssr-hero`) for first paint; keep its text in sync with `heroContent`

### Data

- All static content in `data/data.tsx` with TypeScript interfaces
- Exports: navItems, footerLinks, contactInfo, socialLinks, whyChooseUs, values, stats, services, products, projects, processSteps, team, about* exports
- No state management lib - direct imports where needed

### Newsletter / Insights posts

- Blog posts ("News Letter" in the nav → `/insights`) live in `data/insights.ts` as `Insight` objects; the list + detail pages are fully data-driven.
- **Every post MUST have a supporting image.** `Insight.image` is a required field (path under `/public`, e.g. `/insights/<slug>.svg`) — the build fails without it. Add a 1200x630 on-brand hero image per post; existing ones are themed SVGs in `public/insights/`.
- Each post auto-gets BlogPosting + BreadcrumbList schema and a contact CTA. Add new posts to `public/sitemap.xml` too.
- **For AI visibility (LLM answer engines), add 3 FAQ entries per post to `data/insight-faqs.ts`** (keyed by slug). These render a visible "Frequently asked questions" block and a `FAQPage` JSON-LD node (merged into the post's `@graph`). Questions must be phrased as real search queries; answers 2–4 sentences, grounded strictly in the article. Also list the new post in `public/llms.txt` under the right section.
