# Portfolio site for Alex Labuda

A static Next.js site at www.alex-labuda.com. Its job is professional credibility:
peers, employers and contacts look Alex up and should leave confident in the work.
It isn't a job-hunt page or a sales page.

## Before you change anything
- **Merging or pushing to `main` publishes the live site.** The deploy runs no tests or
  lint. Work on a branch, and push to `main` only when Alex asks.
- **This repo is public**, including this file, commit messages and anything in `public/`.

## Truthfulness and privacy
- Never invent or round up metrics, clients, employers, dates, testimonials or skills.
  If a fact is missing, ask Alex or leave it out.
- Keep projected results labeled as projected.
- Don't name or hint at clients beyond what the site already publishes.
- Don't add personal details such as a phone number or address.

## Commands
- `npm run dev`: local server on port 3000
- `node .claude/skills/verify/scripts/check-site.mjs`: installs if needed, builds, type
  checks, checks links, images, canonical URLs and sitemap, and takes screenshots
- `npm run lint`: already fails on `main`, and `npm run build` skips it. Don't add new
  errors, and don't mass-fix old ones unasked.

There is no test suite.

## Things that catch people out
- The site is a static export (`output: 'export'`). API routes, server actions,
  middleware and `next/image` optimization don't work, so resize images before adding them.
- `next-sitemap` writes `sitemap.xml` and `robots.txt` to `out/`. Don't put copies in
  `public/`; they go stale and get deployed.
- `layout.tsx` sets a relative canonical URL that resolves for each page. Don't hardcode one.
- Other page text lives directly in each `page.tsx`. There is no CMS or content folder.
- The same project is described on its own page and in `src/app/utils/projects.ts`, which
  feeds `/projects` and the homepage. Update both together. Work history is both on `/about` and in
  `public/documents/resume.pdf`.
- `.cursorrules` is generic and partly wrong for this repo (it recommends API routes and
  `getServerSideProps`). Follow this file instead.

## Working here
- Use the `portfolio-design` skill for visual changes, `case-study` for project pages,
  `review-site` for audits, and `verify` before committing site changes.
- For visual changes, look at desktop and phone screenshots before calling it done.
- Alex is a data scientist, not a web developer. Explain front-end choices in plain words.
