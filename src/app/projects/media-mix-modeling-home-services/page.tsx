import type { Metadata } from 'next';
import { CaseStudyLayout } from '@/app/components/case-study/CaseStudyLayout';
import { CarryoverChart, SaturationChart } from '@/app/components/case-study/ConceptCharts';
import { Figure } from '@/app/components/case-study/Figure';
import { MediaMixResults } from '@/app/components/MediaMixResults';

export const metadata: Metadata = {
  title: 'Media Mix Modeling for Home Services Marketing | Alex Labuda',
  description: 'Case study: Using Meta\'s Robyn and R to maximize marketing ROI for a $300M home services client, resulting in 44% YoY lead growth in optimized markets.',
  keywords: 'Media Mix Modeling, Robyn, Marketing Analytics, Time Series Forecasting, ROI Optimization, R, Meta Robyn, Home Services, Data Science',
  openGraph: {
    title: 'Media Mix Modeling for Home Services Marketing | Alex Labuda',
    description: 'Case study: Using Meta\'s Robyn and custom data pipelines to maximize marketing ROI for a home services client, resulting in 44% YoY lead growth.',
    images: [
      {
        url: 'https://www.alex-labuda.com/images/MixMediaModeling.png',
        width: 1200,
        height: 630,
        alt: 'Media Mix Modeling process diagram',
      },
    ],
  },
};

const sections = [
  {
    id: 'result',
    title: 'Result',
    content: (
      <>
        <p>
          Markets that adopted the recommendations grew leads 44% year over year. Markets that
          didn&apos;t stayed flat or declined.
        </p>
        <Figure
          title="Leads rose where budget moved from TV to digital"
          caption="Leads are year over year, in the markets that adopted the plan. TV was cut without a negative effect on performance."
        >
          <MediaMixResults />
        </Figure>
        <p>
          The added digital spend went to stronger channels such as paid search, which showed a
          higher return than traditional media.
        </p>
      </>
    ),
  },
  {
    id: 'problem',
    title: 'Problem',
    content: (
      <>
        <p>
          The client advertised on TV, search, display and social, but couldn&apos;t tell which of
          them brought in leads. Three things stood in the way:
        </p>
        <ul className="list-disc space-y-2 pl-5 marker:text-muted">
          <li>Data arrived in different formats from different vendors, with no central warehouse.</li>
          <li>There were no benchmarks and no attribution method to guide the budget.</li>
          <li>Leadership was hesitant to move money from TV to digital.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'approach',
    title: 'Approach',
    content: (
      <>
        <p>
          I cleaned and validated media, lead and weather data, then modeled lead volume in R with
          Robyn, Meta&apos;s open source media mix modeling library. The model accounts for two
          things a simple comparison of spend and leads would miss.
        </p>
        <div className="grid gap-x-10 md:grid-cols-2">
          <Figure title="An ad keeps working after it runs" caption="Illustration, not client data.">
            <CarryoverChart />
          </Figure>
          <Figure title="Each extra dollar does a little less" caption="Illustration, not client data.">
            <SaturationChart />
          </Figure>
        </div>
        <p>
          Holidays, seasonality and weather went in as controls. Cooling and heating degree days
          captured the swings in HVAC demand that have nothing to do with advertising.
        </p>
        <p>
          I checked the models on prediction error (NRMSE), bias and whether each channel&apos;s
          share of leads was believable. Robyn&apos;s budget allocator then compared ways to split the
          spend, and those scenarios went to leadership and the media buyers.
        </p>
      </>
    ),
  },
  {
    id: 'decisions',
    title: 'Key decisions',
    content: (
      <dl className="divide-y divide-rule border-y border-rule">
        {[
          {
            choice: 'Robyn over a custom model',
            reason:
              'Automated tuning and a built-in optimizer meant faster iteration and trade-offs the client could see.',
          },
          {
            choice: 'Impressions over spend',
            reason:
              'Impressions reflect what people were exposed to. Spend was kept for calculating return.',
          },
          {
            choice: 'Weather as a control',
            reason:
              'It significantly improved accuracy, because demand for home services follows the seasons.',
          },
          {
            choice: 'Several models, shown gradually',
            reason:
              'Sharing more than one model, with visual summaries, built trust and eased the resistance to cutting TV.',
          },
        ].map(({ choice, reason }) => (
          <div key={choice} className="grid gap-1 py-5 sm:grid-cols-[2fr_3fr] sm:gap-8">
            <dt className="font-serif text-subheading">{choice}</dt>
            <dd>{reason}</dd>
          </div>
        ))}
      </dl>
    ),
  },
];

export default function MediaMixModelingPage() {
  return (
    <CaseStudyLayout
      title="Media mix modeling for a home services company"
      summary="I measured which advertising was bringing in leads, and recommended moving budget from TV to digital."
      facts={[
        { label: 'My role', value: 'Lead data scientist and project manager' },
        { label: 'Client', value: 'Home services, $300M annual revenue' },
        { label: 'Markets', value: 'Houston, Tulsa and Oklahoma City' },
        { label: 'Built with', value: 'R, Robyn, Prophet, dplyr and ggplot2' },
      ]}
      sections={sections}
    />
  );
}
