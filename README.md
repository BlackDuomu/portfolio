# Hanyao Zhang’s portfolio

A static Astro and TypeScript site for projects, experience, education, skills, awards, a printable résumé, and contact information.

## Develop and verify

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run verify
npm run verify -- --external
npm run preview
```

The dev server prints its local URL. The preview serves the production build from `dist/`. The verifier checks generated pages, internal URLs and fragments, local assets, and common patterns for private data. Pass `--external` to check the public project URLs from the build.

## Maintain content

- Add a Markdown file under `src/content/projects/` for a new project. The filename becomes its URL. Use the frontmatter in an existing case study and check it against `src/content.config.ts`.
- Set `order` for browse order and `featured: true` for homepage selection. Put the project summary, technologies, verified metrics, and media captions in frontmatter. Put project context and individual contributions in the Markdown body.
- Edit `src/data/profile.ts` to update the About and Résumé pages. The résumé page includes a print layout and a browser PDF export button.
- Put approved, metadata-stripped WebP assets in `public/media/` and record their dimensions and descriptive alt text. Add published links directly to the matching project entry.
- Update design tokens and responsive rules in `src/styles/site.css`. Fonts are self-hosted through Fontsource.
- Keep the local evidence index, raw references, approval notes, and screenshots in ignored review folders.

## Deploy to GitHub Pages

The portfolio uses GitHub Pages and the repository’s free `github.io` address. Choose **GitHub Actions** as the Pages source, set repository variable `PORTFOLIO_PAGES_ENABLED` to `true`, and run **Deploy to GitHub Pages** manually from the default branch. The workflow uses the Pages origin and base path for the build. [Astro deployment guide for GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)

To reproduce a project-repository layout locally in PowerShell:

```powershell
$env:PORTFOLIO_SITE = 'https://blackduomu.github.io'
$env:PORTFOLIO_BASE = '/portfolio'
npm run build
npm run verify
npm run preview
```

Open the preview URL at `/portfolio/`. Clear both variables and rebuild for root-path review.

## Publication review

Review each new case study for attribution and permission to publish team visuals or results. Keep original research and personal materials in the local evidence folder. To regenerate reciprocal links, run `node scripts/render-github-readmes.mjs <live-url>` next to the local draft set. Include the repository subpath for this Pages site. The script checks the local build for the expected links and generates a new set of README files. The [plan](PLAN.md) and [progress log](PROGRESS.md) record status.
