<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project notes

Personal portfolio for Andrew Cincotta. Next.js 16.5 App Router, TypeScript, Tailwind v4 (loaded through `@tailwindcss/turbopack` in `next.config.ts`, no PostCSS config). Cache Components and Partial Prefetching are on. Check every change with `npm run lint` and `npm run build`.

- **Content** lives in `src/content/*.ts`; components never hard-code copy. Resume facts come from the owner's resume: don't invent metrics, roles or motivations. Forks describe only the owner's own commits.
- **Lens** (`src/lib/lens.ts`): `/`, `/finance` and `/engineering` are static pages that each render `<HomePage lens>`. Section order per lens is `SECTION_ORDER`; content items carry `tracks`, and `relevance()` and `sortForLens()` drive emphasis and order. `next.config.ts` redirects `/?lens=...` to the lens pages.
- **Project pages** (`src/app/projects/[slug]/page.tsx`): `generateStaticParams`, the param read inside `<Suspense>`, and `ensureStatic = "navigation"`, so the build fails if a project page stops being fully static. Links to them use `prefetch={true}`.
- **Theme**: an inline script in `layout.tsx` sets `data-theme` on `<html>` before first paint; the tokens in `globals.css` use `light-dark()`. The toggle only flips the attribute and `localStorage.theme`.
- **Cache Components rules**: no bare `new Date()` or `Math.random()` in render (the footer year uses `"use cache"` and `cacheLife("max")`); synchronous `fs` access is fine (`src/lib/resume.ts`).
- **Activity**: Next keeps recently visited routes mounted but hidden, so ids such as `#experience` can appear twice in the DOM. The visible route comes first, so anchors work, but don't build behavior on `getElementById`.
- **Deploy**: `output: "standalone"`, `Dockerfile` and `docker-compose.yml` (published on 127.0.0.1:3000 for NPMplus in host-network mode). `SITE_URL` (default `https://andrews.software`) is a build-time value; `next.config.ts` redirects its www/apex twin to it.
