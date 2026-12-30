---
paths:
  - "src/app/**/*.tsx"
---

# Page and component conventions

- Every page exports `metadata` with its own `title` (`Topic | Alex Labuda`) and
  `description`. A page that sets `openGraph` needs its own `title`, `description`, `url`
  and `images`; one that doesn't inherits the homepage's.
- `'use client'` files can't export `metadata`. Put it in a sibling `layout.tsx`, as
  `src/app/contact/` does.
- Keep pages as server components. Move only the interactive part into a client component
  in `src/app/components/`.
- Use `next/image` with `getAssetPath('/images/...')` from `src/app/utils/paths.ts`, and
  either `width`/`height` or `fill` inside a sized container. Use `priority` only for
  images visible on load.
- Write alt text that says what the image shows. Decorative images get `alt=""`, and
  decorative icons get `aria-hidden="true"`.
- `ClientLayout` already renders `<main>`. Don't add another one in new pages.
- Use `primary-*` and `accent-*` Tailwind classes rather than hex values or other hues.
- Use `AnimatedButton` for main calls to action. It accepts only the props it declares and
  silently drops others, such as `aria-label`.
- List the properties being animated (`transition-colors`, `transition-transform`), not
  `transition-all`. Respect `prefers-reduced-motion` with `motion-safe:` or `motion-reduce:`.
- Pair `focus:outline-none` with a visible focus ring.
