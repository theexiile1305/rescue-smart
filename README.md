# Rescue Smart

Website of Rescue Smart, an authorised provider of first-aid training
(DGUV workplace first aiders, driving-licence courses, in-house training) in
Berg, Germany. Live at <https://www.rescuesmart.de>. Content is in German.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router, static rendering) and React 19
- Tailwind CSS 4
- [Resend](https://resend.com) for the contact form
- Deployed on Vercel
- pnpm, Node 24

## Getting started

```bash
corepack enable
pnpm install
echo "RESEND_API_KEY=your-key" > .env.local   # optional, see below
pnpm dev
```

Open <http://localhost:3000>.

### Environment variables

| Variable         | Purpose                                                  |
| ---------------- | -------------------------------------------------------- |
| `RESEND_API_KEY` | API key used by `app/api/contact/route.ts` to send mail. |

Without a key the app still builds and runs; sending mail fails.

## Scripts

| Command             | Description                      |
| ------------------- | -------------------------------- |
| `pnpm dev`          | Dev server (Turbopack)           |
| `pnpm build`        | Production build                 |
| `pnpm start`        | Serve the production build       |
| `pnpm lint`         | ESLint                           |
| `pnpm format:check` | Prettier check (`format` writes) |

## Project structure

```
app/            Routes (pages, sitemap, robots, OG image, contact API)
  leistungen/[slug]/  Service pages, generated from lib/services.ts
components/     Shared UI (Navbar, Footer, FaqSection, icons)
lib/services.ts Content of the service pages
lib/sources.ts  Cited sources, referenced as [[sourceId]] in service text
next.config.ts  Security headers and CSP
```

## Contributing

Work happens on feature branches and lands on `main` through pull requests.
CI (`.github/workflows/ci.yml`) runs `pnpm lint`, `pnpm format:check` and
`pnpm build`; all must pass. Commit messages follow Conventional Commits
(`feat(seo): ...`, `fix(seo): ...`).
