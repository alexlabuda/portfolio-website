import type { Metadata } from 'next';
import { ProjectList } from '@/app/components/ProjectList';
import { projects } from '@/app/utils/projects';
import { shareDetails } from '@/app/utils/share';

const description =
  'Case studies by Alex Labuda in media mix modeling, call transcript classification and customer segmentation.';

export const metadata: Metadata = {
  title: 'Projects | Alex Labuda',
  description,
  openGraph: shareDetails({ title: 'Projects | Alex Labuda', description, path: '/projects' }),
};

export default function ProjectsPage() {
  return (
    <div className="page-width py-12 sm:py-16">
      <h1 className="text-title">Projects</h1>
      <p className="mt-5 max-w-2xl text-xl leading-relaxed">
        Three case studies on what I built, the choices behind it and what came of it.
      </p>
      <div className="mt-12">
        <ProjectList projects={projects} headingLevel={2} />
      </div>
    </div>
  );
}
