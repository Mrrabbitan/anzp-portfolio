# anzp.dev — Personal Portfolio (Quant Decision Edition)

> Senior Product Architect · Quant Decision · LLM Agents · Factor Engineering

## Stack

- Next.js 14 (App Router) · TypeScript 5
- Tailwind CSS · shadcn-style primitives · Framer Motion
- next-intl (zh / en, /zh and /en URL prefix)
- next-themes (dark default)
- cmdk (Cmd+K command palette)
- recharts / inline SVG (sparklines, dashboards)
- react-github-calendar + GitHub GraphQL API (server route)
- next/og (Open-Graph images, edge runtime)
- Sitemap, robots, RSS

## Quick start

```bash
pnpm install        # or: npm install / yarn
cp .env.example .env.local   # add GITHUB_TOKEN
pnpm dev            # http://localhost:3000/zh
```

Replace placeholders before going live:

| Placeholder | Where | Example |
| --- | --- | --- |
| `your-domain` | `lib/data/site.ts` | `anzp.dev` |
| `your-github-username` | `lib/data/site.ts`, `lib/data/strategies.ts` | `anzp93` |
| LinkedIn / WeChat | `lib/data/site.ts` | … |

Then place `public/resume.pdf` and `public/favicon.ico`.

## Folder layout

```
app/
  [locale]/                — i18n routes
  api/github/              — GitHub GraphQL proxy
  rss.xml/                 — RSS feed
  opengraph-image.tsx      — dynamic OG image
  sitemap.ts, robots.ts
components/
  sections/                — Hero, Stack, Dashboard, Featured, Research, GitHub
  ui/                      — Button, Card, Section, Badge
  command-palette.tsx, nav.tsx, footer.tsx, providers.tsx, ...
lib/
  data/                    — site, work, strategies, research, metrics, now, uses
  utils.ts
messages/                  — i18n JSON (zh, en)
content/                   — MDX (future)
```

## Deploy

1. Push to a GitHub repo.
2. Import to Vercel.
3. Add env var `GITHUB_TOKEN` in Vercel project settings.
4. Bind your custom domain (see `docs/10-vercel-deploy-guide.md`).

## Scripts

```bash
pnpm dev          # dev server
pnpm build        # production build
pnpm start        # production server
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint
```

## Customize

- **Brand colors / fonts**: `tailwind.config.ts` (theme.extend.colors and fontFamily)
- **Hero phrases**: `components/sections/hero.tsx` `phrasesByLocale`
- **Performance Dashboard data**: `lib/data/metrics.ts`
- **Work timeline**: `lib/data/work.ts`
- **Strategies**: `lib/data/strategies.ts`
- **Research**: `lib/data/research.ts` and `app/[locale]/research/[slug]/page.tsx` BODY map
