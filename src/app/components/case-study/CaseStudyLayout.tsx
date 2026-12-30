import type { ReactNode } from 'react';
import Link from 'next/link';
import { ContentsList } from '@/app/components/case-study/ContentsList';
import { projects } from '@/app/utils/projects';

interface Section {
  id: string;
  title: string;
  content: ReactNode;
}

interface CaseStudyLayoutProps {
  /** This page's address in utils/projects.ts, used to link to the next project. */
  href: string;
  title: string;
  summary: string;
  facts: { label: string; value: string }[];
  /** The main figure, shown at full page width above the text. */
  lead: ReactNode;
  /** Also builds the contents list, so the two can't drift apart. */
  sections: Section[];
}

/** Shared page layout for case studies: heading, key facts, main figure, sections, next project. */
export function CaseStudyLayout({ href, title, summary, facts, lead, sections }: CaseStudyLayoutProps) {
  const position = projects.findIndex((project) => project.href === href);
  if (position < 0) throw new Error(`${href} is not in utils/projects.ts`);
  const next = projects[(position + 1) % projects.length];

  return (
    <article className="page-width py-12 sm:py-16">
      <header>
        <Link href="/projects" className="text-link text-base">
          All projects
        </Link>
        <h1 className="mt-6 max-w-4xl text-title">{title}</h1>
        <p className="mt-5 max-w-2xl text-xl leading-relaxed">{summary}</p>
        <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-rule pt-6 text-base sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-muted">{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="mt-12">{lead}</div>

      <div className="mt-16 lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16">
        <ContentsList sections={sections.map(({ id, title: sectionTitle }) => ({ id, title: sectionTitle }))} />

        <div className="max-w-3xl space-y-14">
          {sections.map(({ id, title: sectionTitle, content }) => (
            <section key={id} aria-labelledby={id}>
              <h2 id={id} className="text-heading">
                {sectionTitle}
              </h2>
              <div className="mt-5 space-y-5 leading-relaxed">{content}</div>
            </section>
          ))}
          <p>
            <Link href="/contact" className="text-link">
              Ask me about this project
            </Link>
          </p>
        </div>
      </div>

      <nav aria-labelledby="next-project" className="mt-16 border-t-2 border-ink pt-6 sm:mt-20">
        <p id="next-project" className="text-muted">
          Next project
        </p>
        <div className="mt-3 grid gap-x-20 gap-y-3 lg:grid-cols-2">
          <p className="font-serif text-heading">
            <Link
              href={next.href}
              className="transition-colors hover:text-primary-600 hover:underline hover:decoration-1 hover:underline-offset-4"
            >
              {next.title}
            </Link>
          </p>
          <div>
            <p className="leading-relaxed">{next.description}</p>
            <Link href="/projects" className="text-link mt-4 inline-block">
              See all projects
            </Link>
          </div>
        </div>
      </nav>
    </article>
  );
}
