import Link from 'next/link';
import type { Project } from '@/app/utils/projects';

interface ProjectListProps {
  projects: Project[];
  /** Heading level that fits the page: 2 directly under the page title, 3 inside a section. */
  headingLevel: 2 | 3;
}

/** Projects as ruled rows: title on the left, summary and link on the right. */
export function ProjectList({ projects, headingLevel }: ProjectListProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {projects.map(({ href, title, description, tools }) => (
        <li key={href} className="grid gap-3 py-8 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <Heading className="text-subheading">
            <Link
              href={href}
              className="transition-colors hover:text-primary-600 hover:underline hover:decoration-1 hover:underline-offset-4"
            >
              {title}
            </Link>
          </Heading>
          <div>
            <p className="leading-relaxed">{description}</p>
            <p className="mt-2 text-base text-muted">{tools}</p>
            <Link href={href} aria-label={`Read the case study: ${title}`} className="text-link mt-4 inline-block">
              Read the case study
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
