---
name: verify
description: Build the portfolio site and check it works. Runs the static export and type check, then checks canonical URLs, the sitemap, internal links, images and leftover placeholder text, and takes desktop and phone screenshots. Use before committing or opening a pull request with site changes, or when asked to verify, test or check the site.
---

# Verify the site

Skip this for changes that can't affect the built site, such as docs or `.claude/` files.

1. Run the check from the repo root:

   ```bash
   node .claude/skills/verify/scripts/check-site.mjs
   ```

   - `--pages /,/about/` limits the screenshots to the pages you changed. Every page is
     still checked.
   - `--no-build` reuses the existing `out/`. Only use it if nothing changed since the build.
   - `--no-screenshots` skips the browser, for changes with no visual effect.

2. Fix every `FAIL`, then run it again. Look into each `WARN`, and mention any you leave.

3. Open the screenshots for the pages you changed, desktop and phone, from
   `.next/check-site/`. Look for overlapping or cut-off text, unreadable labels, broken
   spacing and missing images. A passing script doesn't mean the page looks right.

4. If you edited `.tsx` files, run `npx eslint <changed files>` and compare with
   `main`. Old errors are expected; new ones aren't.

5. Report what you ran, what passed, and anything you couldn't check. If the script says
   screenshots were skipped, say the visual check wasn't done.

Don't weaken a check in the script to make it pass. If a check is wrong, say so.
