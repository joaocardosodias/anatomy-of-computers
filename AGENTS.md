# Anatomy of Computers

## Stack
- React 18, TypeScript (strict), Vite 6, MDX (`@mdx-js/rollup`).
- Custom CSS in `src/styles/editorial.css` (light and dark themes).
- Hash routing (`#/cap/<slug>`), deployed to GitHub Pages.

## Verification
After code or content edits, run:
- `npm run typecheck` (`tsc --noEmit`)
- `npm run build` (`vite build`)

## Directory Map
- `src/content/ch*/` — chapter MDX prose (governed by `.agents/rules/writing-rules.md` and skill `computer-science-book-writer`).
- `src/content/chapters.ts` & `src/content/registry/` — chapter metadata and lazy-loaded chapter bundles.
- `src/components/diagrams/` — SVG diagrams (`diagramTheme.tsx`, `LogicGates.tsx`, `Ch*Diagrams.tsx`).
- `src/components/interactive/` — browser interactive labs.
- `public/images/` — production `.webp` plates only (`media/plates-originals/` holds source JPEGs and must not be copied to `public/`).

## Multi-Agent (`/swarm`) Lanes
Keep edits in disjoint ownership tracks before independent verification:
- Prose track: `src/content/ch*/`
- Diagrams track: `src/components/diagrams/`
- Interactive labs track: `src/components/interactive/`
