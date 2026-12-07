# Project memory

## Product intent & audience

- AZUR: immersive, single-page typographic experience site in Spanish; letters, the color blue, and motion are the core protagonists.
- Audience: design-oriented Spanish-speaking visitors; likely a portfolio/editorial-style showcase.
- Structure: 7 sections — hero with headline "Azur habita el azul" + live clock, scrolling word marquee, manifesto with four principles, typography showcase, four experience cards, editorial quote, contact section with email subscription form.
- Subscription form is not yet persisted to a database (noted as future work).

## Brand personality & voice

- Poetic, editorial, contemplative; copy in Spanish, simple yet evocative language ("Azur habita el azul").
- Experience-first: atmosphere and typography over conventional marketing content.

## Visual design & UX direction

- Palette: monochromatic range of blues throughout the site.
- Typography: three typefaces; type itself is the main visual element (large display type, specimen showcase).
- Layout: vertical single-page scroll with distinct immersive sections.
- Interactions: magnetic cursor, scroll progress bar, scroll-triggered reveals, parallax effects, animated word marquee, live clock in hero.
- Motion is central — animations should feel smooth and intentional, not decorative noise.

## Decisions, constraints & rationale

- Vite + React; JSX, Tailwind CSS, React hooks, lucide-react icons (per global instructions in `.bolt/prompt` — not restated here).
- Avoid adding extra UI/icon/theme packages unless necessary.
- Project root now contains `AZUR-documentacion-sitio.odt` — an OpenDocument spec of the site (generated manually as zip+XML; no document tooling installed in the project).
- Documentation approach: ODF built programmatically when doc tooling is unavailable; Spanish, plain-language tone.

## Open questions & assumptions

- Is the subscription form meant to persist emails to a real backend/database? (Flagged as next step, unresolved.)
- Purpose of the ODT doc: deliverable for a client/stakeholder, or internal spec? May affect required content/fidelity.
- Whether the four "experience cards" sections will expand into deeper pages or remain teaser content.