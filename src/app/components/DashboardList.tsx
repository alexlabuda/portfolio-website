import Image from 'next/image';
import { getAssetPath } from '@/app/utils/paths';

const dashboards = [
  {
    title: '1854 cholera outbreak',
    href: 'https://public.tableau.com/app/profile/alexlabuda/viz/MappingDisease-CholeraOutbreak/WOW2021W24CholeraOutbreak',
    description:
      'A map of the outbreak in London’s Soho. Click a water pump to see the average distance to it and the deaths within that distance.',
    image: '/images/tableau_cholera.png',
    width: 1399,
    height: 899,
    alt: 'Dashboard with a map of cholera deaths clustered around one water pump, beside bar charts of distance and deaths for each pump',
  },
  {
    title: 'COVID-19 mobility',
    href: 'https://public.tableau.com/app/profile/alexlabuda/viz/GoogleCovid-19MobilityDashboard_16734798303240/GoogleCOVID-19MobilityDashboard',
    description:
      'Google mobility data from the pandemic, showing how movement changed across regions and types of place.',
    image: '/images/tableau_covid.png',
    width: 1168,
    height: 826,
    alt: 'Dashboard with line charts of the change in visits to shops, homes, parks, workplaces, groceries and transit from 2020 to 2022',
  },
];

interface DashboardListProps {
  /** Heading level that fits the page: 2 directly under the page title, 3 inside a section. */
  headingLevel: 2 | 3;
}

/** Tableau dashboards: a preview with its title and description underneath. */
export function DashboardList({ headingLevel }: DashboardListProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <ul className="grid gap-12 md:grid-cols-2">
      {dashboards.map(({ title, href, description, image, width, height, alt }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} in Tableau Public (new tab)`}>
            <Image
              src={getAssetPath(image)}
              alt={alt}
              width={width}
              height={height}
              className="aspect-[7/5] w-full border border-rule object-contain object-top transition-colors hover:border-primary-600"
            />
          </a>
          <Heading className="mt-5 text-subheading">{title}</Heading>
          <p className="mt-2 leading-relaxed">{description}</p>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open the ${title} dashboard (new tab)`}
            className="text-link mt-3 inline-block"
          >
            Open the dashboard
          </a>
        </li>
      ))}
    </ul>
  );
}
