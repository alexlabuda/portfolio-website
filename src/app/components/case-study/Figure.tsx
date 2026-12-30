import type { ReactNode } from 'react';

interface FigureProps {
  /** State the finding, not the topic. */
  title: string;
  caption: string;
  children: ReactNode;
}

/** A chart or diagram with the finding above it and its source or caveat below. */
export function Figure({ title, caption, children }: FigureProps) {
  return (
    <figure className="my-5 border-t-2 border-ink pt-4">
      <p className="font-serif text-subheading">{title}</p>
      <div className="mt-5">{children}</div>
      <figcaption className="mt-4 max-w-3xl text-base text-muted">{caption}</figcaption>
    </figure>
  );
}
