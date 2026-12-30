# The site's current style

Recorded December 2026, after the "research report" redesign. If the code disagrees, trust
the code and update this file.

## Color
Values live in `src/app/globals.css` and are exposed as Tailwind classes in
`tailwind.config.js`.

| Role | Class | Hex |
|---|---|---|
| Text | `ink` | `#241a1d` |
| Secondary text | `muted` | `#625559` |
| Thin dividing lines | `rule` | `#dcd3d5` |
| Light background bands | `panel` | `#f5f2f2` |
| Links, main action, and results in a chart, such as leads (burgundy) | `primary-600` | `#852142` |
| Hover on the above | `primary-700`, `primary-800` | `#6b1834`, `#521228` |
| What went in, such as ad spend, in a chart (slate), nowhere else | `accent-500` | `#54718c` |

In charts, slate is always what went in and burgundy what came out. Transparency suffixes such
as `bg-muted/50` do nothing with these colors, so use `opacity-50`.

Form errors use `red-700`. Burgundy can read as "bad", so a chart must also show direction
by position and a signed number.

## Type
Both fonts are loaded in `layout.tsx`: Source Serif 4 (`font-serif`) for headings and large
figures, Source Sans 3 (`font-sans`, the default) for everything else. Don't add a third.

| Class | Use |
|---|---|
| `text-display` | Alex's name on the homepage |
| `text-title` | Page titles |
| `text-heading` | Section headings |
| `text-subheading` | Item and figure titles |
| `text-xl` | Introductory paragraph |
| `text-lg` (body default), `text-base` | Body text, small text. Nothing smaller |

`h1` to `h3` are serif automatically.

## Layout
- `page-width` sets the page container. Keep running text to `max-w-2xl` or `max-w-3xl`.
- Left-aligned. Separate things with space and `border-rule` lines, not cards or shadows.
- `text-link` is the one link style.
- No animation beyond hover color changes.

## Components to reuse (`src/app/components/`)
- `AnimatedButton`: calls to action. One `primary` per group; `variant="secondary"` or a
  `text-link` for the rest
- `ProjectList`: project rows. Titles and summaries live in `src/app/utils/projects.ts`,
  which the homepage, `/projects` and the next-project links share
- `ProjectSketch`: the small wordless drawing in each project row, based on that project's main
  figure
- `MediaMixResults`: ad spend changes, then the leads that followed. Used on the homepage and in
  the media mix modeling case study
- `case-study/CaseStudyLayout`: every case study. Shows the `lead` figure at full page width,
  builds the contents list from its sections and links to the next project
- `case-study/Figure`: any chart or diagram. The title states the finding
- `case-study/Steps`, `case-study/Rows`: pipeline steps, and term-and-explanation rows
- `case-study/ModelExplainer`, `case-study/CallExample`, `case-study/ViewingPatterns`: made-up
  examples of the work. Always caption them as simulated or invented, "not client data"

Light mode only. Don't add `dark:` classes.

## Known weak spots
- Blog page is hidden in `src/app/_blog` until there are real posts. It is all "Coming Soon"
  cards with old dates, dead page links and the old card style, so rebuild it before
  bringing it back
