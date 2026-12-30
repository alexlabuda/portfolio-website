---
name: case-study
description: Write, add or update a project case study on the portfolio site, including its page, project card and links. Use when adding a new project, rewriting or expanding an existing one, or turning notes, a deck or a resume bullet into a project page.
---

# Project case studies

A good case study shows how Alex thinks, not just which tools were used. A few strong ones
beat many thin ones.

## 1. Get the facts first

Read whatever Alex provides, then ask only for what's missing, in one go:

- **Problem:** who had it, and what did it cost them?
- **Role:** what did Alex do personally, and what did others do?
- **Decisions:** which options were rejected, and why?
- **Result:** what changed, how was it measured, and over what period?
- **Honest limits:** what didn't work, or would be done differently?
- **Permission:** what can be public? Client name, numbers, screenshots?
- **Visual:** is there a real chart, diagram or dashboard that can be shared?

Don't fill gaps with plausible details. The repo is public, so treat every commit as
published, and never commit source notes or decks.

## 2. Write it

- **Open with the result**, in one or two sentences a non-specialist understands.
- Then cover the problem, the approach, the key decisions and trade-offs, the result, and
  what was learned. Drop any section with nothing specific to say.
- Give each number a baseline, period or comparison. "44% more leads year over year in
  markets that adopted the plan, while others were flat or down" beats "44% growth".
- Don't claim the work caused a result if it was only associated with it.
- Say "projected" or "targeted" for anything not measured.
- Use "I" for Alex's work and "we" for the team's.
- Explain a method in a sentence before naming its library.
- Aim for a five-minute read. Don't repeat the overview in the conclusion.

## 3. Build it

Start from `src/app/projects/media-mix-modeling-home-services/page.tsx` and use the
`portfolio-design` skill for layout.

- [ ] Page at `src/app/projects/<short-descriptive-name>/page.tsx`
- [ ] `metadata` with its own title and description, and `openGraph: shareCaseStudy(...)` from
      `src/app/utils/share.ts`
- [ ] Share card, the image apps show with a link: add it to `scripts/share-cards.mjs` in this
      skill, then build, run the script and build again. Do this too when a page's title,
      results or steps change. Look at the image before calling it done
- [ ] Built with `CaseStudyLayout`, with sections in this order: Result, Problem, Approach,
      Key decisions
- [ ] One main figure, passed as `lead`, readable on a phone, with a title that states the
      finding and a text equivalent. Published results or a real image are best. If neither can
      be shared, draw a made-up example and caption it "simulated" or "invented", "not client
      data". Images use `getAssetPath` and stay under about 300 KB
- [ ] Entry in `src/app/utils/projects.ts`, which feeds `/projects`, the homepage and the link
      to the next project. The homepage features the first entry separately and lists the rest
- [ ] A drawing for that entry in `src/app/components/ProjectSketch.tsx`
- [ ] Matching name, numbers and dates everywhere the project appears, including `/about`

Renaming a published page's folder breaks existing links, and a static site can't redirect.
Ask first.

## 4. Check it

Run the `verify` skill. Then give Alex a list of every factual claim and number on the page
to confirm before it is published.
