# Vite + React + TypeScript (GitHub Pages)

This is a minimal Vite React TS app configured for GitHub Pages.

## JSON/JSONC → YAML Converter

Paste or upload JSON/JSONC on the left; YAML renders on the right. Comments and trailing commas are supported via `jsonc-parser`. YAML output is generated with the `yaml` library. Use the Copy or Download buttons to export the result.

If you paste invalid JSON/JSONC, an error with line/column is shown and the YAML preview is cleared.

- Vite `base` is set from the environment variable `BASE_PATH`.
- Postbuild copies `dist/index.html` to `dist/404.html` and creates `.nojekyll` for SPA-friendly routing on Pages.
- GitHub Actions builds and deploys via official Pages actions.

## Local Development

```pwsh
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```

## Deploy to GitHub Pages

1. Push this repo to GitHub.
2. In GitHub → Settings → Pages, set Source to “GitHub Actions”.
3. On push to `main`, the workflow `.github/workflows/deploy.yml` will build and deploy.

- Project sites use `/${repo-name}/` as base; user/org sites (`<user>.github.io`) use `/`.
- The workflow computes `BASE_PATH` automatically.

## Notes

- For client-side routing with React Router, prefer `HashRouter` on Pages. If you use `BrowserRouter`, the included 404.html fallback supports deep links.
- `.nojekyll` prevents Jekyll from processing the output; safe for most Vite apps.