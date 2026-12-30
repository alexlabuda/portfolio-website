---
name: portfolio-design
description: Design direction for Alex Labuda's portfolio site. Use for any visual work here, such as building or restyling a page, section or component, choosing type, color, layout, imagery or motion, or when asked to make something look better, cleaner, more polished or less generic.
license: Apache-2.0 for the parts adapted from Anthropic's frontend-design skill. See LICENSE.txt and "Source" below.
---

# Portfolio design

Work as the design lead for one person's site, not as a template filler. Visitors are
peers, employers and contacts deciding whether Alex is good. The design should feel
precise, calm and clearly made for a data scientist.

Read [references/site-style.md](references/site-style.md) first. It lists the real colors,
fonts and components, and the known weak spots.

## Direction: a research report

Alex chose this direction in December 2026: burgundy and slate, serif headings, few boxes,
results first. Keep to it, along with the friendly portrait and the light background:

- **Typography does the heavy lifting.** Make a clear step between page title, section
  heading and body. Prefer size, weight and space over boxes and tints.
- **Evidence over decoration.** The most characteristic thing in Alex's world is data. A
  real chart, pipeline diagram or result beats an icon tile or an abstract illustration.
- **Fewer identical cards.** Use a card only when an item is separate and clickable. Try a
  list, a table, a two-column layout or plain spacing first.
- **Vary the layout by importance.** The strongest project deserves more room than the
  third. Left-align by default; center only short hero or closing text.
- **Color means something.** Burgundy is a link, the main action or the main data. Slate is
  only the second color in a chart.
- **No motion** beyond hover color changes.

A bigger change of identity (new palette, new fonts, new page structure)
needs Alex's agreement first. Offer two or three directions with a short reason for each.

## Process

1. **Plan before coding.** In a few lines, state the page's one job, what a visitor should
   notice first, and the layout. Use the site's real content, never filler.
2. **Challenge the plan.** Would the same design suit any other developer's portfolio? If
   so, change that part until it is specific to this work.
3. **Build the structure first.** Get content, order and phone layout right, then style.
4. **Question each choice.** For type, color, spacing and detail, ask what it tells the
   visitor. Remove what has no answer.
5. **Look at it.** Take desktop and phone screenshots with the `verify` skill, compare them
   with the plan, and fix what falls short. Then remove one more thing.

## Avoid

These read as generated or generic:

- Gradients, glows and gradient text. Use color flat and with restraint.
- An icon in a tinted rounded square above every heading.
- All-caps labels, numbered markers for things that aren't a sequence, or one word in a
  headline styled differently.
- Rows of near-identical rounded cards with the same soft shadow.
- Percentages or bars for skills. They measure nothing; show the work instead.
- Invented figures, stock illustrations or "coming soon" tiles.

## Words

Write for a smart visitor who is skimming. Use plain verbs, sentence case and specific
nouns, and say what happened and what it changed. Buttons name what happens next ("Read
the case study"). Cut "passionate", "cutting-edge", "leverage" and "seamless". Follow the
truthfulness rules in `CLAUDE.md`.

## Minimum quality

- Works at 390px wide with no sideways scrolling, and labels in images stay readable.
- Text contrast is at least 4.5:1, or 3:1 for large text. Check
  small text on the light panels in particular.
- Visible keyboard focus, and body lines under about 75 characters.
- Animation stops under `prefers-reduced-motion`.
- Charts use the site palette, label data directly where possible, don't rely on color
  alone, and have alt text that states the finding.

## Source

Adapted from Anthropic's
[frontend-design skill](https://github.com/anthropics/skills/tree/main/skills/frontend-design)
(Apache 2.0). Changed: rewritten and shortened for this site, with its own direction,
process, avoid list and quality minimums. Retrieved December 2026.
