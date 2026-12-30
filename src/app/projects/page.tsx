import type { Metadata } from 'next';
import { DashboardList } from '@/app/components/DashboardList';
import { ProjectList } from '@/app/components/ProjectList';
import { projects } from '@/app/utils/projects';

const description =
  'Case studies by Alex Labuda in media mix modeling, call transcript classification and customer segmentation, with interactive Tableau dashboards.';

export const metadata: Metadata = {
  title: 'Projects | Alex Labuda',
  description,
  openGraph: {
    title: 'Projects | Alex Labuda',
    description,
    url: 'https://www.alex-labuda.com/projects',
    images: [
      {
        url: 'https://www.alex-labuda.com/images/tableau_covid.png',
        width: 1168,
        height: 826,
        alt: 'COVID-19 mobility dashboard by Alex Labuda',
      },
    ],
  },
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

      <section aria-labelledby="dashboards-heading" className="mt-16 sm:mt-20">
        <h2 id="dashboards-heading" className="text-heading">
          Tableau dashboards
        </h2>
        <div className="mt-8">
          <DashboardList headingLevel={3} />
        </div>
      </section>
    </div>
  );
}
