# Kuldeep Singh, Portfolio

An interactive portfolio for local and browser AI systems work: YouxAI, WebGPU engines, GPU driver debugging, MCP tooling and the AI Receipts YouTube channel. Built with React, CSS and a Canvas 2D particle scene. No remote fonts, scripts or trackers.

## Development

```sh
npm install
npm start
```

## Production

```sh
npm run build
```

The output is in `build/`. Relative asset paths support hosting at the root or in a subdirectory.

## How it deploys

The live site at https://ar5en1c.github.io/react-portfolio/ uses GitHub Pages branch publishing from `latestVersion` at `/`. To publish, build the app, sync the contents of `build/` into the repository root (`index.html`, `asset-manifest.json`, `static/` and `resume/`, deleting stale hashed files in `static/`), then commit and push `latestVersion`. Keep the source files next to the generated output.

The older `npm run deploy` command targets `gh-pages`, and the checked-in Actions workflow targets `main` and uploads `build/`. Neither is the active Pages source.

## Editing content

- `src/data/portfolio.js`: receipts, flagship projects, MCP tooling, explainers, workbench, experience, education and contact links. Every number is copied from a public README or live page, with its limits beside it.
- `src/App.jsx`: page sections, hero copy and navigation.
- `src/index.css`: layout, design tokens, responsive rules and reduced-motion support.
- `src/components/scene/OrbitalScene.jsx`: pointer-responsive particle globe with Orbit and Neural modes and a pause control.
- `src/components/scene/ProjectVisual.jsx`: original project diagrams, not product screenshots.
- `src/assets/explainers/`: card images for the interactive explainers.
- `public/index.html`: title, description, canonical URL and structured data.

The orbital scene uses Canvas 2D, so it needs no WebGL context. It respects reduced-motion settings, skips drawing when offscreen or in a hidden tab, and cleans up its observers on unmount.

## Resume

The header Resume button opens `public/resume/Kuldeep-Singh-2026-12.pdf`, the December 2026 one-page version. A copy sits in `resume/` for the repo root. The September file, `Kuldeep-Singh-2026.pdf`, stays in both folders but is not linked from the page.
