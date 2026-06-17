# AGENTS.md

## Cursor Cloud specific instructions

This repository is a single Next.js 15 (App Router) + React 19 + Tailwind CSS v4 portfolio site (mountaineer/expedition theme). There is no backend, database, or external service required to run it — content is sourced from static modules in `src/data` and `src/lib/content`.

### Running / building / testing
Standard scripts are defined in `package.json`:
- Dev server: `npm run dev` (serves on http://localhost:3000)
- Production build: `npm run build`
- Lint: `npm run lint`
- Start prod build: `npm run start`

There is no automated test suite in this repo; verification is done via lint, build, and manually loading the site.

### Non-obvious notes
- Dynamic route `/expeditions/[slug]` is statically generated from `src/data/expeditions.ts` via `generateStaticParams`; valid slugs include `ama-dablam`, `stok-kangri`, `island-peak`, etc. Loading `/` and an expedition page is the quickest end-to-end smoke check.
- `.env` is optional. The only env vars (`CLOUDINARY_CLOUD_NAME`, `CONTENT_PROVIDER`) are optional toggles — `next.config.ts` only registers the Cloudinary remote image pattern when `CLOUDINARY_CLOUD_NAME` is set. The app runs fully without any `.env` file.
- `next lint` prints a deprecation warning (Next 16) but still works; it is not an error.
