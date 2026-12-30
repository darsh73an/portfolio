# Darshan R · Engineering portfolio

A frontend-only portfolio built around a responsive Bento dashboard. It presents DevRank and ImpactLens through interactive engineering illustrations, measured results, repository documentation, and application screenshots.

## Stack

- Next.js App Router, React, and strict TypeScript
- Tailwind CSS and shared CSS design tokens
- Geist Sans and Geist Mono, served locally
- Motion for React, Lucide React, Simple Icons, and Radix/cmdk dialog primitives
- pnpm, ESLint, Prettier, Playwright, and axe

## Features

- Midnight Violet and Misty Violet themes with browser persistence
- Floating navigation, active sections, and a Ctrl/Cmd + K command palette
- Bengaluru map and local clock, technology marquee, and public GitHub activity
- Role-based scoring and dependency propagation illustrations
- Two case studies with architecture, engineering decisions, testing, and source-linked screenshots
- Resume preview and original PDF download, technical skills, coding statistics, education, and contact
- Metadata, social sharing image, sitemap, robots.txt, and custom error and 404 views

The dashboard draws on the asymmetric composition of the [archived Necati Koçlu portfolio](https://onepagelove.com/necati-koclu). The local map uses public-domain [Natural Earth country boundaries](https://www.naturalearthdata.com/about/terms-of-use/).

## Local setup

Use Node.js 22.12 or newer and pnpm 12. Run the following from the project root.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local site](http://localhost:3000). If the system Corepack cannot resolve the pinned package manager, use `npx --yes pnpm@12.31.0` in place of `pnpm`.

| Command               | Purpose                                                           |
| --------------------- | ----------------------------------------------------------------- |
| `pnpm dev`            | Start the development server                                      |
| `pnpm lint`           | Run ESLint                                                        |
| `pnpm format:check`   | Check formatting                                                  |
| `pnpm format`         | Apply formatting                                                  |
| `pnpm typecheck`      | Generate route types and check strict TypeScript                  |
| `pnpm build`          | Build the production site                                         |
| `pnpm start`          | Serve the production build                                        |
| `pnpm test`           | Run browser and accessibility checks against the production build |
| `pnpm github:refresh` | Refresh the official GitHub snapshot                              |

For browser tests, run `pnpm exec playwright install chromium` once, then run `pnpm build` and `pnpm test`. The test runner starts its own local production server on port 3201. Set `PORTFOLIO_CAPTURES=1` to save screenshots under `verification/`. Set `PORTFOLIO_CHROMIUM` to the executable path when using an existing Chromium installation.

## Structure and customization

| Location                   | Contents                                                                                     |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| `app/`                     | Dashboard, case-study routes, global design tokens, metadata, and fallback pages             |
| `components/`              | Bento cards, navigation, diagrams, and client interactions                                   |
| `lib/portfolio.ts`         | Contact details, links, skills, education, coding statistics, and other personal content     |
| `lib/projects.ts`          | Project descriptions, score weights, case studies, benchmarks, and sources                   |
| `lib/github-snapshot.json` | Dated contribution data from GitHub’s public calendar and repository count from the REST API |
| `public/`                  | Served resume, social image, resume thumbnail, and optimized application screenshots         |
| `tests/`                   | Viewport, navigation, interaction, accessibility, and production smoke checks                |

The original `me.jpeg` and `Resume.pdf` remain at the project root. When the resume changes, copy it to `public/Resume.pdf` and regenerate `public/assets/resume-preview.webp` from the new first page. The preview omits the PDF contact line, while the PDF download preserves the original document and embedded links. The social image uses the same portrait. Replace it when the portrait or public-facing information changes.

GitHub activity displays the 26 calendar weeks ending on the recorded snapshot date. `pnpm github:refresh` validates the public calendar before writing and preserves the previous file if the calendar request fails. Run it before a release when a newer date is needed. LeetCode and GeeksforGeeks use the resume snapshot and link to their live profiles.

## Vercel deployment

Import the project into Vercel, choose the Next.js preset, and use Node.js 22 or newer. The default pnpm install and build commands work with the checked-in lockfile. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin if using a custom domain. Otherwise, Vercel’s production URL sets canonical, Open Graph, and sitemap origins. The site needs no API keys, database, or other service configuration.

See [PLAN.md](PLAN.md) for the roadmap and [PROGRESS.md](PROGRESS.md) for verification results.
