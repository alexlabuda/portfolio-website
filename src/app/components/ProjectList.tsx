import Link from 'next/link';
import { ProjectSketch } from '@/app/components/ProjectSketch';
import type { Project } from '@/app/utils/projects';

interface ProjectListProps {
  projects: Project[];
  /** Heading level that fits the page: 2 directly under the page title, 3 inside a section. */
  headingLevel: 2 | 3;
}

/** Projects as ruled rows: a small drawing, then the title, summary and link. */
export function ProjectList({ projects, headingLevel }: ProjectListProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {projects.map(({ href, title, description, tools, sketch }) => (
        <li key={href} className="grid gap-x-12 gap-y-6 py-10 md:grid-cols-[15rem_minmax(0,1fr)] lg:gap-x-20">
          <div className="md:pt-1.5">
            <ProjectSketch sketch={sketch} />
          </div>
          <div className="max-w-2xl">
            <Heading className="text-subheading sm:text-2xl">
              <Link
                href={href}
                className="transition-colors hover:text-primary-600 hover:underline hover:decoration-1 hover:underline-offset-4"
              >
                {title}
              </Link>
            </Heading>
            <p className="mt-3 leading-relaxed">{description}</p>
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
