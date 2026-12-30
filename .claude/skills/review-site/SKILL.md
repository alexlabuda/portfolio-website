---
name: review-site
description: Audit the portfolio site's design, accessibility, performance and content, and report ranked findings without changing anything. Use when asked to review, critique or audit the site or a page, check accessibility or UX, or find what to improve next.
argument-hint: "[page or file, such as /about]"
---

# Review the site

Report only. Don't edit files unless Alex asks for fixes.

Review what was named: $ARGUMENTS
If nothing was named, review the homepage, `/projects/` and one case study, and say so.

## Steps

1. **Build and capture.** Follow the `verify` skill, using `--pages` for the pages in scope.
2. **Look first.** Open the desktop and phone screenshots before the code. Note what a
   first-time visitor sees in five seconds, and whether it makes Alex look credible.
3. **Check the code** for those pages and their components against
   [references/web-interface-guidelines.md](references/web-interface-guidelines.md). Ignore
   its output format and use the one below.
4. **Check the design** against the `portfolio-design` skill and its style reference.
5. **Check the content.** Look for out-of-date roles or dates, claims without support,
   projected results that read as achieved, details that differ between pages or from the
   resume, and typos.
6. **Confirm each finding** in the code or a screenshot. Drop anything you can't point to.

## Where this site differs from the guidelines

- Use sentence case for new headings and buttons, not Title Case.
- First person is fine. This is a personal site.
- Skip rules for things the site doesn't have: dark mode, translation, long lists, drag and
  drop, and app-style state in the URL.
- Curly quotes and non-breaking spaces are polish. Group them into one low-priority line.

## Report

Start with a two-sentence verdict. Then list at most ten findings, most important first:

- **High**: hurts credibility, blocks some visitors, or is broken
- **Medium**: noticeably weakens the page
- **Low**: polish

For each, give the page, the problem in plain words, why it matters to a visitor, the fix,
its rough size (small, medium, large) and the `file:line`. Mention what already works well
so it isn't lost in a redesign. End with the one thing to do first.

## Source

The guidelines are an unmodified copy of Vercel's
[Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) at
commit `434b7f91364665f2f733b310ec54809bf8f37937` (MIT, license alongside). To update,
download `command.md` from a newer commit, read the changes, and update the commit here.
