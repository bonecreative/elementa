# Project memory

## Product intent & audience

- Pitch deck for **Elementa Wellness & Adventure Retreat**, an integrated wellness, education, neuroscience, and outdoor-adventure destination on the Sooke waterfront, British Columbia.
- Audience: investors, stakeholders evaluating the financial opportunity.
- Slide structure includes cover, vision statement, differentiation, pricing, agenda, principles, asset tiles, comparison panels, itinerary, launch plan, and closing pillars.
- Deck contains 51 titles and headings across all slides.

## Brand personality & voice

- Professional, credible, data-driven tone suited for financial investment pitching.
- Clarity and trustworthiness emphasized over flashiness.

## Visual design & UX direction

- Decks authored via `deck.json` and `src/styles/tokens.css`; not hand-coded JSX per slide.
- Cover page title uses accent-color highlighting on key phrase ("Wellness & Adventure") — left as-is even under casing rules (brand styling).
- Layout props follow schema in `src/data/layoutProps.ts`.
- Slide structure/styling governed by `.bolt/skills/slides/SKILL.md`.
- Deck title appears in browser tab and PDF export metadata.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Preserve Vite built-in `resolve.tsconfigPaths: true`; do not add `vite-tsconfig-paths`.
- Use `@/` path alias for all project module imports instead of deep relative paths.
- Global/authoritative instructions live in `.bolt/prompt`; not duplicated here.
- Cover title set to "Elementa Wellness & Adventure Retreat"; descriptive paragraph mentions wellness, education, neuroscience, and outdoor adventure on the Sooke waterfront.
- **All 51 titles and headings use Title Case** with prepositions and small words (of, for, and, with, to, the) kept lowercase mid-title; first and last words always capitalized. Proper nouns remain capitalized: Elementa, Sooke, BrainStim, Stickleback Eatery, Rush Adventures, Adrift Floating Sauna. Cover highlighted phrase untouched.
- Previous decision was Sentence Caps; user explicitly requested Title Case with preposition exception — now applied across the entire deck.

## Open questions & assumptions

- "Cooper's Cove" still appears on vision statement, differentiation, and pricing slides; user has not yet decided whether to rebrand those to Elementa.
- Concrete brand colors and typography tokens not yet inspected from `src/styles/tokens.css`.