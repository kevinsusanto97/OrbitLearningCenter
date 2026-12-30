# Orbit Learning Center

Static site for Orbit 1.0 (ASPRO): landing page, Design Guideline, Brand Guideline (draft), and Learning Center.

- No build step. Every `.html` file is served as is.
- `orbit/` holds the design system tokens and component bundle.
- `previews/` holds the live component previews embedded in `design.html`.
- `vercel.json` sets clean URLs and keeps the site out of search engines (`noindex`).

## Deploy

Imported into Vercel with framework preset **Other**, no build command, output directory `.`.
Every push to `main` redeploys production.
