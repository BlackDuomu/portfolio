# Hanyao Zhang’s portfolio

A static Astro and TypeScript site for projects, experience, education, skills, awards, a printable résumé, and contact information.

[Visit the portfolio](https://blackduomu.com/)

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

The portfolio uses `blackduomu.com` and is hosted on GitHub Pages. The `main` branch holds the source. The Pages publishing source is the root of the `gh-pages` branch, which holds the tested static output with `CNAME` and `.nojekyll`. The `portfolio/` directory keeps previously shared paths accessible. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

Build and validate the production paths in PowerShell from the source checkout:

```powershell
$env:PORTFOLIO_SITE = 'https://blackduomu.com'
$env:PORTFOLIO_BASE = '/'
npm run build
npm run verify
npm run preview
```

Open the preview URL at `/`.

To publish the verified build, use a fresh temporary checkout from the source directory:

```powershell
$stage = 'output/gh-pages-update'
if (Test-Path -LiteralPath $stage) { throw 'Use a fresh temporary checkout.' }
git clone --single-branch --branch gh-pages https://github.com/BlackDuomu/portfolio.git $stage
if ($LASTEXITCODE -ne 0) { throw 'Could not clone the publishing branch.' }
git -C $stage rm -r -- . ':(exclude)CNAME' ':(exclude)portfolio'
if ($LASTEXITCODE -ne 0) { throw 'Could not clear the previously generated files.' }
Get-ChildItem -LiteralPath dist -Force | ForEach-Object {
  Copy-Item -LiteralPath $_.FullName -Destination $stage -Recurse -ErrorAction Stop
}
New-Item -ItemType File -Path (Join-Path $stage '.nojekyll') -Force
git -C $stage add --all
git -C $stage diff --cached --stat
git -C $stage commit -m 'Publish updated portfolio'
git -C $stage push origin gh-pages
```

Verify the Pages deployment result and open the live homepage, a project detail page, and the résumé after each update.

## Publication review

Review each new case study for attribution and permission to publish team visuals or results. Keep original research and personal materials in the local evidence folder. To regenerate reciprocal links, run `node scripts/render-github-readmes.mjs <live-url>` next to the local draft set. Use the live custom-domain URL with the root path. The script checks the local build for the expected links and generates a new set of README files. The [plan](PLAN.md) and [progress log](PROGRESS.md) record status.
