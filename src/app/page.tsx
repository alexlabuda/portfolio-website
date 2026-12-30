import Image from 'next/image';
import Link from 'next/link';
import { AnimatedButton } from '@/app/components/AnimatedButton';
import { MediaMixResults } from '@/app/components/MediaMixResults';
import { ProjectList } from '@/app/components/ProjectList';
import { getAssetPath } from '@/app/utils/paths';
import { projects } from '@/app/utils/projects';

const expertise = [
  {
    title: 'Marketing measurement',
    description:
      'Bayesian marketing mix modeling, incrementality tests and causal inference that show which channels work and where to spend next.',
  },
  {
    title: 'Machine learning and MLOps',
    description:
      'Predictive models, customer segmentation and forecasting, deployed on Google Cloud with automated training and monitoring.',
  },
  {
    title: 'Data visualization',
    description: 'Interactive dashboards and reports in Tableau, Shiny and Quarto.',
  },
];

export default function Home() {
  return (
    <>
      <section
        aria-labelledby="hero-heading"
        className="page-width grid items-center gap-8 py-12 sm:py-20 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-16"
      >
        <div className="order-2 md:order-1">
          <h1 id="hero-heading" className="text-display">
            Alex Labuda
          </h1>
          <p className="mt-4 text-xl font-semibold text-primary-600">
            Data Scientist, Marketing Science
          </p>
          <p className="mt-5 max-w-2xl text-xl leading-relaxed sm:text-2xl sm:leading-normal">
            I measure what healthcare marketing achieves, using Bayesian marketing mix modeling,
            incrementality testing and causal inference.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <AnimatedButton href="/projects" text="View projects" />
            <Link href="/contact" className="text-link">
              Get in touch
            </Link>
          </div>
        </div>
        <Image
          src={getAssetPath('/images/headshot-portfolio.jpeg')}
          alt="Alex Labuda"
          width={800}
          height={800}
          priority
          className="order-1 aspect-[4/5] w-40 rounded object-cover md:order-2 md:w-full"
        />
      </section>

      <section aria-labelledby="result-heading" className="bg-panel">
        <div className="page-width grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <div>
            <h2 id="result-heading" className="text-heading lg:text-[2.625rem]">
              44% more leads where the plan was adopted
            </h2>
            <p className="mt-5 leading-relaxed">
              For a home services company, I used media mix modeling to show which advertising was
              bringing in leads. Markets that adopted the recommendations grew leads 44% year over
              year, while the others stayed flat or declined.
            </p>
            <Link
              href="/projects/media-mix-modeling-home-services"
              className="text-link mt-6 inline-block"
            >
              Read the case study
            </Link>
          </div>
          <MediaMixResults />
        </div>
      </section>

      <section aria-labelledby="projects-heading" className="page-width py-14 sm:py-20">
        <h2 id="projects-heading" className="text-heading">
          More projects
        </h2>
        <div className="mt-8">
          <ProjectList projects={projects.slice(1)} headingLevel={3} />
        </div>
        <p className="mt-8">
          I also publish interactive work in Tableau.{' '}
          <Link href="/visualizations" className="text-link">
            See the dashboards
          </Link>
        </p>
      </section>

      <section aria-labelledby="expertise-heading" className="border-t border-rule">
        <div className="page-width py-14 sm:py-20">
          <h2 id="expertise-heading" className="text-heading">
            What I do
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-12">
            {expertise.map(({ title, description }) => (
              <div key={title}>
                <h3 className="text-subheading">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-heading" className="bg-panel">
        <div className="page-width flex flex-col items-start gap-6 py-12 sm:py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="contact-heading" className="text-heading">
              Get in touch
            </h2>
            <p className="mt-3">
              Questions about marketing measurement, or want to compare notes? I&apos;d like to hear
              from you.
            </p>
          </div>
          <AnimatedButton href="/contact" text="Send a message" className="shrink-0" />
        </div>
      </section>
    </>
  );
}
