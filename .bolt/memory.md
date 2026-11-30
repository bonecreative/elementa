# Project memory

## Product intent & audience

- Pitch deck for **Elementa Wellness & Adventure Retreat**, an integrated wellness, education, neuroscience, and outdoor-adventure destination on the Sooke waterfront, British Columbia.
- Audience: investors, stakeholders evaluating the financial opportunity.
- Slide structure includes cover, vision statement, differentiation, pricing, agenda (TOC), principles, asset tiles, comparison panels, itinerary, launch plan, and closing pillars.
- Deck contains 51 titles and headings across all slides.
- Five section dividers exist for: Vision & Mission, Location & Property, Business Opportunity, Products & Services, Operating Model.

## Brand personality & voice

- Professional, credible, data-driven tone suited for financial investment pitching.
- Clarity and trustworthiness emphasized over flashiness.

## Visual design & UX direction

- Decks authored via `deck.json` and `src/styles/tokens.css`; not hand-coded JSX per slide.
- Cover page title uses accent-color highlighting on key phrase ("Wellness & Adventure") — left as-is even under casing rules (brand styling).
- Layout props follow schema in `src/data/layoutProps.ts`.
- Slide structure/styling governed by `.bolt/skills/slides/SKILL.md`.
- Deck title appears in browser tab and PDF export metadata.
- TOC/agenda rows are clickable in interactive mode: pointer cursor on hover, keyboard-accessible (Tab + Enter). In static exports (PDF), rows render as plain text without links.
- Navigation function added to deck context for programmatic slide jumping.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Preserve Vite built-in `resolve.tsconfigPaths: true`; do not add `vite-tsconfig-paths`.
- Use `@/` path alias for all project module imports instead of deep relative paths.
- Global/authoritative instructions live in `.bolt/prompt`; not duplicated here.
- Cover title: "Elementa Wellness & Adventure Retreat"; descriptive paragraph mentions wellness, education, neuroscience, and outdoor adventure on the Sooke waterfront.
- **All 51 titles and headings use Title Case** with prepositions and small words (of, for, and, with, to, the) kept lowercase mid-title; first and last words always capitalized. Proper nouns remain capitalized: Elementa, Sooke, BrainStim, Stickleback Eatery, Rush Adventures, Adrift Floating Sauna. Cover highlighted phrase untouched.
- **Deployment target: GitHub Pages** with custom domain `elementahealing.com`.
- GitHub Actions workflow (`.github/workflows/deploy.yml`) auto-builds and deploys `dist/` to Pages on every sync to `main`.
- `.nojekyll` included in build output to bypass Jekyll processing.
- CNAME file included in published folder for `elementahealing.com` custom domain.
- `dist/_redirects` is a Bolt/Netlify-hosting file intentionally absent for GitHub Pages deploys; its absence is not a build failure.
- MIME-type error root cause: GitHub Pages was serving raw source files instead of built `dist/` output; fixed by switching Pages source to "GitHub Actions".
- "Cooper's Cove" fully removed from deck; vision statement, differentiation, and pricing slides now use "Elementa Wellness Adventure Retreat" (no ampersand). Closing slide footer reads "Elementa Wellness Adventure Retreat · 5449 Sooke Road, Sooke, BC".
- TOC entries tagged with target slide IDs to enable in-deck navigation to section dividers.

## Open questions & assumptions

- User still needs to perform one-time GitHub setup: repo Settings → Pages → Source → "GitHub Actions".
- Cover title retains ampersand ("Wellness & Adventure") while other slides omit it ("Wellness Adventure") — inconsistency not flagged by user.
- Concrete brand colors and typography tokens not yet inspected from `src/styles/tokens.css`.