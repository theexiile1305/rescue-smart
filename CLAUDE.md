# CLAUDE.md

@AGENTS.md

Marketing site for Rescue Smart (first-aid courses, Germany). See README.md for
setup. Site copy is German; code, comments and commits are English.

## Commands

- `pnpm dev` / `pnpm build`
- `pnpm lint` and `pnpm format:check` — both run in CI; run them before
  opening a PR (`pnpm format` to fix formatting).
- There is no test suite.

## Conventions

- Use pnpm only (version pinned in CI); never npm or yarn.
- Import with the `@/` alias (e.g. `@/components/Navbar`).
- Keep pages statically rendered. The CSP in `next.config.ts` deliberately
  avoids per-request nonces so pages stay CDN-cacheable; do not add
  `headers()`/`cookies()` reads to page routes or loosen the CSP further.
- Service page content lives in `lib/services.ts`. Factual claims cite sources
  with `[[sourceId]]` markers defined in `lib/sources.ts`. Add the source
  first; do not invent facts or figures. Bump `lastModified` when content
  changes meaningfully (it feeds the sitemap).
- Page-level SEO matters: keep metadata, JSON-LD (`app/layout.tsx`),
  `app/sitemap.ts` and breadcrumbs consistent when adding or renaming routes.
  The brand is written "Rescue Smart"; the canonical host is
  `https://www.rescuesmart.de`.
- `.env.local` holds `RESEND_API_KEY`; never print or commit it.

## Git

Branch off `main`, open a PR, Conventional Commit titles such as
`fix(seo): ...`. Don't push to `main` directly.
