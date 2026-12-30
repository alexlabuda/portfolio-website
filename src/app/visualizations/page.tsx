import type { Metadata } from 'next';
import { AnimatedButton } from '@/app/components/AnimatedButton';
import { DashboardList } from '@/app/components/DashboardList';
import { shareDetails } from '@/app/utils/share';

const description =
  'Interactive Tableau dashboards by Alex Labuda, including the 1854 cholera outbreak and COVID-19 mobility.';

export const metadata: Metadata = {
  title: 'Visualizations | Alex Labuda',
  description,
  openGraph: shareDetails({ title: 'Visualizations | Alex Labuda', description, path: '/visualizations' }),
};

export default function VisualizationsPage() {
  return (
    <div className="page-width py-12 sm:py-16">
      <h1 className="text-title">Visualizations</h1>
      <p className="mt-5 max-w-2xl text-xl leading-relaxed">
        Interactive dashboards I&apos;ve published in Tableau. Each one opens on Tableau Public,
        where you can filter and explore it.
      </p>
      <div className="mt-12">
        <DashboardList headingLevel={2} />
      </div>
      <div className="mt-14 border-t border-rule pt-8">
        <AnimatedButton
          href="https://public.tableau.com/app/profile/alexlabuda/vizzes"
          text="See my Tableau Public profile"
          variant="secondary"
          target="_blank"
          rel="noopener noreferrer"
        />
      </div>
    </div>
  );
}
