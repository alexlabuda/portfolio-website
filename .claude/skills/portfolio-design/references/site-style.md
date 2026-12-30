# The site's current style

Recorded December 2026. If the code disagrees, trust the code and update this file.

## Color
Defined as CSS variables in `src/app/globals.css` and exposed as Tailwind classes in
`tailwind.config.js`.

| Role | Class | Hex |
|---|---|---|
| Main action, links | `primary-600` | `#4e4076` |
| Hover on the above | `primary-700` | `#5840a6` |
| Bright purple, sparing | `primary-500` | `#7c5cfa` |
| Tags | `primary-100` | `#e8def8` |
| Panels | `primary-50` | `#f5f3fa` |
| Footer | `primary-800` | `#2a2634` |
| Pink panels | `accent-50` | `#fef2f5` |
| Soft pink | `accent-100` | `#ffd8e4` |
| Strong pink, sparing | `accent-500`, `accent-600` | `#ff4772`, `#e92c54` |

Text is `gray-900` for headings and `gray-600` or `gray-700` for body. The scale isn't even:
`primary-700` is brighter than `primary-600`, and `primary-800` is darker than `primary-900`.

The hero and closing section use the `bg-gradient-primary` class (pale purple to pale pink).
`ParticlesBackground` finds the hero by `.relative.bg-gradient-primary`, so renaming either
class stops the particles from drawing.

## Type
- Geist is the one typeface, loaded in `layout.tsx` and set as Tailwind's default `sans`.
  Set hierarchy with size and weight rather than adding a second face.
- Page titles are `text-3xl sm:text-4xl font-bold`; the homepage name goes up to `text-6xl`.
- Case study text uses Tailwind Typography (`prose prose-lg`).

## Layout
- Main pages: `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8`
- Case studies: `max-w-5xl`, with sections in white panels over the hexagon background

## Components to reuse (`src/app/components/`)
- `AnimatedButton`: calls to action. One `primary` (purple) per group, `variant="secondary"`
  (white with a purple outline) for the rest. Don't put white text on `accent-500` or
  `accent-600`; the contrast is too low
- `MediaMixResults`: small percent-change bar chart, used for the homepage's lead project.
  Its figures must match the media mix modeling case study
- `TableOfContents`, `ScrollToTop`, `GradientReadingProgressBar`: case study pages
- `ParticlesBackground` (home) and `HexagonParticlesBackground` (case studies)
- `MLWorkflowDiagram` and `MLPipelineFlow`, through their `...Wrapper` files: interactive
  pipeline diagrams

`BubbleParticlesBackground` and `EnhancedReadingLayout` aren't used anywhere.

Light mode only. `ThemeProvider` removes the `dark` class, so leftover `dark:` classes do
nothing. Don't add more.

## Known weak spots
Fix these when a task touches them, and mention them otherwise.

- Skill percentage bars on `/about`
- Blog page is hidden in `src/app/_blog` until there are real posts. It is all "Coming Soon"
  cards with old dates and dead page links, so rebuild it before bringing it back
- Particle backgrounds ignore `prefers-reduced-motion`
- Media mix modeling diagram is generic, and its labels are unreadable on phones
- Purple and pink alternate across card grids without meaning anything
- `TableOfContents` logs debug messages to visitors' browser consoles
- Several images are 600 KB to 2.2 MB, and a static export doesn't shrink them
