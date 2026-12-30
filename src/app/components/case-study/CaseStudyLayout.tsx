import type { ReactNode } from 'react';
import Link from 'next/link';

interface Section {
  id: string;
  title: string;
  content: ReactNode;
}

interface CaseStudyLayoutProps {
  title: string;
  summary: string;
  facts: { label: string; value: string }[];
  /** Also builds the contents list, so the two can't drift apart. */
  sections: Section[];
}

/** Shared page layout for case studies: heading, key facts, contents list and sections. */
export function CaseStudyLayout({ title, summary, facts, sections }: CaseStudyLayoutProps) {
  return (
    <article className="page-width py-12 sm:py-16">
      <header>
        <Link href="/projects" className="text-link text-base">
          All projects
        </Link>
        <h1 className="mt-6 max-w-4xl text-title">{title}</h1>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed">{summary}</p>
        <dl className="mt-10 grid gap-x-8 gap-y-5 border-y border-rule py-6 text-base sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-muted">{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="mt-12 lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-28 space-y-3 text-base">
            {sections.map(({ id, title: sectionTitle }) => (
              <li key={id}>
                <a href={`#${id}`} className="text-muted transition-colors hover:text-primary-600">
                  {sectionTitle}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="max-w-3xl space-y-14">
          {sections.map(({ id, title: sectionTitle, content }) => (
            <section key={id} aria-labelledby={id}>
              <h2 id={id} className="text-heading">
                {sectionTitle}
              </h2>
              <div className="mt-5 space-y-5 leading-relaxed">{content}</div>
            </section>
          ))}
          <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-rule pt-8">
            <Link href="/contact" className="text-link">
              Ask me about this project
            </Link>
            <Link href="/projects" className="text-link">
              See all projects
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
