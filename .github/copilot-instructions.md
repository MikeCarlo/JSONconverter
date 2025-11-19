# Copilot Instructions for This Project

These instructions guide changes in this repo using GitHub Copilot.

## Project Overview
- Stack: Vite 5 + React 18 + TypeScript (strict) for static hosting (GitHub Pages).
- Build: `vite build` outputs to `dist/`. `postbuild` copies `index.html` to `404.html` and creates `.nojekyll` for SPA fallback.
- Base path: `vite.config.ts` sets `base` from `process.env.BASE_PATH` (defaults to `/`).

## Prerequisites
- Node.js 18+ (required by Vite 5).
- Package manager: npm (current scripts assume npm).

## Common Commands (PowerShell)
```pwsh
npm install
npm run dev
npm run build
npm run preview
```

## Code Conventions
- TypeScript: `strict: true`. Prefer explicit types; avoid `any`.
- React: Function components + hooks; colocate component, styles, and types in `src/`.
- Imports: Use ESM and relative paths within `src/`.
- Styling: Keep `index.css` small; prefer component-scoped styles or CSS modules if added later.
- File naming: PascalCase for components (`Thing.tsx`), camelCase for utilities (`doThing.ts`).
- Keep bundle lean: avoid adding dependencies unless clearly needed.

## Project Structure
- `src/main.tsx`: App bootstrap.
- `src/App.tsx`: Primary UI.
- `scripts/postbuild.mjs`: Pages SPA fallback (.nojekyll and 404.html).
- `vite.config.ts`: Uses `BASE_PATH` env var for deploy path.

## Environment & Deploy
- Local: No env files required for dev.
- Deploy: Set `BASE_PATH` appropriately for GitHub Pages project sites (e.g., `/${repo-name}/`). For user/org sites, `/` is fine.
- Do not add server-side code; this is a static SPA.

## Testing & QA
- No test framework configured. If tests are needed, prefer `vitest` + `@testing-library/react`; discuss before adding.
- After meaningful changes, run `npm run build` and `npm run preview` to sanity-check.

## Accessibility & UX
- Follow basic a11y (semantic HTML, labels, keyboard focus, color contrast).
- Keep UI simple; avoid heavy UI frameworks unless requested.

## Change Policy for Copilot
- Keep diffs minimal and focused; do not reformat unrelated files.
- Preserve public APIs and existing behavior unless the task requests changes.
- Update `README.md` if you change commands, environment, or deployment behavior.
- If adding dependencies, justify briefly in PR description and prefer lightweight options.
- Coordinate any of the following before implementing:
  - Routing changes (React Router addition or strategy).
  - Build pipeline or `vite.config.ts` alterations.
  - Introducing state managers (Redux/Zustand) or CSS frameworks.
  - Adding tests or linters to the toolchain.

## Commit & PR Guidance
- Conventional commits: `feat:`, `fix:`, `docs:`, `refactor:`, `chore:`.
- One logical change per PR; include a short rationale and screenshots/GIFs for UI changes.

## Notes for Hosting
- SPA fallback: `404.html` mirrors `index.html` for deep links on Pages.
- `.nojekyll` disables Jekyll processing.

## When Unsure
- Prefer a small note in the PR description explaining trade-offs.
- If a change could affect deploy paths or static hosting assumptions, open an issue or ask before proceeding.
