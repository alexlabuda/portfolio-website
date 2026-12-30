'use client';

import { useEffect, useState } from 'react';

/** Just below where a heading lands when its link is clicked (scroll-margin-top in globals.css). */
const READING_LINE = 160;

interface ContentsListProps {
  sections: { id: string; title: string }[];
}

/** Links to each section, marking the one being read. Plain links without JavaScript. */
export function ContentsList({ sections }: ContentsListProps) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const { scrollHeight } = document.documentElement;
      // The last heading can't always reach the top, so the end of the page counts as reading it.
      const atEnd = window.scrollY + window.innerHeight >= scrollHeight - 2;
      const passed = sections.filter(({ id }) => {
        const heading = document.getElementById(id);
        return heading && heading.getBoundingClientRect().top < READING_LINE;
      });
      setCurrent((atEnd ? sections : passed).at(-1)?.id ?? null);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [sections]);

  return (
    <nav aria-label="On this page" className="hidden lg:block">
      <ul className="sticky top-28 text-base">
        {sections.map(({ id, title }) => {
          const isCurrent = id === current;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isCurrent ? 'location' : undefined}
                className={`block border-l-2 py-1.5 pl-4 transition-colors hover:text-primary-600 ${
                  isCurrent ? 'border-primary-600 font-semibold text-primary-600' : 'border-rule text-muted'
                }`}
              >
                {title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
